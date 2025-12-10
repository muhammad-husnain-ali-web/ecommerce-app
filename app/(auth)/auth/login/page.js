'use client'
import React from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ToastContainer, toast } from 'react-toastify'
import Link from 'next/link'
import { useRouter } from 'nextjs-toploader/app';
import Button from '@/components/Button'

const login = () => {
    const router = useRouter();

    const { register, resetField, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
    const [showPwd, setShowPwd] = useState(false)

    const onSubmit = async (user) => {
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/auth/login`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user })
        })
        let res = await r.json();
        if (res) {
            toast(res.message);
        }

        setTimeout(() => {
            if (res.success) {
                router.push(`${process.env.NEXT_PUBLIC_HOST}/auth/verifyOTP?email=${res.email}`);
            }
        }, 1000);
    }
    return (<div className='w-screen h-screen flex justify-center '>
        <ToastContainer />
        <form onSubmit={handleSubmit(onSubmit)} className='w-[90%] md:w-[70%] lg:w-[50%]  my-14'>
            <div className='flex flex-col gap-4 w-full'>
                <div className='border border-[#8a8a8a] w-full p-4 rounded-md flex flex-col gap-2'>
                    <h2 className=''>Login your account</h2>
                    <div className="bg-[#8a8a8a] h-[1px]"></div>

                    <p className='text-black py-1 px-4'>Email</p>
                    <input type='text' placeholder='Enter your email' {...register("email", { required: { value: true, message: "Email is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                    {errors.email && <div className='text-red-600'>{errors.email.message}</div>}

                    <p className='text-black py-1 px-4'>Password</p>
                    <div className="relative">
                        <input type={showPwd ? "text" : "password"} placeholder='Enter your password' {...register("password", { required: { value: true, message: "Password is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                        <img
                            onClick={() => setShowPwd(!showPwd)}
                            src={showPwd ? "/eye-off.svg" : "/eye.svg"}
                            className="absolute right-2 top-3 cursor-pointer" alt="toggle" />
                    </div>
                    {errors.password && <div className='text-red-600'>{errors.password.message}</div>}


                    <div className="flex sm:flex-row flex-col items-center justify-between w-full">
                        <span className='my-2'>Dont have an account? <Link href={`${process.env.NEXT_PUBLIC_HOST}/auth/register`} className='text-blue-600 underline'>register</Link></span>
                        <span className='my-2'> <Link href={`${process.env.NEXT_PUBLIC_HOST}/auth/forgot-password`} className='text-blue-600 underline'>Forgot Password</Link></span>
                    </div>
                    <div className="w-full my-4 flex justify-center items-center gap-2">
                        <Button isSubmitting={isSubmitting} title={"Login"} />
                    </div>

                </div>
            </div>
        </form>
    </div>

    )
}

export default login