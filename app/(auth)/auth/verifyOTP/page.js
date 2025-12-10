"use client";
import { useRef, useState, useEffect } from "react";
import { useSearchParams } from 'next/navigation'
import { useRouter } from 'nextjs-toploader/app';
import { useContext } from 'react'
import AuthContext from "@/app/context/useContext";

export default function OTPPage() {

  const router = useRouter();
  const { setUser } = useContext(AuthContext)
  const searchParams = useSearchParams()
  const inputRefs = useRef([]);
  const [cooldown, setCooldown] = useState(60);
  const [loading, setLoading] = useState(false)
  const [OTP, setOTP] = useState(["", "", "", "", "", ""]);



useEffect(() => {
  if (cooldown > 0) {
    const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => clearTimeout(timer);
  }
}, [cooldown]);

  const handleChange = (e, index) => {
    const value = e.target.value;

    const newOTP = [...OTP]
    newOTP[index] = value
    setOTP(newOTP)

    if (value && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }

  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputRefs.current[index - 1].focus(); // go back if empty
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(!loading)
    const finalOTP = OTP.join("");
    if (finalOTP.length !== 6) {
      return
    }
    const email = searchParams.get('email')
    const verification = {
      OTP: finalOTP,
      email: email,
    }
    let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/auth/verify-otp`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ verification })
    })
    let res = await r.json();
    setLoading(!loading)

    if (res.purpose === 'login' || res.purpose === 'register') {
      setTimeout(() => {
        if (res.success) {
          setUser({
            auth: true,
            user: res.user
          })
          router.push("/");
        }
      }, 1000);
    }
    if (res.purpose === 'forgot-password') {

      setTimeout(() => {
        if (res.success) {
          router.push(`${process.env.NEXT_PUBLIC_HOST}/auth/reset-password?token=${res.token}`);
        }
      }, 1000);
    }
  };

  const handleResend = async () =>{
    const email = searchParams.get('email')
    setCooldown(60)
    let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/auth/resend-otp`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    })
    let res = await r.json();
  }


  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-400 to-cyan-400">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-[400px] text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">OTP Verification</h2>
        <p className="text-sm text-gray-500 mb-6">
          Enter the 6-digit code we sent to your email
        </p>

        <form>
          <div className="flex justify-between gap-3 mb-6">
            {Array(6)
              .fill("")
              .map((_, i) => (
                <input
                  key={i}
                  type="text"
                  maxLength="1"
                  className="w-12 h-12 border-2 border-gray-300 rounded-xl text-center text-xl focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition"
                  ref={(el) => (inputRefs.current[i] = el)}
                  onChange={(e) => handleChange(e, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                />
              ))}
          </div>


          <button type="submit" disabled={loading} onClick={(e) => { handleSubmit(e) }} className={`w-full px-2 py-3 font-bold text-lg rounded-md text-white ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#0084d6] cursor-pointer"}`}>

            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"></path>
                </svg>
                Processing...
              </div>
            ) : (
              "Verify"
            )}

          </button>

        </form>

        <div className="mt-4 text-sm text-gray-600">
          Didn’t receive the code?{" "}
          <button type="button" disabled={cooldown > 0} onClick={handleResend} className={`font-semibold hover:underline ${cooldown > 0 ? "text-gray-400 cursor-not-allowed" : "text-[#0084d6] cursor-pointer"}`}>
            {cooldown > 0 ? `Resend OTP in ${cooldown}s` : "Resend OTP"}
          </button>
        </div>
      </div>
    </div>
  );
}