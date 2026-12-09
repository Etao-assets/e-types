export const errorCodes = {
  LEAD_NOT_FOUND: 'LEAD_NOT_FOUND',
  DOB_NOT_ELIGIBLE: 'DOB_NOT_ELIGIBLE',
  INVALID_ORG_TYPE: 'INVALID_ORG_TYPE',
  INVALID_SALARY: 'INVALID_SALARY',
  INVALID_SALARY_RANGE: 'INVALID_SALARY_RANGE',
  INVALID_FOIR_PERCENTAGE: 'INVALID_FOIR_PERCENTAGE',
  INVALID_EXPECTED_AMOUNT: 'INVALID_EXPECTED_AMOUNT',
  UCC_PROFILE_NOT_COMPLETE: 'UCC_PROFILE_NOT_COMPLETE',
  LUMPSUM_NOT_ALLOWED: 'LUMPSUM_NOT_ALLOWED',
  PURCHASE_PERIOD_EXPIRED: 'PURCHASE_PERIOD_EXPIRED',
  PURCHASE_NOT_ALLOWED: 'PURCHASE_NOT_ALLOWED',
  INVALID_INVESTMENT_MODE: 'INVALID_INVESTMENT_MODE',

  // Consent
  CONSENT_REQUIRED: 'CONSENT_REQUIRED',

  // Goal
  GOAL_NOT_FOUND: 'GOAL_NOT_FOUND',
  GOAL_NOT_DRAFT: 'GOAL_NOT_DRAFT',
  GOAL_HAS_SIP: 'GOAL_HAS_SIP',
  GOAL_HAS_ORDER: 'GOAL_HAS_ORDER',
  GOAL_NOT_GROUP: 'GOAL_NOT_GROUP',
  GOAL_NO_GROUP_ID: 'GOAL_NO_GROUP_ID',
  GOAL_HAS_MEMBERS: 'GOAL_HAS_MEMBERS',
  GOAL_NOT_CREATOR: 'GOAL_NOT_CREATOR',
  GROUP_HAS_INVESTED_MEMBERS: 'GROUP_HAS_INVESTED_MEMBERS',
  INVESTMENT_GOAL_NOT_FOUND: 'INVESTMENT_GOAL_NOT_FOUND',
  SIP_DATA_NOT_FOUND: 'SIP_DATA_NOT_FOUND',
  ORDER_DATA_NOT_FOUND: 'ORDER_DATA_NOT_FOUND',
  GOAL_ALREADY_LEFT: 'GOAL_ALREADY_LEFT',

  // Order
  ORDER_NOT_FOUND: 'ORDER_NOT_FOUND',
  ORDER_NOT_FOUND_OR_NOT_CANCELABLE: 'ORDER_NOT_FOUND_OR_NOT_CANCELABLE',
  ORDER_NOT_CANCELABLE: 'ORDER_NOT_CANCELABLE',
  ORDER_PLACEMENT_FAILED: 'ORDER_PLACEMENT_FAILED',
  ORDER_CANCELLATION_NOT_ALLOWED: 'ORDER_CANCELLATION_NOT_ALLOWED',
  LUMPSUM_ORDER_CANCEL_FAILED: 'LUMPSUM_ORDER_CANCEL_FAILED',

  // 2FA
  UNSUPPORTED_2FA_EVENT: 'UNSUPPORTED_2FA_EVENT',
  UCC_NOT_FOUND: 'UCC_NOT_FOUND',
  GOAL_LINKED_TO_ACTIVE_SIP: 'GOAL_LINKED_TO_ACTIVE_SIP',
  INVESTMENT_GOAL_MISSING: 'INVESTMENT_GOAL_MISSING',

  USER_NOT_FOUND: 'USER_NOT_FOUND',
  UNDERAGE: 'UNDERAGE', // date of birth is under MIN_AGE_YEARS (18) — registration and UCC DOB writes

  // UCC name correction (POST /ucc/name)
  UCC_NAME_LOCKED: 'UCC_NAME_LOCKED', // the name can no longer be corrected: account active, or BSE confirmed the name
  UCC_NAME_UNCHANGED: 'UCC_NAME_UNCHANGED', // the name sent is the one already held
  UCC_NAME_LIMIT_REACHED: 'UCC_NAME_LIMIT_REACHED', // too many corrections in 24 hours
  UCC_NAME_CORRECTION_IN_PROGRESS: 'UCC_NAME_CORRECTION_IN_PROGRESS', // an earlier correction is still being sent
  UCC_NAME_UPDATE_FAILED: 'UCC_NAME_UPDATE_FAILED', // BSE refused the new name
  UCC_NAME_UPDATE_UNAVAILABLE: 'UCC_NAME_UPDATE_UNAVAILABLE', // BSE could not be reached, or the change could not be confirmed

  // Fixerra
  FIXERRA_ERROR: 'FIXERRA_ERROR',
  FIXERRA_REGISTER_USER_FAILED: 'FIXERRA_REGISTER_USER_FAILED',
  FIXERRA_AUTH_CODE_FAILED: 'FIXERRA_AUTH_CODE_FAILED',
  FIXERRA_API_TIMEOUT: 'FIXERRA_API_TIMEOUT',
  FIXERRA_API_UNAVAILABLE: 'FIXERRA_API_UNAVAILABLE',
  FIXERRA_USER_NOT_REGISTERED: 'FIXERRA_USER_NOT_REGISTERED',
  FIXERRA_AUTH_CODE_MISSING: 'FIXERRA_AUTH_CODE_MISSING',
  FIXERRA_AUTH_CODE_EXPIRED: 'FIXERRA_AUTH_CODE_EXPIRED',
  FIXERRA_GET_REDIRECTION_FAILED: 'FIXERRA_GET_REDIRECTION_FAILED',
  // Group game
  GAME_MIN_MEMBERS: 'GAME_MIN_MEMBERS', // fewer than GROUP_GAME_MIN_MEMBERS active members
  GAME_NOT_ELIGIBLE: 'GAME_NOT_ELIGIBLE', // group has not crossed the coin gate
  GAME_INVALID_TEAM_SIZE: 'GAME_INVALID_TEAM_SIZE', // not a proper divisor of the active member count
  GAME_LOCKED: 'GAME_LOCKED', // a score exists; mode/game can no longer change
  GAME_NOT_STARTED: 'GAME_NOT_STARTED', // creator has not selected a mode and game yet
  GAME_NOT_OPEN: 'GAME_NOT_OPEN', // round closed or tournament finished
  GAME_NOT_PARTICIPANT: 'GAME_NOT_PARTICIPANT', // requesting user is not in the current round
  GAME_NO_TRIES_LEFT: 'GAME_NO_TRIES_LEFT', // all tries used in this round
  // Weekly contest between circles
  CONTEST_NOT_FOUND: 'CONTEST_NOT_FOUND',
  CONTEST_NOT_QUALIFIED: 'CONTEST_NOT_QUALIFIED', // v4: the circle's coins are below CONTEST_QUALIFY_GROUP_COINS (groupCoins.ts)
  CONTEST_MIN_MEMBERS: 'CONTEST_MIN_MEMBERS', // fewer than CONTEST_MIN_MEMBERS active members
  CONTEST_NOT_CREATOR: 'CONTEST_NOT_CREATOR', // only the circle creator can register or cancel
  CONTEST_REGISTRATION_CLOSED: 'CONTEST_REGISTRATION_CLOSED', // outside Monday 00:00 – Friday 23:59:59 IST
  CONTEST_INVALID_TEAM_COUNT: 'CONTEST_INVALID_TEAM_COUNT', // @deprecated: never sent since one team per circle (November 2026); was: not in contestTeamOptions(yesCount)
  CONTEST_NOT_REGISTERED: 'CONTEST_NOT_REGISTERED', // nothing to cancel
  CONTEST_NOT_LIVE: 'CONTEST_NOT_LIVE', // tries can only start on Saturday of a LIVE contest
  CONTEST_NOT_TEAM_MEMBER: 'CONTEST_NOT_TEAM_MEMBER', // requesting user is not on that team
  CONTEST_NO_TRIES_LEFT: 'CONTEST_NO_TRIES_LEFT', // v4: the player used all their tries (v3: the team)
  CONTEST_TRY_NOT_FOUND: 'CONTEST_TRY_NOT_FOUND', // unknown try, or started by someone else
  CONTEST_TRY_ALREADY_SUBMITTED: 'CONTEST_TRY_ALREADY_SUBMITTED', // a try's score can be sent once
  CONTEST_SUBMIT_TOO_LATE: 'CONTEST_SUBMIT_TOO_LATE', // after submitGraceEndsAt
  // Weekly contest v3 (contestRounds.ts)
  CONTEST_ROUND_NOT_OPEN: 'CONTEST_ROUND_NOT_OPEN', // the circle has no open round this week
  CONTEST_NO_COINS: 'CONTEST_NO_COINS', // the member's available wallet is 0
  CONTEST_ALREADY_CONTRIBUTED: 'CONTEST_ALREADY_CONTRIBUTED', // already YES this week
  CONTEST_NOT_CONTRIBUTED: 'CONTEST_NOT_CONTRIBUTED', // nothing to cancel / not a contributor
  CONTEST_CANCEL_WINDOW_CLOSED: 'CONTEST_CANCEL_WINDOW_CLOSED', // Friday: contributions can no longer be cancelled
  CONTEST_NOT_COVERED: 'CONTEST_NOT_COVERED', // the contributors' coins do not cover the chosen split
  CONTEST_SPLIT_NOT_AVAILABLE: 'CONTEST_SPLIT_NOT_AVAILABLE', // teamCount not in contestSplitOptions(...)
  CONTEST_RECONFIRM_NOT_PENDING: 'CONTEST_RECONFIRM_NOT_PENDING', // nothing to re-confirm
  CONTEST_VOTE_INVALID_CANDIDATE: 'CONTEST_VOTE_INVALID_CANDIDATE', // the candidate is not a YES contributor
  CONTEST_NOT_ACTIVE_PLAYER: 'CONTEST_NOT_ACTIVE_PLAYER', // only the team's active player may start a try
  CONTEST_HANDOVER_NOT_ALLOWED: 'CONTEST_HANDOVER_NOT_ALLOWED', // 409 v4 pass (POST /contests/current/passes, Nov 2026): the player already started a try, or nobody is left to take the spot (a team of exactly CONTEST_PLAYERS_PER_TEAM included). v3: not the active player/creator, a try already started, or nobody left
  CONTEST_GAME_LOCKED: 'CONTEST_GAME_LOCKED', // the game cannot change after Friday 23:59
  CONTEST_CONSENT_REQUIRED: 'CONTEST_CONSENT_REQUIRED', // 403: accept the 18+ consent (CONTEST_CONSENT_VERSION) before contest actions
  CONTEST_CONSENT_STALE: 'CONTEST_CONSENT_STALE', // 409: the consent wording changed — refetch GET /contests/current and accept again
  // 18+ self-declaration (ageDeclaration.ts)
  AGE_DECLARATION_STALE: 'AGE_DECLARATION_STALE', // 409: the pop-up wording changed — refetch GET /auth/me and ask again
  AGE_DECLARATION_ALREADY_ANSWERED: 'AGE_DECLARATION_ALREADY_ANSWERED', // 409: a different answer is already saved; only an admin reset lets the user answer again
  // 18+ unlock requests (ageUnlockRequest.ts)
  AGE_UNLOCK_NOT_ALLOWED: 'AGE_UNLOCK_NOT_ALLOWED', // 409: the contest is not locked by the user's own NO answer (not locked, or locked by a date of birth on file) — no request can be sent
  AGE_UNLOCK_ALREADY_PENDING: 'AGE_UNLOCK_ALREADY_PENDING', // 409: a request is already waiting for review — refetch GET /contests/current
  AGE_UNLOCK_ALREADY_REVIEWED: 'AGE_UNLOCK_ALREADY_REVIEWED', // 409 (admin panel): the request was already approved or declined
  // Weekly contest v4 (contestParticipation.ts)
  CONTEST_NOT_ENOUGH_YES: 'CONTEST_NOT_ENOUGH_YES', // fewer than CONTEST_MIN_YES members said yes this week — the creator cannot register yet
  CONTEST_ALREADY_YES_ELSEWHERE: 'CONTEST_ALREADY_YES_ELSEWHERE', // 409: the member's YES is in another circle this week (data.groupId, data.groupName) — resend with switch: true to move it
  CONTEST_LOCKED_ELSEWHERE: 'CONTEST_LOCKED_ELSEWHERE', // another circle registered with this member this week — no YES here until next week
  CONTEST_ANSWER_LOCKED: 'CONTEST_ANSWER_LOCKED', // this circle registered with the member — the YES cannot be withdrawn this week (servers before plan 49; since plan 49 a NO leaves the team, see CONTEST_TEAM_AT_MINIMUM)
  CONTEST_TEAM_AT_MINIMUM: 'CONTEST_TEAM_AT_MINIMUM', // plan 49, 409: leaving would leave fewer than CONTEST_MIN_YES members on the registered team (details: { teamSize, minPlayers })
  CONTEST_LOW_COINS: 'CONTEST_LOW_COINS', // v5, 409: saying YES needs CONTEST_MIN_COINS_TO_JOIN personal coins once the circle's own coins are used (details: { balance, required })
  CONTEST_NOT_PLAYER: 'CONTEST_NOT_PLAYER', // only the team's players (CONTEST_PLAYERS_PER_TEAM) may start a try
  CONTEST_VOTING_CLOSED: 'CONTEST_VOTING_CLOSED', // votes are accepted only after the registration and before Saturday 00:00 IST
  CONTEST_TEAM_NOT_VOTING: 'CONTEST_TEAM_NOT_VOTING', // a team of exactly CONTEST_PLAYERS_PER_TEAM has no vote: everyone plays
  CONTEST_PICK_LOCKED: 'CONTEST_PICK_LOCKED', // 409: the creator's pick is confirmed for this week — try again next week
  CONTEST_PICK_CLOSED: 'CONTEST_PICK_CLOSED', // 409: picking/confirming closed (after Thursday night, or the week is not in registration)
  CONTEST_PICK_NOT_ELIGIBLE: 'CONTEST_PICK_NOT_ELIGIBLE', // 422: confirm refused — the circle is not qualified or has fewer than CONTEST_MIN_MEMBERS active members
  CONTEST_PICK_NOT_CREATOR: 'CONTEST_PICK_NOT_CREATOR', // 403: only the circle's creator picks it
  CONTEST_PICK_REQUIRED: 'CONTEST_PICK_REQUIRED', // 409: the circle's creator has not confirmed it for this week — no answers or registration (switch ON)
  COUPON_NOT_FOUND: 'COUPON_NOT_FOUND', // no coupon with that id, or the member is not a recipient
  COUPON_EXPIRED: 'COUPON_EXPIRED', // CONTEST_COUPON_VALID_HOURS passed — cannot redeem or download
  COUPON_ALREADY_REDEEMED: 'COUPON_ALREADY_REDEEMED', // somebody on the team pressed Redeem first
  COUPON_CONTENT_REQUIRED: 'COUPON_CONTENT_REQUIRED', // the admin sent neither text nor image
  COUPON_REDEEMED_CANNOT_UNDO: 'COUPON_REDEEMED_CANNOT_UNDO', // admin Undo after a redeem
  COUPON_NOT_REVEALED: 'COUPON_NOT_REVEALED', // Redeem before scratching — the member must reveal the coupon first
  COUPON_SCRATCHED_CANNOT_UNDO: 'COUPON_SCRATCHED_CANNOT_UNDO', // admin Undo after a member scratched (the code is out)
  CONTACT_REQUEST_ALREADY_OPEN: 'CONTACT_REQUEST_ALREADY_OPEN', // 409: the person already has an open contact request (contactRequest.ts)
  CONTACT_REQUEST_ALREADY_DONE: 'CONTACT_REQUEST_ALREADY_DONE', // 409 (admin): the contact request was already marked done
};
