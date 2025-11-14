import { NextRequest, NextResponse } from 'next/server'

import { sendContactEmail, ContactFormPayload } from '@/lib/email'

export const dynamic = "force-dynamic";
export const runtime = 'nodejs'

type ValidationErrors = Partial<Record<keyof ContactFormPayload, string>>

const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

const validatePayload = (payload: Partial<ContactFormPayload>) => {
    const errors: ValidationErrors = {}

    if (!payload.name || typeof payload.name !== 'string' || payload.name.trim().length < 2) {
        errors.name = 'Please provide a valid name.'
    }

    if (!payload.email || typeof payload.email !== 'string' || !isValidEmail(payload.email)) {
        errors.email = 'Please provide a valid email address.'
    }

    if (!payload.subject || typeof payload.subject !== 'string' || payload.subject.trim().length < 3) {
        errors.subject = 'Subject must be at least 3 characters long.'
    }

    if (!payload.message || typeof payload.message !== 'string' || payload.message.trim().length < 10) {
        errors.message = 'Message must be at least 10 characters long.'
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    }
}

export async function POST(request: NextRequest) {
    let body: Partial<ContactFormPayload>

    try {
        body = await request.json()
    } catch (error) {
        return NextResponse.json(
            {
                message: 'Invalid JSON payload.'
            },
            { status: 400 }
        )
    }

    const { isValid, errors } = validatePayload(body)

    if (!isValid) {
        return NextResponse.json(
            {
                message: 'Validation failed.',
                errors
            },
            { status: 400 }
        )
    }

    const payload: ContactFormPayload = {
        name: body.name!.trim(),
        email: body.email!.trim(),
        subject: body.subject!.trim(),
        message: body.message!.trim()
    }

    try {
        await sendContactEmail(payload)

        return NextResponse.json(
            {
                message: 'Message sent successfully.'
            },
            { status: 200 }
        )
    } catch (error) {
        console.error('Failed to send contact email', error)

        return NextResponse.json(
            {
                message: 'Unable to send your message. Please try again later.'
            },
            { status: 500 }
        )
    }
}


