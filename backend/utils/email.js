
import { Resend } from "resend";

export const sendOTPEmail = async (email, otp, purpose = "login") => {
  try {
    // Environment variables
    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    // Validate environment variables
    if (!apiKey) {
      throw new Error("RESEND_API_KEY is missing in environment variables");
    }

    if (!fromEmail) {
      throw new Error("RESEND_FROM_EMAIL is missing in environment variables");
    }

    // Validate email and OTP
    if (!email || !otp) {
      throw new Error("Email and OTP are required");
    }

    // Normalize recipient email
    const recipient = email.trim().toLowerCase();

    const isRegister = purpose === "register";

    // Email subject
    const subject = isRegister
      ? "Verify your Image Color Picker account"
      : "Your Image Color Picker Login Verification Code";

    // Email HTML
    const html = `
      <!DOCTYPE html>
      <html>
        <body style="
          margin:0;
          padding:24px;
          background:#f4f7fb;
          font-family:Arial,sans-serif;
        ">

          <div style="
            max-width:480px;
            margin:auto;
            background:#ffffff;
            padding:32px;
            border-radius:12px;
            border:1px solid #e5e7eb;
          ">

            <h2 style="
              color:#087cff;
              margin-top:0;
              text-align:center;
            ">
              🎨 Image Color Picker
            </h2>

            <p style="color:#333;font-size:16px;">
              Hello,
            </p>

            <p style="
              color:#555;
              font-size:15px;
              line-height:1.6;
            ">
              ${
                isRegister
                  ? "Use this verification code to complete your account registration."
                  : "Use this verification code to complete your login."
              }
            </p>

            <div style="
              margin:24px 0;
              padding:20px;
              background:#eef5ff;
              border-radius:8px;
              text-align:center;
            ">

              <div style="
                font-size:32px;
                font-weight:bold;
                letter-spacing:8px;
                color:#087cff;
              ">
                ${String(otp).replace(/[^0-9]/g, "")}
              </div>

            </div>

            <p style="
              color:#555;
              font-size:14px;
              text-align:center;
            ">
              This verification code expires according to the expiry time
              configured by our server.
            </p>

            <p style="
              color:#777;
              font-size:12px;
              margin-top:25px;
              text-align:center;
            ">
              If you did not request this code, you can safely ignore this email.
            </p>

            <hr style="
              border:none;
              border-top:1px solid #eee;
              margin:25px 0;
            ">

            <p style="
              color:#aaa;
              font-size:12px;
              text-align:center;
            ">
              © Image Color Picker
            </p>

          </div>
        </body>
      </html>
    `;

    // Initialize Resend
    const resend = new Resend(apiKey);

    // Send OTP email
    const { data, error } = await resend.emails.send({
      from: `Image Color Picker <${fromEmail}>`,
      to: [recipient],
      subject,
      html,
    });

    if (error) {
      console.error("RESEND API ERROR:", {
        name: error.name,
        message: error.message,
      });

      throw new Error(error.message || "Failed to send OTP email");
    }

    console.log("OTP EMAIL SENT:", data?.id);

    return data;

  } catch (error) {
    console.error("SEND OTP EMAIL FAILED:", error.message);
    throw error;
  }
};
