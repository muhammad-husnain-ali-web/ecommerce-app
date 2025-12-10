'use client'
import React from 'react'
import { useState } from 'react'
import { useRouter } from 'nextjs-toploader/app';
import { ToastContainer, toast } from 'react-toastify';


const forgotPassword = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(!loading)
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/auth/forgot-password`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email })
        })
        let res = await r.json();
        setLoading(false)
        if(!res.success)
        {
            toast(res.message)
        }

        if (res.success) {
            router.push(`${process.env.NEXT_PUBLIC_HOST}/auth/verifyOTP?email=${res.email}`);
        }
    }


    return (
        <div className='w-screen h-screen flex justify-center '>
            <ToastContainer />
            <form className='w-[90%] md:w-[70%] lg:w-[50%]  my-14'>
                <div className='flex flex-col gap-4 w-full'>
                    <div className='border border-[#8a8a8a] w-full p-4 rounded-md flex flex-col gap-2'>
                        <h2 className=''>Forgot your password</h2>
                        <div className="bg-[#8a8a8a] h-[1px]"></div>

                        <p className='text-black py-1 px-4'>Email</p>
                        <input type='email' value={email} onChange={(e) => { setEmail(e.target.value) }} placeholder='Enter your email' className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />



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
                                "Email"
                            )}

                        </button>

                    </div>
                </div>
            </form>
        </div>
    )
}

export default forgotPassword
