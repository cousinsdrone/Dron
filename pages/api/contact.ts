import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import { google } from "googleapis";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const { name, email, subject, message, website } = req.body || {};

    // Honeypot
    if (website) return res.status(200).json({ ok: true });

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const oAuth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET
    );
    oAuth2Client.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });

    const accessToken = await oAuth2Client.getAccessToken();
    if (!accessToken?.token) return res.status(500).json({ error: "No access token" });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: process.env.OAUTH_USER,
        clientId: process.env.GOOGLE_CLIENT_ID as string,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        refreshToken: process.env.GOOGLE_REFRESH_TOKEN as string,
        accessToken: accessToken.token as string,
      },
    });

    const from = process.env.MAIL_FROM ?? `Cousins Drone Studio <${process.env.OAUTH_USER}>`;
    const to = process.env.MAIL_TO ?? (process.env.OAUTH_USER as string);

    const text = [
      `Jméno: ${name}`,
      `E-mail: ${email}`,
      subject ? `Předmět: ${subject}` : null,
      "",
      message,
    ].filter(Boolean).join("\n");

    await transporter.sendMail({
      from,
      to,
      replyTo: email,
      subject: subject ? `[Web] ${subject}` : `[Web] Nová poptávka`,
      text,
    });

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Send failed" });
  }
}
