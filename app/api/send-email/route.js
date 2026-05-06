import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

// In-memory set to track sent booking IDs (idempotency)
// This prevents duplicate emails for the same booking
const sentBookingIds = new Set()

// Reusable SMTP transporter using environment variables (Brevo SMTP relay)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp-relay.brevo.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true" || false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export async function POST(request) {
  try {
    const body = await request.json()
    const { email, name, eventType, date, slot, package: packageVal, bookingId, amount } = body

    // Validate required fields
    if (!email || !name || !bookingId) {
      console.warn("[SEND-EMAIL] Missing required fields:", { email: !!email, name: !!name, bookingId: !!bookingId })
      return NextResponse.json(
        { error: "Missing required fields: email, name, and bookingId are required" },
        { status: 400 }
      )
    }

    // IDEMPOTENCY CHECK: Prevent duplicate email sends for the same booking
    if (sentBookingIds.has(bookingId)) {
      console.warn(`[SEND-EMAIL] Duplicate email request prevented for bookingId: ${bookingId}`)
      return NextResponse.json(
        { success: true, message: "Email already sent for this booking", bookingId, isDuplicate: true },
        { status: 200 }
      )
    }

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error("[SEND-EMAIL] SMTP credentials are missing")
      return NextResponse.json(
        { error: "Email service not configured. SMTP credentials missing." },
        { status: 500 }
      )
    }

    console.log(`[SEND-EMAIL] Processing confirmation email for bookingId: ${bookingId}, recipient: ${email}`)

    // Create HTML email content
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; background-color: #0a0a0a; color: #ffffff; }
            .container { max-width: 600px; margin: 0 auto; background-color: #1a1a1a; border-radius: 12px; padding: 32px; border: 1px solid rgba(255,255,255,0.1); }
            .header { margin-bottom: 32px; }
            .header h1 { font-size: 28px; margin: 0; color: #ffffff; }
            .section { margin-bottom: 24px; }
            .section-title { font-size: 14px; color: rgba(255,255,255,0.6); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; }
            .details { background-color: rgba(255,255,255,0.05); border-left: 3px solid #ffffff; padding: 16px; border-radius: 6px; }
            .detail-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
            .detail-row:last-child { border-bottom: none; }
            .detail-label { color: rgba(255,255,255,0.6); font-size: 14px; }
            .detail-value { color: #ffffff; font-weight: 600; }
            .footer { margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.1); text-align: center; color: rgba(255,255,255,0.6); font-size: 12px; }
            .booking-id { background-color: rgba(255,255,255,0.1); padding: 12px; border-radius: 6px; margin-top: 16px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🚀 Your Drone Booking is Confirmed!</h1>
              <p style="color: rgba(255,255,255,0.7); margin: 8px 0 0 0;">We're excited to work with you</p>
            </div>

            <div class="section">
              <p style="margin: 0 0 16px 0; color: rgba(255,255,255,0.8);">Hi <strong>${name}</strong>,</p>
              <p style="margin: 0; color: rgba(255,255,255,0.7);">Thank you for booking with Youtori Media! Your drone advertising campaign is confirmed and scheduled. Here are your booking details:</p>
            </div>

            <div class="section">
              <div class="section-title">Booking Details</div>
              <div class="details">
                <div class="detail-row">
                  <span class="detail-label">Event Type</span>
                  <span class="detail-value">${eventType}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Date</span>
                  <span class="detail-value">${date}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Time Slot</span>
                  <span class="detail-value">${slot}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Package</span>
                  <span class="detail-value">${packageVal}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Amount</span>
                  <span class="detail-value">${amount || "Contact for quote"}</span>
                </div>
              </div>
              <div class="booking-id">
                <p style="margin: 0; font-size: 12px; color: rgba(255,255,255,0.6);">Booking ID</p>
                <p style="margin: 4px 0 0 0; font-size: 18px; font-weight: bold; color: #ffffff; font-family: monospace;">${bookingId}</p>
              </div>
            </div>

            <div class="section">
              <p style="margin: 0; color: rgba(255,255,255,0.7); font-size: 14px;">Our team will contact you shortly to finalize the details and discuss payment options. If you have any questions, feel free to reach out to us.</p>
            </div>

            <div class="footer">
              <p style="margin: 0;">© 2026 Youtori Media. All rights reserved.</p>
              <p style="margin: 8px 0 0 0;">Premium Drone Advertising Services</p>
            </div>
          </div>
        </body>
      </html>
    `

    // Create a plain-text fallback
    const textContent = `Hello ${name},\n\nYour drone booking is confirmed.\n\nBooking Details:\n- Booking ID: ${bookingId}\n- Service: ${packageVal}\n- Event Type: ${eventType}\n- Date: ${date}\n- Time Slot: ${slot}\n- Amount: ${amount || "Contact for quote"}\n\nThanks,\n${process.env.SENDER_NAME || "Youtori Media"}`

    // Prepare mail options
    const mailOptions = {
      from: `${process.env.SENDER_NAME || "Youtori Media"} <${process.env.SENDER_EMAIL || "noreply@youtori.media"}>`,
      to: email,
      subject: "Your Drone Booking is Confirmed 🚀",
      text: textContent,
      html: htmlContent,
    }

    // Send via SMTP
    let info
    try {
      info = await transporter.sendMail(mailOptions)
    } catch (sendErr) {
      console.error(`[SEND-EMAIL] SMTP send error for bookingId: ${bookingId}`, { error: sendErr.message, recipient: email })
      throw sendErr
    }

    // Mark this booking as sent (idempotency)
    sentBookingIds.add(bookingId)

    console.log(`[SEND-EMAIL] ✅ Email sent via SMTP for bookingId: ${bookingId}`, {
      recipient: email,
      messageId: info.messageId || "pending",
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json(
      { success: true, message: "Confirmation email sent successfully", bookingId, messageId: info.messageId || null },
      { status: 200 }
    )
  } catch (error) {
    console.error(`[SEND-EMAIL] ❌ Error processing email for bookingId: ${body.bookingId}`, {
      error: error.message,
      recipient: body.email
    })

    return NextResponse.json(
      {
        error: "Failed to send confirmation email",
        message: error.message || "Unknown error occurred",
        bookingId: body.bookingId
      },
      { status: 500 }
    )
  }
}
