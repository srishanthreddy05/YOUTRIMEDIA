import { NextResponse } from "next/server"

export async function POST(request) {
  try {
    const body = await request.json()
    const { email, name, eventType, date, slot, package: packageVal, bookingId } = body

    // Validate required fields
    if (!email || !name) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    const apiKey = process.env.BREVO_API_KEY

    if (!apiKey) {
      console.error("BREVO_API_KEY is not configured in environment variables")
      return NextResponse.json(
        { error: "Email service not configured. BREVO_API_KEY is missing." },
        { status: 500 }
      )
    }

    console.log("Sending email via Brevo API with key:", apiKey.substring(0, 20) + "...")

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

    // Send email via Brevo API
    const brevoResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: [
          {
            email: email,
            name: name,
          },
        ],
        sender: {
          email: "smartambulance.in@gmail.com",
          name: "Youtori Media",
        },
        subject: "Your Drone Booking is Confirmed 🚀",
        htmlContent: htmlContent,
      }),
    })

    if (!brevoResponse.ok) {
      const contentType = brevoResponse.headers.get("content-type")
      let errorData = {}
      let errorMessage = "Unknown error"
      
      try {
        if (contentType && contentType.includes("application/json")) {
          errorData = await brevoResponse.json()
          errorMessage = errorData.message || errorData.error || errorData.detail || JSON.stringify(errorData)
        } else {
          const text = await brevoResponse.text()
          errorMessage = text || `HTTP ${brevoResponse.status}`
          errorData = { rawResponse: text }
        }
      } catch (parseError) {
        errorMessage = `Could not parse error response (${brevoResponse.status})`
        errorData = { parseError: parseError.message }
      }
      
      console.error("Brevo API error - Status:", brevoResponse.status, "Error:", errorMessage, "Data:", errorData)
      throw new Error(`Brevo email service failed: ${errorMessage} (Status: ${brevoResponse.status})`)
    }

    const result = await brevoResponse.json()

    console.log("Email sent successfully via Brevo:", result)

    return NextResponse.json(
      { success: true, message: "Confirmation email sent successfully" },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error in send-email API route:", error.message, error.stack)

    return NextResponse.json(
      {
        error: "Failed to send confirmation email",
        message: error.message || "Unknown error occurred",
        details: error.message,
      },
      { status: 500 }
    )
  }
}
