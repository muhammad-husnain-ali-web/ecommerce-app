// 'use client'
// import React from 'react'
// import { useForm } from 'react-hook-form'
// import { ToastContainer, toast } from 'react-toastify'
// import { useRouter } from 'nextjs-toploader/app';
// import Link from 'next/link'

// const register = () => {
//     const router = useRouter();
//     const { register, resetField, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();

//     const onSubmit = async (user) => {

//         let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/auth/register`, {
//             method: "POST", headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ user })
//         })
//         let res = await r.json();
//         toast(res.message);
//         console.log(res)
//         if (res.success) {
//             router.push(`${process.env.NEXT_PUBLIC_HOST}/auth/verifyOTP?email=${res.email}`);
//         }
//     }
//     return (<div className='w-screen h-screen flex justify-center '>
//         <ToastContainer />
//         <form onSubmit={handleSubmit(onSubmit)} className='w-[90%] md:w-[70%] lg:w-[50%]  my-14'>
//             <div className='flex flex-col gap-4 w-full'>
//                 <div className='border border-[#8a8a8a] w-full p-4 rounded-md flex flex-col gap-2'>
//                     <h2 className=''>Register your account</h2>
//                     <div className="bg-[#8a8a8a] h-[1px]"></div>

//                     <p className='text-black py-1 px-4'>Name</p>
//                     <input type='text' placeholder='Enter your name' {...register("name", { required: { value: true, message: "Name is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
//                     {errors.name && <div className='text-red-600'>{errors.name.message}</div>}

//                     <p className='text-black py-1 px-4'>Email</p>
//                     <input type='text' placeholder='Enter your email' {...register("email", { required: { value: true, message: "Email is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
//                     {errors.email && <div className='text-red-600'>{errors.email.message}</div>}

//                     <p className='text-black py-1 px-4'>Password</p>
//                     <input type='password' placeholder='Enter your password' {...register("password", { required: { value: true, message: "Password is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
//                     {errors.password && <div className='text-red-600'>{errors.password.message}</div>}

//                     <p className='text-black py-1 px-4'>Confirm Password</p>
//                     <input type='password' placeholder='Enter your password again...' {...register("confirmPassword", { required: { value: true, message: "Password is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
//                     {errors.confirmPassword && <div className='text-red-600'>{errors.confirmPassword.message}</div>}

//                     <span className='my-2'>Already have an account? <Link href={`${process.env.NEXT_PUBLIC_HOST}/auth/login`} className='text-blue-600 underline'>Sign in</Link></span>

//                     <div className="w-full my-4 flex justify-center items-center gap-2">
//                         {/* <input disabled={isSubmitting} type="submit" value={'Create New Account'} className='w-full px-2 py-3 font-bold text-lg bg-[#0084d6] text-white rounded-md cursor-pointer' /> */}


//                         <button type="submit" disabled={isSubmitting} className={`w-full px-2 py-3 font-bold text-lg rounded-md text-white ${isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-[#0084d6] cursor-pointer"}`}>

//                             {isSubmitting ? (
//                                 <div className="flex items-center justify-center gap-2">
//                                     <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"></path>
//                                     </svg>
//                                     Processing...
//                                 </div>
//                             ) : (
//                                 "Create New Account"
//                             )}

//                         </button>

//                     </div>
//                     {isSubmitting && <div>Loading....</div>}

//                 </div>
//             </div>
//         </form>
//     </div>

//     )
// }

// export default register






'use client'
import React from 'react'
import { useForm } from 'react-hook-form'
import { ToastContainer, toast } from 'react-toastify'
import { useState, useEffect} from 'react'
import { useRouter } from 'nextjs-toploader/app';
import Link from 'next/link'

import { getPasswordStrengt } from '@/lib/strength'
import { ismatch } from '@/lib/strength'
import Button from '@/components/Button'

