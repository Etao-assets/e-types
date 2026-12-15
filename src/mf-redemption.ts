/**
 * Mutual-fund redemption — the client contract of the two redeem routes
 * (etao-nextjs `GET /api/mf/redemption/eligibility?groupKey=…` and
 * `POST /api/mf/redemption`; spec docs/mutual-fund-sip-redemption-implementation.md
 * §11.5, §11.6).
 *
 * The server keeps its own service types; etao-nextjs
 * `tests/redemptionContractTypes.test.ts` pins them to these at type level, so
 * a drift on either side fails the server's `tsc`. Numbers are plain JSON
 * numbers, dates are ISO strings or null. The placement response also carries
 * the full stored order row under `order`; it is deliberately NOT part of this
 * contract, so clients never depend on server-internal columns.
 */
import type { TwoFALinkResult } from './2fa';

export type RedemptionMode = 'AMOUNT' | 'UNITS' | 'ALL_UNITS';

/**
 * One redeemable lot = one folio of the scheme that the chosen group holds.
 * BSE redeems from a FOLIO (§4.5b); several groups can share one.
 */
export interface RedemptionLot {
  folioNum: string;
  schemeCode: string;
  schemeName: string | null;
  planId: string | null;
  /**
   * Units this group may still sell from the folio (its purchases minus units
   * reserved by settled and in-flight redemptions). THE authoritative balance
   * for the redeem screen (invariant M11) — never the holdings figure.
   */
  availableUnits: number;
  navPerUnit: number | null;
  /** `availableUnits × navPerUnit`. Display only; BSE strikes the real NAV. */
  estimatedValue: number | null;
  navDate: string | null;
  sourceOrderIds: string[];
  groupKey: string;
  /** Every group holding units in this folio; more than one = shared folio. */
  contributingGroupKeys: string[];
  isSharedFolio: boolean;
  /** Units the whole folio may still sell, all groups together. */
  folioAvailableUnits: number;
  reservedUnits: number;
}

/** BSE's published per-scheme redemption limits; null = not published. */
export interface RedemptionPublishedLimits {
  minAmount: number | null;
  maxAmount: number | null;
  amountMultiple: number | null;
  minUnits: number | null;
  maxUnits: number | null;
  unitMultiple: number | null;
  cutoffTime: string | null;
  effectiveStartDate: string | null;
  effectiveEndDate: string | null;
}

export interface RedemptionCutoffInfo {
  /** `HH:MM:SS` in `timeZone`, or null when BSE publishes none. */
  cutoffTime: string | null;
  /** null when it could not be decided (no cut-off published). */
  isAfterCutoff: boolean | null;
  timeZone: string;
}

export interface RedemptionSettlementExpectation {
  /** BSE's raw figure, e.g. `T2`. */
  settlementDays: string | null;
  /** Working days parsed from it; a working-day ESTIMATE, never a date (M8). */
  workingDays: number | null;
}

export interface RedemptionLockInInfo {
  period: number | null;
  periodType: string | null;
}

/** Exit load is never known before the trade (§6.4); `note` is the server's wording. */
export interface RedemptionExitLoadDisclosure {
  availablePreTrade: false;
  note: string;
}

export interface RedemptionSchemeTerms {
  limits: RedemptionPublishedLimits | null;
  cutoff: RedemptionCutoffInfo;
  settlement: RedemptionSettlementExpectation;
  lockIn: RedemptionLockInInfo;
  exitLoad: RedemptionExitLoadDisclosure;
}

export interface RedemptionPlacementWarning {
  source: 'VALIDATION' | 'PAYOUT' | 'PLACEMENT';
  code: string;
  message: string;
  clause?: string;
}

/** A registered payout account as the client may see it — masked, never the full number. */
export interface ClientSafeBankAccount {
  maskedAccountNumber: string;
  ifscCode: string | null;
  accountType: string | null;
  bankName: string | null;
  accountOwner: string | null;
  verified: boolean | null;
  verifiedStatusRaw: string | null;
  verificationAuthoritative: boolean;
  verificationFailedReason: string | null;
}

export interface RedemptionEligibilityLot {
  lot: RedemptionLot;
  /** §4.5b — "redeem all" liquidates the whole folio, so only on an unshared one. A capability, never a block. */
  allUnitsAvailable: boolean;
  /** null when the scheme row could not be read; a `SCHEME_TERMS_UNAVAILABLE` warning says so. */
  terms: RedemptionSchemeTerms | null;
  warnings: RedemptionPlacementWarning[];
}

