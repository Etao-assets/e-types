import { z } from 'zod';

/**
 * Contact requests, shared by the API (etao-nextjs) and the mobile app
 * (etao-mobile).
 *
 * A signed-in person writes one message to Etao from any "Contact us" in
 * the app (POST /contact-requests). Full admins read it on the admin
 * Investors page ("Contact requests" tab), call or e-mail the person and
 * mark it done; the person then gets one CONTACT_REQUEST_DONE push.
 *
 * The server owns every rule and every word the app shows: the app renders
 * ContactRequestView (GET /contact-requests/current and the POST answer).
 * The message and the staff note are never sent back to the app.
 */

/** Longest message a person can send. */
export const CONTACT_REQUEST_MESSAGE_MAX = 1000;

/** Longest staff note saved when a request is marked done. Never sent to the app. */
export const CONTACT_REQUEST_NOTE_MAX = 500;

export enum ContactRequestStatusEnum {
  /** Waiting for the team. A person has at most one. */
  OPEN = 'OPEN',
  /** The team dealt with it. The person may write again. */
  DONE = 'DONE',
}
export const ContactRequestStatusSchema = z.nativeEnum(ContactRequestStatusEnum);

/** Where in the app the person tapped "Contact us". */
export enum ContactRequestSourceEnum {
  /** The account card on the Profile screen. */
  PROFILE_ACCOUNT_CARD = 'PROFILE_ACCOUNT_CARD',
  /** The "Contact us" row of the Profile menu. */
  PROFILE_MENU = 'PROFILE_MENU',
  /** The Account verification screen. */
  ACCOUNT_VERIFICATION = 'ACCOUNT_VERIFICATION',
  /** The Weekly contest 18+ pop-up. */
  CONTEST_AGE_CONSENT = 'CONTEST_AGE_CONSENT',
  /** Anything else, including a value this version does not know. */
  OTHER = 'OTHER',
}

/**
 * POST /contact-requests body. The answer is the fresh ContactRequestView.
 * 409 CONTACT_REQUEST_ALREADY_OPEN while a request is open.
 */
export const ContactRequestCreateSchema = z.object({
  /** The person's own words: trimmed, 1 to CONTACT_REQUEST_MESSAGE_MAX characters. */
  message: z
    .string()
    .trim()
    .min(1, 'Please write your message')
    .max(CONTACT_REQUEST_MESSAGE_MAX, `Message must be ${CONTACT_REQUEST_MESSAGE_MAX} characters or fewer`),
  /** Where "Contact us" was tapped. Missing or unknown values are saved as OTHER, never refused. */
  source: z.nativeEnum(ContactRequestSourceEnum).catch(ContactRequestSourceEnum.OTHER),
  appVersion: z.string().max(32).optional(),
  platform: z.enum(['android', 'ios']).optional(),
});
export type ContactRequestCreate = z.infer<typeof ContactRequestCreateSchema>;

/** The person's request state, written by the server. */
export const ContactRequestViewSchema = z.object({
  /** true: the app may show the message box. false while a request is open. */
  canSend: z.boolean(),
  /** When the open request was sent; null when none is open. */
  openSince: z.coerce.date().nullable(),
  text: z.object({
    /** Shown under the message box. */
    hint: z.string(),
    /** Shown instead of the box while a request is open; null otherwise. */
    status: z.string().nullable(),
  }),
});
export type ContactRequestView = z.infer<typeof ContactRequestViewSchema>;
