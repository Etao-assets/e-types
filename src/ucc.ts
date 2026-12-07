import { z } from 'zod';
import { UCCStatus } from './bse/enums/v2Enums';

/**
 * Communication Address Schema
 */
export const CommAddressSchema = z.object({
  address_line_1: z.string(),
  city: z.string(),
  state: z.string(),
  postalcode: z.string(),
  country: z.string(), // CountryCode enum value (e.g., 'IND')
});

/**
 * UCC Details Response Schema
 * Returns user's UCC registration details in a flat structure
 */
export const UccDetailsSchema = z.object({
  uccCode: z.string().nullable(),
  name: z.string(),
  dob: z.string().nullable(),
  mobile: z.string(),
  email: z.string().nullable(),
  pan: z.string().nullable(), // Masked PAN (e.g., "****1234F")
  occCode: z.string().nullable(), // Occupation code
  gender: z.string().nullable(),
  maritalStatus: z.string().nullable(),
  incomeRange: z.string().nullable(),
  fatherName: z.string().nullable(),
  comm_addr: CommAddressSchema.nullable(),
  uccStatus: z.nativeEnum(UCCStatus).nullable(),
  primaryProfileComplete: z.boolean(),
  primaryBankComplete: z.boolean(),
});

export const UccDetailsResponseSchema = z.object({
  status: z.string(),

  missingFields: z.array(z.string()).optional(),
  primaryProfileFields: z.array(z.string()).optional(),
  primaryBankFields: z.array(z.string()).optional(),
  data: UccDetailsSchema,
});

/** How one line of the investor's account-verification list stands (plan 54). */
export enum UccVerificationItemStateEnum {
  /** BSE ran the check, it did not pass and BSE gave a reason. */
  FAILED = 'FAILED',
  /** The investor's own step (BSE's OTP page) is not finished. */
  ACTION = 'ACTION',
  /** Not passed yet and BSE gave no reason: BSE is still working on it. */
  WAITING = 'WAITING',
  PASSED = 'PASSED',
}
export const UccVerificationItemStateSchema = z.nativeEnum(UccVerificationItemStateEnum);

/** What the account-verification section as a whole says (plan 54). */
export enum UccVerificationToneEnum {
  /** At least one check failed. */
  FAILED = 'FAILED',
  /** Nothing failed; the investor's own OTP step is not finished. */
  ACTION = 'ACTION',
  /** Nothing failed and nothing is asked of the investor: BSE is still checking. */
  PROGRESS = 'PROGRESS',
}
export const UccVerificationToneSchema = z.nativeEnum(UccVerificationToneEnum);

/** One line of `UccVerificationViewSchema.items`. Every text is written by the server. */
export const UccVerificationItemSchema = z.object({
  /** Stable within one account: 'pan', 'kyc', `bank:${index}`, 'otp', 'nominee', 'fatca', `demat:${index}`. */
  key: z.string(),
  /** Short name of the check, e.g. "PAN", "Bank account ending 1234", "OTP verification". */
  label: z.string(),
  state: UccVerificationItemStateSchema,
  /** One plain sentence about the state, e.g. "PAN could not be verified." or "Being checked.". null for PASSED. */
  message: z.string().nullable(),
  /** FAILED only: the one next step for the investor. null otherwise. */
  nextStep: z.string().nullable(),
  /** FAILED only: BSE's own words, for small print. null otherwise. */
  bseReason: z.string().nullable(),
  /** When BSE last ran the check (ISO 8601, UTC). null when BSE gave no time. */
  checkedAt: z.string().nullable(),
});
export type UccVerificationItem = z.infer<typeof UccVerificationItemSchema>;

/**
 * GET /ucc/verification (plan 54): why the investor's BSE account (UCC) is
 * not active yet. The app shows the section only while `visible` is true and
 * displays the texts as sent.
 */
export const UccVerificationViewSchema = z.object({
  /** false: nothing to show (no client code at BSE yet, or the account is ACTIVE, SUSPENDED or INACTIVE). */
  visible: z.boolean(),
  /** null when not visible. */
  tone: UccVerificationToneSchema.nullable(),
  /** Red mark: true for FAILED and ACTION. */
  attention: z.boolean(),
  /** Headline, e.g. "Account not active yet". Empty when not visible. */
  title: z.string(),
  /** One sentence under the headline. Empty when not visible. */
  summary: z.string(),
  items: z.array(UccVerificationItemSchema),
  actions: z.object({
    /** Offer "Complete OTP verification" (POST /two-fa-link with eventType UCC_ELOG). */
    completeOtp: z.boolean(),
    /** Offer "Contact us". */
    contactUs: z.boolean(),
  }),
  /** When BSE last answered (ISO 8601, UTC). null when BSE has not answered yet. */
  asOf: z.string().nullable(),
  /** The last try to reach BSE failed: `items` are from an earlier answer, or empty. */
  stale: z.boolean(),
  /** A sentence to show when `stale`. null otherwise. */
  notice: z.string().nullable(),
});
export type UccVerificationView = z.infer<typeof UccVerificationViewSchema>;

/** The short form inside GET /ucc/status (plan 54): enough for the red mark and for deciding to load the section. */
export const UccVerificationStatusSchema = z.object({
  visible: z.boolean(),
  tone: UccVerificationToneSchema.nullable(),
  attention: z.boolean(),
});
export type UccVerificationStatus = z.infer<typeof UccVerificationStatusSchema>;

export const UccStatusDataSchema = z.object({
  uccStatus: z.nativeEnum(UCCStatus),
  clientCode: z.string(),
  primaryProfileComplete: z.boolean(),
  primaryBankComplete: z.boolean(),
  /** Plan 54. Absent from servers before plan 54: treat as "nothing to show". */
  verification: UccVerificationStatusSchema.optional(),
});

export const UccStatusResponseSchema = z.object({
  status: z.boolean(),
  data: UccStatusDataSchema,
});

/**
 * Type for Communication Address
 */
export type CommAddress = z.infer<typeof CommAddressSchema>;

/**
 * Type for UCC Details Response
 */
export type UccDetails = z.infer<typeof UccDetailsSchema>;
export type UccDetailsResponse = z.infer<typeof UccDetailsResponseSchema>;
export type UccStatusData = z.infer<typeof UccStatusDataSchema>;
export type UccStatusResponse = z.infer<typeof UccStatusResponseSchema>;