const register = () => {
    const router = useRouter();
    const { register, resetField, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
    const [strength, setStrength] = useState(null)
    const [password, setPassword] = useState(null)
    const [confirmPassword, setconfirmPassword] = useState(null)
    const [passwordMatch, setPasswordMatch] = useState(false)
    const [showPwd, setShowPwd] = useState(false)
    const [showCnfPwd, setShowCnfPwd] = useState(false)



    useEffect(() => {
        const ismatchResult = ismatch(password, confirmPassword)
        setPasswordMatch(ismatchResult)

    }, [password, confirmPassword])



    const handlePassword = (e) => {

        const strength = getPasswordStrengt(e.target.value)
        setPassword(e.target.value)
        setStrength(strength)
    }

    const handleConfirmPassword = (e) => {

        setconfirmPassword(e.target.value)
    }

    const onSubmit = async (user) => {

        if (strength !== "Strong") {
            toast("Password is not strong enough");
            return
        }
        if (!passwordMatch) {
            toast("Passwords do not match");
            return
        }

        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/auth/register`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user })
        })
        let res = await r.json();
        toast(res.message);
        if (res.success) {
            router.push(`${process.env.NEXT_PUBLIC_HOST}/auth/verifyOTP?email=${res.email}`);
        }
    }
    return (<div className='w-screen min-h-screen flex justify-center '>
        <ToastContainer />
        <form onSubmit={handleSubmit(onSubmit)} className='w-[90%] md:w-[70%] lg:w-[50%]  my-14'>
            <div className='flex flex-col gap-4 w-full'>
                <div className='border border-[#8a8a8a] w-full p-4 rounded-md flex flex-col gap-2'>
                    <h2 className=''>Register your account</h2>
                    <div className="bg-[#8a8a8a] h-[1px]"></div>

                    <p className='text-black py-1 px-4'>Name</p>
                    <input type='text' placeholder='Enter your name' {...register("name", { required: { value: true, message: "Name is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />

                    {errors.name && <div className='text-red-600'>{errors.name.message}</div>}

                    <p className='text-black py-1 px-4'>Email</p>
                    <input type='email' placeholder='Enter your email' {...register("email", { required: { value: true, message: "Email is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                    {errors.email && <div className='text-red-600'>{errors.email.message}</div>}

                    <p className='text-black py-1 px-4'>Password</p>


                    <div className='relative'>
                        <input type={showPwd ? "text" : "password"} placeholder='Enter your password' {...register("password", { onChange: (e) => handlePassword(e) }, { required: { value: true, message: "Password is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                        <img
                            onClick={() => setShowPwd(!showPwd)}
                            src={showPwd ? "/eye-off.svg" : "/eye.svg"}
                            className="absolute right-2 top-3 cursor-pointer" alt="toggle" />
                    </div>

                    {password && <p className={`text-sm mt-1 font-medium ${strength === 'Weak' ? "text-red-500" : strength === "Moderate" ? "text-yellow-500" : "text-green-600"}`}>Strength: {strength} </p>}
                    {errors.password && <div className='text-red-600'>{errors.password.message}</div>}





                    <p className='text-black py-1 px-4'>Confirm Password</p>
                    <div className="relative">
                        <input type={showCnfPwd ? "text" : "password"} placeholder='Enter your password again...' {...register("confirmPassword", { onChange: (e) => handleConfirmPassword(e) }, { required: { value: true, message: "Password is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                        <img
                            onClick={() => setShowCnfPwd(!showCnfPwd)}
                            src={showCnfPwd ? "/eye-off.svg" : "/eye.svg"}
                            className="absolute right-2 top-3 cursor-pointer" alt="toggle" />
                    </div>

                    {confirmPassword && (<p className={`text-sm mt-1 ${!passwordMatch ? "text-red-500" : "text-green-500"}`}>{passwordMatch ? `Password Match` : `Password do not match`}</p>)}
                    {errors.confirmPassword && <div className='text-red-600'>{errors.confirmPassword.message}</div>}

                    <span className='my-2'>Already have an account? <Link href={`${process.env.NEXT_PUBLIC_HOST}/auth/login`} className='text-blue-600 underline'>Sign in</Link></span>

                    <div className="w-full my-4 flex justify-center items-center gap-2">

                        <Button isSubmitting={isSubmitting} title={"Create New Account"} />

                    </div>

                </div>
            </div>
        </form>
    </div>

    )
}

export default register