/** `GET /api/mf/redemption/eligibility?groupKey=…` → `data`. */
export interface RedemptionEligibilityResponse {
  groupKey: string;
  /** At least one lot AND a registered payout account. Cut-off and lock-in are warnings, never a block here. */
  redeemable: boolean;
  lots: RedemptionEligibilityLot[];
  /** More than one lot: `POST` must name the `folio`. */
  requiresFolioChoice: boolean;
  payout: {
    registeredAccounts: ClientSafeBankAccount[];
    /** BSE reports no registered account; placement would be refused. */
    blocked: boolean;
    reconciliationPossible: boolean;
  };
  warnings: RedemptionPlacementWarning[];
}

/** `POST /api/mf/redemption` → `data` (HTTP 201). Every non-placed outcome is an error response instead. */
export interface RedemptionPlacementResponse {
  outcome: 'PLACED';
  bseOrderId: string;
  memOrdRefId: string;
  lot: RedemptionLot;
  mode: RedemptionMode;
  /** Rupees; null outside AMOUNT mode. */
  requestedAmount: number | null;
  /** Units; null outside UNITS mode. */
  requestedUnits: number | null;
  allUnits: boolean;
  warnings: RedemptionPlacementWarning[];
  payout: {
    snapshotRecorded: boolean;
    reconciliationPossible: boolean;
    registeredAccounts: ClientSafeBankAccount[];
  };
  /**
   * ETAO is a 2FA-included BSE member: every order parks at `order_2fa_pending`
   * until the customer completes `verify_order_new`. `twoFaUrls[0]['2fa_url']`
   * is the page to open; when `lookupFailed` the client asks again through
   * `retry` (the existing `POST /api/two-fa-link`).
   */
  twoFa: {
    required: true;
    requested: boolean;
    bseOrderId: string;
    twoFaUrls: TwoFALinkResult[];
    lookupFailed: boolean;
    retry: {
      endpoint: '/api/two-fa-link';
      eventType: 'verify_order_new';
      orderId: string;
    };
  };
}

/**
 * Error `code`s `POST /api/mf/redemption` can answer with. Mirrors the server's
 * `RedemptionErrorCode` (pinned by the server's contract test). Three of them
 * mean a retry could sell the units twice, so a client must close its form
 * and never invite a retry: `REDEMPTION_PLACEMENT_INDETERMINATE` (BSE may hold
 * a live order we have no id for), `REDEMPTION_PLACED_NOT_RECORDED` (BSE
 * confirmed the order; the server's own save failed) and
 * `REDEMPTION_ALREADY_IN_PROGRESS` (another redemption from the holding is
 * still open). Every other code means nothing was placed.
 */
export const RedemptionErrorCode = {
  HOLDING_NOT_REDEEMABLE: 'HOLDING_NOT_REDEEMABLE',
  REDEMPTION_FOLIO_REQUIRED: 'REDEMPTION_FOLIO_REQUIRED',
  REDEMPTION_FOLIO_NOT_FOUND: 'REDEMPTION_FOLIO_NOT_FOUND',
  REDEMPTION_VALIDATION_FAILED: 'REDEMPTION_VALIDATION_FAILED',
  REDEMPTION_PAYOUT_BLOCKED: 'REDEMPTION_PAYOUT_BLOCKED',
  REDEMPTION_ALREADY_IN_PROGRESS: 'REDEMPTION_ALREADY_IN_PROGRESS',
  REDEMPTION_INVALID_QUANTITY: 'REDEMPTION_INVALID_QUANTITY',
  REDEMPTION_PAYLOAD_INVALID: 'REDEMPTION_PAYLOAD_INVALID',
  ORDER_PLACEMENT_FAILED: 'ORDER_PLACEMENT_FAILED',
  REDEMPTION_PLACEMENT_INDETERMINATE: 'REDEMPTION_PLACEMENT_INDETERMINATE',
  REDEMPTION_PLACED_NOT_RECORDED: 'REDEMPTION_PLACED_NOT_RECORDED',
  UCC_PROFILE_NOT_COMPLETE: 'UCC_PROFILE_NOT_COMPLETE',
} as const;

export type RedemptionErrorCode =
  (typeof RedemptionErrorCode)[keyof typeof RedemptionErrorCode];
