/**
 * FCM Event Types and Data Structures
 *
 * This module defines the event types and data structures for Firebase Cloud Messaging (FCM)
 * notifications used throughout the application.
 *
 * @module fcmEvents
 */

export enum FCMEventType {
  UPI_MANDATE_SUCCESS = 'upi_mandate_success',
  ENACH_MANDATE_SUCCESS = 'enach_mandate_success',
  LUMPSUM_TWO_FA_SUCCESS = 'lumpsum_2fa_success',
  LUMPSUM_PAYMENT_SUCCESS = 'payment_success', // When a lumpsum order is successful (after 2FA)
  LUMPSUM_PAYMENT_FAILED = 'payment_failed',
  UCC_ACTIVE = 'ucc_active',
  UCC_AUTH_UCC = 'ucc_auth_ucc',
  UCC_CHECK_FAILED = 'ucc_check_failed', // Plan 55: BSE could not verify one or more details of an account that is not active yet. Open the Account verification screen. No data besides `type`
  UCC_OTP_REMINDER = 'ucc_otp_reminder', // Plan 55: BSE's OTP step is still unfinished 24 h after registration. Open the Account verification screen. No data besides `type`
  LUMPSUM_ORDER_CANCELLED = 'cancelled', // When a lumpsum order is cancelled (after 2FA)
  SXP_ACTIVE = 'sxp_active', // When client completes 2FA authentication for SIP registration
  SXP_ORDER_TRIGGERED = 'sxp_order_triggered', // When a SIP installment order is triggered
  SXP_AUTOCANCELLED = 'sxp_autocancelled', // When BSE auto-cancels a SIP after 3 consecutive failed installments
  SXP_CANCELLED = 'sxp_cancelled', // When a SIP is cancelled by the exchange
  SXP_PAUSED = 'sxp_paused', // When a SIP is paused
  SXP_MATURED = 'sxp_matured', // When a SIP reaches the end of its term
  PAYMENT_PENDING = 'payment_pending', // When payment is pending after placing lumpsum order
  PAYMENT_REMINDER = 'payment_reminder', // Visible companion to PAYMENT_PENDING — tells the customer an order is awaiting payment
  ENACH_MANDATE_ACTIVE = 'enach_mandate_active', // When eNACH mandate becomes active
  NOTIFICATION_COUNT_REFRESH = 'notif_refresh', // Silent push to trigger unread count refresh
  UPI_MANDATE_CANCELLED = 'upi_mandate_cancelled', // When a UPI mandate is cancelled
  ENACH_MANDATE_CANCELLED = 'enach_mandate_cancelled', // When an eNACH mandate is cancelled
  INVITE_CONSENT_REQUEST = 'invite_consent_request', // When an active group member receives a request to consent for inviting new members
  INVITE_CONSENT_DECLINED = 'invite_consent_declined', // When a user declines an invite consent request
  SIP_ORDER_DEPOSIT_SUCCESS = 'sip_order_deposit_success', // When SIP order deposit is successful
  LUMPSUM_ORDER_DEPOSIT_SUCCESS = 'lumpsum_order_deposit_success', // When lumpsum order deposit is successful
  RD_ORDER_DEPOSIT_SUCCESS = 'rd_order_deposit_success', // When RD order deposit is successful
  FD_ORDER_DEPOSIT_SUCCESS = 'fd_order_deposit_success', // When FD order deposit is successful
  GROUP_COINS_GATE_UNLOCKED = 'GROUP_COINS_GATE_UNLOCKED', // @deprecated v4: never sent; CONTEST_QUALIFIED is the qualification push
  GROUP_GAME_STARTED = 'GROUP_GAME_STARTED', // Creator selected mode + game, or a rematch round opened; data carries roundNo
  GROUP_GAME_ENDED = 'GROUP_GAME_ENDED', // Tournament closed, winner decided
  // Weekly contest between circles (see weeklyContest.ts)
  CONTEST_QUALIFIED = 'CONTEST_QUALIFIED', // v4: the circle reached CONTEST_QUALIFY_GROUP_COINS (groupCoins.ts) — it can take part every week from now on
  GROUP_COINS_CREDITED = 'GROUP_COINS_CREDITED', // v4: circle coins were just credited (today: the creation 500, sent to the creator only); data = GroupCoinsFcmData
  CONTEST_TEAMS_DRAWN = 'CONTEST_TEAMS_DRAWN', // Creator registered the circle; to the members on its one team
  CONTEST_REGISTRATION_CANCELLED = 'CONTEST_REGISTRATION_CANCELLED', // Creator cancelled this week's registration
  CONTEST_REGISTRATION_REMINDER = 'CONTEST_REGISTRATION_REMINDER', // @deprecated: never sent (v4 uses CONTEST_READY_TO_REGISTER)
  CONTEST_LIVE = 'CONTEST_LIVE', // Saturday: the contest is live
  CONTEST_CANCELLED = 'CONTEST_CANCELLED', // Fewer than CONTEST_MIN_CIRCLES circles registered
  CONTEST_RESULT = 'CONTEST_RESULT', // Results are out (data.outcome = ContestTeamOutcomeEnum)
  // Weekly contest v4 (contestParticipation.ts / groupCoins.ts)
  CONTEST_PLAY_PROMPT = 'CONTEST_PLAY_PROMPT', // Monday morning: "Play this week?" to every active member of a qualified circle (data.groupId)
  CONTEST_ANSWER_REMINDER = 'CONTEST_ANSWER_REMINDER', // Thursday evening, to members of qualified circles who have not answered (data.groupId)
  CONTEST_READY_TO_REGISTER = 'CONTEST_READY_TO_REGISTER', // To the creator of a not-yet-registered circle: CONTEST_MIN_YES members said yes (data.groupId, data.yesCount)
  CONTEST_PICK_PROMPT = 'CONTEST_PICK_PROMPT', // Monday 09:00 IST, to a creator with no confirmed pick: "Pick which circle plays this week" (switch ON)
  CONTEST_PICK_LAST_CHANCE = 'CONTEST_PICK_LAST_CHANCE', // Thursday 18:00 IST, to a creator still without a confirmed pick (switch ON)
  CONTEST_PICK_ELIGIBLE = 'CONTEST_PICK_ELIGIBLE', // To the creator: the soft-picked circle became eligible — confirm it (data.groupId)
  CONTEST_CIRCLE_SCHEDULED = 'CONTEST_CIRCLE_SCHEDULED', // To the members of the circle the creator just confirmed: say yes if you are in (data.groupId)
  // Weekly contest v3 (contestRounds.ts) — @deprecated v4: ROUND_OPENED, CONTRIBUTION_REMINDER, RECONFIRM_REQUIRED, ROUND_SHORT, ROUND_FALLBACK and REFUNDED are no longer sent; enum values kept for old app builds. PLAYER_HANDOVER is sent again since November 2026 (v4 pass to a backup).
  CONTEST_ROUND_OPENED = 'CONTEST_ROUND_OPENED', // The circle can afford an entry this week — "do you wish to contribute?"
  CONTEST_CONTRIBUTION_REMINDER = 'CONTEST_CONTRIBUTION_REMINDER', // Thursday evening, to members who have not answered
  CONTEST_RECONFIRM_REQUIRED = 'CONTEST_RECONFIRM_REQUIRED', // A split raised the member's share — confirm or decline
  CONTEST_ROUND_SHORT = 'CONTEST_ROUND_SHORT', // A cancel left the circle short of the cost (data.cancelledByUserId)
  CONTEST_ROUND_FALLBACK = 'CONTEST_ROUND_FALLBACK', // The split could not be covered; the circle plays as one team
  CONTEST_ROUND_NOT_ENTERED = 'CONTEST_ROUND_NOT_ENTERED', // Registration closed without an entry (data.reason = ContestRoundNotEnteredReasonEnum: v4 NOT_REGISTERED or TOO_FEW_YES)
  CONTEST_GAME_SET = 'CONTEST_GAME_SET', // The admin set or changed this week's game (data.gameKey)
  CONTEST_PLAYER_HANDOVER = 'CONTEST_PLAYER_HANDOVER', // v4 (Nov 2026), to the recipient only: a teammate passed their Saturday spot to them, they now play (data.contestId, data.groupId, data.teamId, data.activePlayerUserId = the recipient). v3: the team was passed to the next player
  CONTEST_MEMBER_LEFT = 'CONTEST_MEMBER_LEFT', // Plan 49, to the circle's creator only: a member left the registered team during registration (data.contestId, data.groupId)
  CONTEST_REFUNDED = 'CONTEST_REFUNDED', // The week was cancelled; the member's coins are back
  CONTEST_COUPON_SENT = 'CONTEST_COUPON_SENT', // The admin sent the coupon (data.couponId); open My coupons
  CONTEST_COUPON_REDEEMED = 'CONTEST_COUPON_REDEEMED', // A teammate redeemed it (data.couponId, data.redeemedByUserId)
  CONTEST_COUPON_REMINDER = 'CONTEST_COUPON_REMINDER', // The member has not scratched a sent coupon (data.couponId): 24 h after the send and 2 h before expiry; open the coupon
  CONTEST_AGE_UNLOCK_APPROVED = 'CONTEST_AGE_UNLOCK_APPROVED', // The admin approved the member's 18+ unlock request (ageUnlockRequest.ts): the 18+ question is asked again — refetch GET /auth/me. No data besides `type`
  CONTEST_AGE_UNLOCK_DECLINED = 'CONTEST_AGE_UNLOCK_DECLINED', // The admin declined the member's 18+ unlock request: still locked, a new request may be sent — refetch GET /contests/current. No data besides `type`
  CONTACT_REQUEST_DONE = 'CONTACT_REQUEST_DONE', // Contact requests (contactRequest.ts): the team marked the person's request done. Open the Profile screen. No data besides `type`

