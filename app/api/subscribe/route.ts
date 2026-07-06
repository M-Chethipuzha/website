import { NextResponse } from "next/server";

/**
 * POST /api/subscribe — newsletter signup endpoint.
 *
 * Ships as a validated stub that always succeeds. Wire up your provider by
 * uncommenting ONE of the blocks below and adding its API key to .env.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let email: unknown;
  try {
    ({ email } = await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (typeof email !== "string" || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  try {
    /* ------------------------------------------------------------------
     * OPTION 1: Buttondown (https://buttondown.email)
     * .env: BUTTONDOWN_API_KEY=xxxx
     * ------------------------------------------------------------------
     * const res = await fetch("https://api.buttondown.email/v1/subscribers", {
     *   method: "POST",
     *   headers: {
     *     Authorization: `Token ${process.env.BUTTONDOWN_API_KEY}`,
     *     "Content-Type": "application/json",
     *   },
     *   body: JSON.stringify({ email_address: email }),
     * });
     * if (!res.ok) throw new Error(`Buttondown responded ${res.status}`);
     */

    /* ------------------------------------------------------------------
     * OPTION 2: ConvertKit (https://convertkit.com)
     * .env: CONVERTKIT_API_KEY=xxxx  CONVERTKIT_FORM_ID=xxxx
     * ------------------------------------------------------------------
     * const res = await fetch(
     *   `https://api.convertkit.com/v3/forms/${process.env.CONVERTKIT_FORM_ID}/subscribe`,
     *   {
     *     method: "POST",
     *     headers: { "Content-Type": "application/json" },
     *     body: JSON.stringify({ api_key: process.env.CONVERTKIT_API_KEY, email }),
     *   }
     * );
     * if (!res.ok) throw new Error(`ConvertKit responded ${res.status}`);
     */

    /* ------------------------------------------------------------------
     * OPTION 3: Mailchimp
     * .env: MAILCHIMP_API_KEY=xxxx-usXX  MAILCHIMP_AUDIENCE_ID=xxxx
     * ------------------------------------------------------------------
     * const dc = process.env.MAILCHIMP_API_KEY!.split("-")[1];
     * const res = await fetch(
     *   `https://${dc}.api.mailchimp.com/3.0/lists/${process.env.MAILCHIMP_AUDIENCE_ID}/members`,
     *   {
     *     method: "POST",
     *     headers: {
     *       Authorization: `Bearer ${process.env.MAILCHIMP_API_KEY}`,
     *       "Content-Type": "application/json",
     *     },
     *     body: JSON.stringify({ email_address: email, status: "subscribed" }),
     *   }
     * );
     * if (!res.ok) throw new Error(`Mailchimp responded ${res.status}`);
     */

    // Stub: log server-side so signups aren't silently lost before you
    // connect a provider.
    console.log(`[subscribe] new signup: ${email}`);

    return NextResponse.json({ message: "Thanks for subscribing! 🎉" });
  } catch (error) {
    console.error("[api/subscribe]", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
