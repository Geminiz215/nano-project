import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

// Generate random 4 digit OTP
export function generateOtp(): string {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

// Buat JWT dengan OTP
export function createOtpToken(email: string, otp: string): string {
  return jwt.sign(
    { email, otp },
    JWT_SECRET,
    { expiresIn: "5m" } // OTP valid 5 menit
  );
}

// Verifikasi JWT dan cek OTP
export function verifyOtpToken(token: string, otp: string) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as {
      email: string;
      otp: string;
    };
    if (decoded.otp !== otp) {
      return { valid: false, message: "OTP salah" };
    }
    return { valid: true, email: decoded.email };
  } catch (err) {
    return { valid: false, message: "Token tidak valid atau sudah expired" };
  }
}