  // Mutual fund redemption — BSE `order_new` type "r". Sent ONLY for an order
  // whose orderType is REDEMPTION; purchase and SIP pushes are unchanged. Every
  // one carries RedemptionFcmData: { type, orderId (BSE order id), event }.
  // See etao-nextjs docs/mutual-fund-sip-redemption-implementation.md §11.9.
  REDEMPTION_STATUS_UPDATED = 'redemption_status_updated', // SILENT. A lifecycle stage not listed below — received, order_2fa_pending, sent_to_rta (the FIRST event after 2FA; the 2FA webview advances on it), queued_for_rta, rta_resp_rcvd, amc_mis_payout_updated (payout details refreshed), redempt_payout_attempted. `event` says which.
  REDEMPTION_FUNDS_RELEASED = 'redemption_funds_released', // redempt_rta_settled — the RTA has released the redemption proceeds
  REDEMPTION_COMPLETED = 'redemption_completed', // done on a redemption order
  REDEMPTION_REJECTED = 'redemption_rejected', // rta_rejected / platform_rejected / ops_rejected on a redemption; body carries BSE's reason verbatim; no units were sold
  REDEMPTION_PAYOUT_FAILED = 'redemption_payout_failed', // redempt_payout_failed / redempt_fund_returned_amc — the bank transfer did not land
}

