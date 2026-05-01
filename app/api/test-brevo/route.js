import { NextResponse } from "next/server"

export async function GET(request) {
  try {
    const apiKey = process.env.BREVO_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        { 
          error: "BREVO_API_KEY not configured",
          status: "error"
        },
        { status: 500 }
      )
    }

    // Test 1: Check Account Info
    console.log("Test 1: Checking Brevo account...")
    const accountResponse = await fetch("https://api.brevo.com/v3/account", {
      method: "GET",
      headers: {
        "api-key": apiKey,
      },
    })

    const accountData = await accountResponse.json()

    if (!accountResponse.ok) {
      return NextResponse.json(
        {
          status: "error",
          test: "account_check",
          message: "Failed to authenticate with Brevo API",
          statusCode: accountResponse.status,
          error: accountData.message || accountData.error,
          possibleCauses: [
            "Invalid API key",
            "API key expired",
            "API key doesn't have required permissions"
          ],
          action: "Check API key at https://app.brevo.com/settings/account/api"
        },
        { status: accountResponse.status }
      )
    }

    // Test 2: Check Senders
    console.log("Test 2: Checking verified senders...")
    const sendersResponse = await fetch("https://api.brevo.com/v3/senders", {
      method: "GET",
      headers: {
        "api-key": apiKey,
      },
    })

    const sendersData = await sendersResponse.json()
    
    const senderEmail = "smartambulance.in@gmail.com"
    const verifiedSender = sendersData.senders?.find(s => 
      s.email?.toLowerCase() === senderEmail.toLowerCase() && s.isVerified
    )

    const sendersList = sendersData.senders?.map(s => ({
      email: s.email,
      name: s.name,
      isVerified: s.isVerified,
      status: s.isVerified ? "✅ VERIFIED" : "❌ NOT VERIFIED"
    })) || []

    // Test 3: Get Client IP
    const clientIP = request.headers.get("x-forwarded-for") || 
                     request.headers.get("x-real-ip") || 
                     "unknown"

    return NextResponse.json(
      {
        status: "success",
        tests: {
          account: {
            status: "passed",
            email: accountData.email,
            firstName: accountData.firstName,
            lastName: accountData.lastName,
            planType: accountData.plan?.[0]?.type || "unknown",
          },
          senders: {
            status: verifiedSender ? "passed" : "warning",
            totalSenders: sendersData.senders?.length || 0,
            sendersList: sendersList,
            configuredSender: {
              email: senderEmail,
              verified: !!verifiedSender,
              status: verifiedSender ? "✅ Ready to use" : "❌ Not verified - cannot send emails"
            }
          },
          network: {
            clientIP: clientIP,
            note: "IP address must be whitelisted in Brevo (if IP restriction enabled)"
          }
        },
        message: verifiedSender 
          ? "✅ Brevo API is working and sender is verified" 
          : "⚠️ Sender not verified - verify at https://app.brevo.com/senders/",
        nextSteps: !verifiedSender ? [
          "1. Go to https://app.brevo.com/senders/",
          "2. Verify smartambulance.in@gmail.com",
          "3. Check email for verification link",
          "4. Click verification link",
          "5. Return to test this endpoint"
        ] : []
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to test Brevo API",
        error: error.message,
        troubleshooting: [
          "Check API key is correct",
          "Check internet connection",
          "Check Brevo service status at https://brevo.statuspage.io/"
        ]
      },
      { status: 500 }
    )
  }
}
