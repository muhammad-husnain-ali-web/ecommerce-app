'use client'
import React from 'react'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify'
import { ismatch, getPasswordStrengt } from '@/lib/strength'
import { useRouter } from 'nextjs-toploader/app';

const resetPassword = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false)
    const [password, setPassword] = useState("")
    const [confirmPassword, setconfirmPassword] = useState("")

    const [strength, setStrength] = useState(null)
    const [passwordMatch, setPasswordMatch] = useState(false)
    const [showPwd, setShowPwd] = useState(false)
    const [showCnfPwd, setShowCnfPwd] = useState(false)

    const searchParams = useSearchParams()

    useEffect(() => {
        const ismatchResult = ismatch(password, confirmPassword)
        setPasswordMatch(ismatchResult)

    }, [password, confirmPassword])



    const handlePassword = (e) => {

        const strength = getPasswordStrengt(e.target.value)
        setPassword(e.target.value)
        setStrength(strength)
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (strength !== "Strong") {
            toast("Password is not strong enough");
            return
        }
        if (!passwordMatch) {
            toast("Passwords do not match");
            return
        }

        setLoading(true)

        const token = searchParams.get('token')
        const resetPassword = {
            password,
            confirmPassword,
            token
        }

        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/auth/reset-password`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ resetPassword })
        })
        let res = await r.json();
        setLoading(false)
        if (res.success) {
            toast(res.message)
            setTimeout(() => {
                    router.push(`${process.env.NEXT_PUBLIC_HOST}/auth/login`);
            }, 1000);
        }


    }

    return (
        <div className='w-screen h-screen flex justify-center '>
            <ToastContainer />
            <form className='w-[90%] md:w-[70%] lg:w-[50%]  my-14'>
                <div className='flex flex-col gap-4 w-full'>
                    <div className='border border-[#8a8a8a] w-full p-4 rounded-md flex flex-col gap-2'>
                        <h2 className=''>Reset your password</h2>
                        <div className="bg-[#8a8a8a] h-[1px]"></div>

                        <p className='text-black py-1 px-4'>New Password</p>

                        <div className="relative">
                            <input type={showPwd ? "text" : "password"} value={password} onChange={(e) => { handlePassword(e) }} placeholder='Password' className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                            <img
                                onClick={() => setShowPwd(!showPwd)}
                                src={showPwd ? "/eye-off.svg" : "/eye.svg"}
                                className="absolute right-2 top-3 cursor-pointer" alt="toggle" />
                        </div>

                        {password && <p className={`text-sm mt-1 font-medium ${strength === 'Weak' ? "text-red-500" : strength === "Moderate" ? "text-yellow-500" : "text-green-600"}`}>Strength: {strength} </p>}

                        <p className='text-black py-1 px-4'>Confirm New Password</p>
                        <div className="relative">
                            <input type={showCnfPwd ? "text" : "password"} value={confirmPassword} onChange={(e) => { setconfirmPassword(e.target.value) }} placeholder='Password' className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                            <img
                                onClick={() => setShowCnfPwd(!showCnfPwd)}
                                src={showCnfPwd ? "/eye-off.svg" : "/eye.svg"}
                                className="absolute right-2 top-3 cursor-pointer" alt="toggle" />
                        </div>

                        {confirmPassword && (<p className={`text-sm mt-1 ${!passwordMatch ? "text-red-500" : "text-green-500"}`}>{passwordMatch ? `Password Match` : `Password do not match`}</p>)}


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
                                "Create New Password"
                            )}

                        </button>

                    </div>
                </div>
            </form>
        </div>
    )
}

export default resetPassword