/**
 * UPI Mandate FCM Data
 */

export interface FcmDataBase {
  type: FCMEventType;
}

export interface UpiMandateFcmData extends FcmDataBase {
  mandateId: string;
}

/**
 * eNACH Mandate FCM Data
 */
export interface EnachMandateFcmData extends FcmDataBase {
  mandateId: string;
}

/**
 * Lumpsum FCM Data
 */
export interface LumpsumFcmData extends FcmDataBase {
  orderId: string;
}

/**
 * Redemption FCM Data — payload of every `REDEMPTION_*` event
 */
export interface RedemptionFcmData extends FcmDataBase {
  /** BSE order id of the redemption order, as a string — the same id `LumpsumFcmData.orderId` carries. */
  orderId: string;
  /** The BSE webhook event that produced this push, e.g. `sent_to_rta`, `done`, `rta_rejected`. */
  event: string;
}

/**
 * FCM Event Data payload interface
 * Represents the data structure received from FCM notifications
 */
export interface FCMEventData {
  /**
   * The type of FCM event
   */
  type: FCMEventType | string;

  /**
   * Additional data fields (optional)
   * Can include mandate details, payment info, etc.
   */
  [key: string]: any;
}

/**
 * Circle coins FCM Data — GROUP_COINS_CREDITED. FCM data values are strings.
 * Sent after the credit's transaction committed, once per ledger row (the row
 * itself is written once, so the push can never repeat). Today only the
 * creation credit (GroupCoinReasonEnum.GROUP_CREATED) is pushed, to the
 * circle's creator.
 */
export interface GroupCoinsFcmData extends FcmDataBase {
  groupId: string;
  /** The recipient's own investment goal in that circle — what the circle coins screen takes as `goalId`. */
  investmentGoalId: string;
  /** A GroupCoinReasonEnum value. */
  reason: string;
  /** Coins this event credited, e.g. "500". */
  coins: string;
  /** The circle's total after the credit, e.g. "500". */
  total: string;
}

/**
 * Group game FCM Data — GROUP_GAME_STARTED / GROUP_GAME_ENDED
 */
export interface GroupGameFcmData extends FcmDataBase {
  groupId: string;
  /** Round that opened (STARTED) or the final round (ENDED). */
  roundNo: number;
}

/**
 * Weekly contest FCM Data — every CONTEST_* event. FCM data values are strings.
 */
export interface ContestFcmData extends FcmDataBase {
  /** Every CONTEST_* event except CONTEST_QUALIFIED (no contest exists yet) and the two CONTEST_AGE_UNLOCK_* events (about the account, not a week). */
  contestId?: string;
  groupId?: string;
  teamId?: string;
  /** CONTEST_RESULT only: a ContestTeamOutcomeEnum value. */
  outcome?: string;
  /** CONTEST_ROUND_NOT_ENTERED only: a ContestRoundNotEnteredReasonEnum value. */
  reason?: string;
  /** CONTEST_ROUND_SHORT only. */
  cancelledByUserId?: string;
  /** CONTEST_GAME_SET only: a GroupGameKeyEnum value. */
  gameKey?: string;
  /** CONTEST_PLAYER_HANDOVER only: the member who now plays (v4: the push recipient, the backup). */
  activePlayerUserId?: string;
  /** CONTEST_READY_TO_REGISTER only (v4): members who said yes, as a string. */
  yesCount?: string;
  /** CONTEST_COUPON_SENT, CONTEST_COUPON_REDEEMED and CONTEST_COUPON_REMINDER. */
  couponId?: string;
  /** CONTEST_COUPON_REDEEMED only. */
  redeemedByUserId?: string;
}

/**
 * Type guard to check if a string is a valid FCM event type
 */
export const isFCMEventType = (value: string): value is FCMEventType => {
  return Object.values(FCMEventType).includes(value as FCMEventType);
};
