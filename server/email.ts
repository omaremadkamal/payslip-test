import "server-only";

export const emailReady = () => Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);

/** Sends through Resend when configured. In development the message is printed instead. */
export async function sendEmail(message: { to: string; subject: string; text: string }) {
  if (!emailReady()) {
    if (process.env.NODE_ENV === "production") throw new Error("Email is not configured.");
    console.info(`\n--- Email to ${message.to} ---\n${message.subject}\n\n${message.text}\n---\n`);
    return;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: process.env.EMAIL_FROM, ...message }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Email provider answered ${response.status}.`);
}
