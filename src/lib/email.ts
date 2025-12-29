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
        to: process.env.CONTACT_RECIPIENT ?? 'ashishv1303@gmail.com'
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
          background-color: #050816;
          margin: 0;
          padding: 24px;
          color: #e2e8f0;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background: #0f172a;
          border-radius: 16px;
          border: 1px solid #1f2937;
          box-shadow: 0 25px 50px rgba(15, 23, 42, 0.45);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #0ea5e9, #6366f1);
          color: #f8fafc;
          padding: 32px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .header h1 {
          margin: 0;
          font-size: 24px;
          font-weight: 700;
        }
        .content {
          padding: 32px;
          line-height: 1.6;
          background: radial-gradient(circle at top right, rgba(14, 165, 233, 0.08), transparent 60%);
        }
        .label {
          font-size: 14px;
          font-weight: 600;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 4px;
        }
        .value {
          font-size: 16px;
          margin-bottom: 18px;
          color: #f8fafc;
        }
        .message {
          margin-top: 12px;
          padding: 20px;
          background: rgba(15, 23, 42, 0.9);
          border-radius: 12px;
          border: 1px solid #1d4ed8;
          white-space: pre-wrap;
          color: #cbd5f5;
          box-shadow: inset 0 0 25px rgba(37, 99, 235, 0.12);
        }
        .footer {
          padding: 24px 32px;
          background: #0b1220;
          font-size: 14px;
          color: #94a3b8;
          text-align: center;
          border-top: 1px solid #1f2937;
        }
        a {
          color: #38bdf8;
          text-decoration: none;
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
)}">${escapeHtml(email)}</a></div>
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


