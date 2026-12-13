const nodemailer = require('nodemailer');

let transporter;

function getTransporter() {
  if (transporter) return transporter;

  if (!process.env.SMTP_HOST) {
    console.warn('[Mailer] SMTP not configured — emails will be logged to console only.');
    return null;
  }

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  return transporter;
}

async function sendMail({ to, subject, html }) {
  const transport = getTransporter();

  if (!transport) {
    console.log(`[Mailer] Would send email:\n  To: ${to}\n  Subject: ${subject}`);
    return;
  }

  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM || '"Venusescort" <noreply@venusescort.uk>',
      to,
      subject,
      html,
    });
  } catch (err) {
    console.error('[Mailer] Failed to send email:', err.message);
  }
}

async function sendPasswordResetEmail({ to, resetUrl }) {
  await sendMail({
    to,
    subject: 'Reset Your Password — Venusescort',
    html: `
      <div style="background:#f9f7f4;padding:2rem;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;">
        <div style="max-width:560px;margin:0 auto;">
          <div style="border-bottom:1px solid #e0dbd5;padding-bottom:1rem;margin-bottom:1.5rem;">
            <div style="font-size:11px;font-weight:700;letter-spacing:0.3em;text-transform:uppercase;color:#1a1a1a;">Venusescort</div>
          </div>
          <h1 style="font-size:20px;font-weight:700;color:#1a1a1a;margin-bottom:1rem;">Password Reset Request</h1>
          <p style="font-size:14px;color:#555;line-height:1.6;margin-bottom:1.5rem;">
            You requested a password reset for your Venusescort account. Click the button below to set a new password. This link expires in <strong>1 hour</strong>.
          </p>
          <a href="${resetUrl}" style="display:inline-block;background:#1a1a1a;color:#f9f7f4;font-size:12px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;padding:12px 24px;border-radius:2px;text-decoration:none;margin-bottom:1.5rem;">
            Reset Password
          </a>
          <p style="font-size:12px;color:#aaa;line-height:1.6;">
            If you didn't request this, you can safely ignore this email.<br />
            ${resetUrl}
          </p>
        </div>
      </div>
    `,
  });
}

async function sendContactNotification({ channelEmail, channelName, clientName, clientEmail, subject, message }) {
  await sendMail({
    to: channelEmail,
    subject: `Contact Form: ${subject}`,
    html: `
      <div style="background:#f9f7f4;padding:2rem;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;">
        <div style="max-width:560px;margin:0 auto;">
          <div style="border-bottom:1px solid #e0dbd5;padding-bottom:1rem;margin-bottom:1.5rem;">
            <div style="font-size:11px;font-weight:700;letter-spacing:0.3em;text-transform:uppercase;color:#1a1a1a;">Venusescort</div>
          </div>
          <div style="display:inline-block;background:#1a1a1a;color:#f9f7f4;font-size:10px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;padding:4px 10px;border-radius:2px;margin-bottom:16px;">
            New Contact Message
          </div>
          <div style="margin-bottom:16px;">
            <div style="font-size:10px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;color:#888;margin-bottom:4px;">Channel</div>
            <div style="font-size:14px;color:#1a1a1a;">${channelName}</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;">
            <div>
              <div style="font-size:10px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;color:#888;margin-bottom:4px;">Name</div>
              <div style="font-size:14px;color:#1a1a1a;">${clientName}</div>
            </div>
            <div>
              <div style="font-size:10px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;color:#888;margin-bottom:4px;">Email</div>
              <div style="font-size:14px;color:#1a1a1a;">${clientEmail}</div>
            </div>
          </div>
          <div style="margin-bottom:16px;">
            <div style="font-size:10px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;color:#888;margin-bottom:4px;">Subject</div>
            <div style="font-size:14px;color:#1a1a1a;">${subject}</div>
          </div>
          <div style="margin-bottom:16px;">
            <div style="font-size:10px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;color:#888;margin-bottom:4px;">Message</div>
            <div style="font-size:14px;color:#1a1a1a;white-space:pre-wrap;line-height:1.6;">${message}</div>
          </div>
          <hr style="border:none;border-top:1px solid #e0dbd5;margin:16px 0;" />
          <div style="font-size:11px;color:#aaa;text-align:center;">
            Automated notification from Venusescort
          </div>
        </div>
      </div>
    `,
  });
}

module.exports = { sendMail, sendPasswordResetEmail, sendContactNotification };
