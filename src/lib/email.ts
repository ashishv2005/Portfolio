import nodemailer, { Transporter } from 'nodemailer';

export type ContactFormPayload = {
    name: string
    email: string
    subject: string
    message: string
}

type MailEnvConfig = {
    host: string
    port: number
    secure: boolean
    auth: {
        user: string
        pass: string
    }
    from: string
    to: string
}

const REQUIRED_ENV_VARS = [
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_USER',
    'SMTP_PASSWORD'
] as const

const getEnvConfig = (): MailEnvConfig => {
    const missingVars = REQUIRED_ENV_VARS.filter((key) => !process.env[key])

    if (missingVars.length > 0) {
        throw new Error(
            `Missing required SMTP environment variables: ${missingVars.join(', ')}`
        )
    }

    const port = Number(process.env.SMTP_PORT)

    if (Number.isNaN(port)) {
        throw new Error('The SMTP_PORT environment variable must be a valid number')
    }

    const secure =
        process.env.SMTP_SECURE?.toLowerCase() === 'true' || port === 465

    return {
        host: process.env.SMTP_HOST!,
        port,
        secure,
        auth: {
            user: process.env.SMTP_USER!,
            pass: process.env.SMTP_PASSWORD!
        },
        from: process.env.CONTACT_FROM_EMAIL ?? process.env.SMTP_USER!,
        to: process.env.CONTACT_RECIPIENT ?? 'ajayv6583@gmail.com'
    }
}

const createTransporter = (): Transporter => {
    const config = getEnvConfig()

    return nodemailer.createTransport({
        host: config.host,
        port: config.port,
        secure: config.secure,
        auth: config.auth
    })
}

const globalForMailer = globalThis as unknown as {
    contactMailer?: Transporter
}

const getTransporter = (): Transporter => {
    if (!globalForMailer.contactMailer) {
        globalForMailer.contactMailer = createTransporter()
    }
    return globalForMailer.contactMailer
}

const escapeHtml = (value: string) =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')

const buildHtmlTemplate = ({
    name,
    email,
    subject,
    message
}: ContactFormPayload) => `
  <html lang="en">
    <head>
      <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>New Contact Message</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background-color: #f9fafb;
          margin: 0;
          padding: 0;
          color: #111827;
        }
        .container {
          max-width: 600px;
          margin: 32px auto;
          background: #ffffff;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          box-shadow: 0 15px 35px rgba(15, 23, 42, 0.08);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #06b6d4, #2563eb);
          color: #ffffff;
          padding: 28px 32px;
        }
        .header h1 {
          margin: 0;
          font-size: 24px;
          font-weight: 700;
        }
        .content {
          padding: 32px;
          line-height: 1.6;
        }
        .label {
          font-size: 14px;
          font-weight: 600;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 4px;
        }
        .value {
          font-size: 16px;
          margin-bottom: 18px;
          color: #111827;
        }
        .message {
          margin-top: 12px;
          padding: 20px;
          background: #f9fafb;
          border-radius: 10px;
          border: 1px solid #e5e7eb;
          white-space: pre-wrap;
        }
        .footer {
          padding: 24px 32px;
          background: #f3f4f6;
          font-size: 14px;
          color: #6b7280;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>New Contact Message</h1>
          <p style="margin: 4px 0 0;">You received a message from your portfolio contact form.</p>
        </div>
        <div class="content">
          <div>
            <div class="label">Sender</div>
            <div class="value">${escapeHtml(name)}</div>
          </div>
          <div>
            <div class="label">Email</div>
            <div class="value"><a href="mailto:${escapeHtml(
    email
)}" style="color: #2563eb; text-decoration: none;">${escapeHtml(
    email
)}</a></div>
          </div>
          <div>
            <div class="label">Subject</div>
            <div class="value">${escapeHtml(subject)}</div>
          </div>
          <div>
            <div class="label">Message</div>
            <div class="message">${escapeHtml(message)}</div>
          </div>
        </div>
        <div class="footer">
          <p>This email was sent automatically from the contact form on your portfolio website.</p>
        </div>
      </div>
    </body>
  </html>
`

const buildTextTemplate = ({
    name,
    email,
    subject,
    message
}: ContactFormPayload) => `New contact message from your portfolio:

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
`

export const sendContactEmail = async (
    payload: ContactFormPayload
): Promise<void> => {
    const transporter = getTransporter()
    const config = getEnvConfig()

    await transporter.sendMail({
        from: config.from,
        to: config.to,
        replyTo: `"${payload.name}" <${payload.email}>`,
        subject: `[Portfolio] ${payload.subject}`,
        text: buildTextTemplate(payload),
        html: buildHtmlTemplate(payload)
    })
}


