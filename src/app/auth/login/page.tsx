"use client";

import { useState } from "react";
import Image from "next/image";
import axios from "axios";

export default function LoginPage() {
  const [step, setStep] = useState<"email" | "otp" | "sent">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [token, setToken] = useState("");

  const handleSendOtp = async () => {
    if (!email) return alert("Email required");

    try {
      const res = await axios.post<{ token: string }>("/api/auth", { email });
      setToken(res.data.token);
      setStep("otp");
    } catch (error: unknown) {
      // ---- safe narrowing ----
      if (axios.isAxiosError(error)) {
        console.error(error);
      } else {
        console.error("Unexpected error", error);
      }
      alert("Failed to send OTP");
    }
  };

  const handleLogin = async () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length < 4) return alert("OTP harus 4 digit");

    try {
      const res = await axios.put("/api/auth", { token, otp: enteredOtp });
      console.log("Login success:", res.data);
      setStep("sent");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        // akses response secara aman
        alert(
          (error.response?.data as { error?: string })?.error || "Invalid OTP"
        );
      } else {
        console.error("Unexpected error", error);
        alert("Invalid OTP");
      }
    }
  };

  const handleChangeOtp = (index: number, value: string) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
    }
  };

  return (
    <div className="min-h-screen flex items-center text-black justify-center bg-gray-900">
      <div className="w-full max-w-sm space-y-10">
        {/* Step 1: Email */}
        {step === "email" && (
          <div className="bg-white shadow rounded-lg p-7 space-y-6">
            <div className="flex justify-center">
              <Image
                height={100}
                width={344}
                src="/image.png"
                alt="Logo"
                className="h-12 flex-1/2"
              />
              <div className="flex-1/2" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full border rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSendOtp}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
              Send OTP
            </button>
            <p className="text-center text-sm text-gray-500">
              OTP Valid For 5 Minute
            </p>
          </div>
        )}

        {/* Step 2: OTP */}
        {step === "otp" && (
          <div className="bg-white shadow rounded-lg p-6 space-y-6">
            <div className="flex justify-center">
              <Image
                height={100}
                width={344}
                src="/image.png"
                alt="Logo"
                className="h-12"
              />
            </div>
            <p className="text-sm text-gray-500 text-center">Input OTP</p>
            <div className="flex justify-center gap-2">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChangeOtp(i, e.target.value)}
                  className="w-12 h-12 text-center border rounded-md text-lg focus:ring-2 focus:ring-blue-500"
                />
              ))}
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
              LOGIN
            </button>
            <p className="text-center text-sm text-gray-500">
              OTP Valid For 5 Minute
            </p>
          </div>
        )}

        {/* Step 3: Email Sent */}
        {step === "sent" && (
          <div className="bg-white shadow rounded-lg p-6 space-y-6 text-center">
            <p className="text-gray-700">
              Email already sent to <strong>{email}</strong> <br />
              Please check your email.
            </p>
            <button
              onClick={() => setStep("email")}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
