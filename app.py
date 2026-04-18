import os
from flask import Flask, redirect, request, render_template_string
from urllib.parse import quote
import smtplib
from email.mime.text import MIMEText

app = Flask(__name__, static_url_path="", static_folder=".")

# Email configuration from environment variables for security
SMTP_SERVER = os.environ.get("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.environ.get("SMTP_PORT", 587))
SENDER_EMAIL = os.environ.get("SENDER_EMAIL", "krishnakumarkm2901@gmail.com")
SENDER_PASSWORD = os.environ.get("SENDER_PASSWORD", "anjqaopmfmmwkrtr")
RECEIVER_EMAIL = os.environ.get("RECEIVER_EMAIL", "krishnakumarkm2901@gmail.com")

# Serve the index.html file from the project root.
@app.route("/")
def home():
    return app.send_static_file("index.html")

# Handle form POST requests and send email
@app.route("/send", methods=["POST"])
def send_enquiry():
    full_name = request.form.get("fullName", "").strip()
    phone = request.form.get("phone", "").strip()
    email = request.form.get("email", "").strip()
    subject = request.form.get("subject", "").strip()
    message = request.form.get("message", "").strip()

    if not (full_name and phone and email and subject and message):
        return render_template_string("""
        <html>
        <body>
        <h1>Error</h1>
        <p>All fields are required. <a href="/">Go back</a></p>
        </body>
        </html>
        """)

    if not (SENDER_EMAIL and SENDER_PASSWORD):
        return render_template_string("""
        <html>
        <body>
        <h1>Error</h1>
        <p>Email credentials are not configured. Please set SENDER_EMAIL and SENDER_PASSWORD as environment variables.</p>
        <p>Use a Gmail app password for SENDER_PASSWORD if you have 2FA enabled.</p>
        <a href="/">Go back</a>
        </body>
        </html>
        """)

    professional_message = (
        f"New Enquiry:\n"
        f"Name: {full_name}\n"
        f"Phone: {phone}\n"
        f"Email: {email}\n"
        f"Subject: {subject}\n"
        f"Message: {message}"
    )

    # Send email
    try:
        msg = MIMEText(professional_message)
        msg['Subject'] = f"Enquiry from {full_name}: {subject}"
        msg['From'] = SENDER_EMAIL
        msg['To'] = RECEIVER_EMAIL
        msg['Reply-To'] = email  # Reply to the user's email

        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(SENDER_EMAIL, SENDER_PASSWORD)
        server.sendmail(SENDER_EMAIL, RECEIVER_EMAIL, msg.as_string())
        server.quit()

        return render_template_string("""
        <html>
        <body>
        <h1>Thank You!</h1>
        <p>Your enquiry has been sent successfully. We will get back to you soon.</p>
        <a href="/">Go back to home</a>
        </body>
        </html>
        """)
    except Exception as e:
        error_text = str(e)
        if "535" in error_text or "BadCredentials" in error_text:
            error_text = (
                "Authentication failed. Please check your email and app password, "
                "and make sure Gmail allows SMTP access."
            )
        return render_template_string(f"""
        <html>
        <body>
        <h1>Error</h1>
        <p>Failed to send enquiry: {error_text}</p>
        <p>If you use Gmail, create an app password and set it in SENDER_PASSWORD.</p>
        <a href="/">Go back</a>
        </body>
        </html>
        """)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000)