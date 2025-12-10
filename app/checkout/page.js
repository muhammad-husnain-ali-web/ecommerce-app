'use client'
import React from 'react'
import { useState, useEffect } from 'react';
import { useSelector, } from 'react-redux'
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from 'react-toastify';
import { loadStripe } from "@stripe/stripe-js";
import Button from '@/components/Button';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

const checkout = () => {

  const carts = useSelector((state) => state.cart.cartItems)
  const totalPrice = useSelector((state) => state.cart.totalPrice)
  const { register, reset, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const [showOrder, setshowOrder] = useState(false)

  useEffect(() => {
    let profile = (JSON.parse(localStorage.getItem("profile"))) || null;

    if (profile !== null) {
      const userData = {
        name: profile.name,
        email: profile.email,
        address: profile.address,
        city: profile.city,
        postal: profile.postal,
        feedback: profile.feedback
      };
      reset(userData);

    }
  }, [reset]);

  

  const onSubmit = async (data) => {

    const filter = carts.map(({ _id, qltyprice, quantity }) => ({ product: _id, qltyprice, quantity }))
    localStorage.setItem("profile", JSON.stringify(data))
    
    const newOrder = {
      profile: data,
      products: filter,
      total: totalPrice
    }
    
    
    let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/checkout`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newOrder })
    })
    let res = await r.json();
    if (!res.success) {
      toast(res.message);
    }
    
    localStorage.setItem("orderId", JSON.stringify(res.orderId))
    const stripe = await stripePromise;
    await stripe.redirectToCheckout({ sessionId: res.id });



  }
  return (
    <>
      <ToastContainer />
      <div className='bg-[#f5f7f9] block lg:hidden '>
        <div className=' h-16 flex justify-between items-center px-20'>
          <button className="summary flex justify-center items-center" onClick={() => { setshowOrder(!showOrder) }}>
            <span>{showOrder ? "Hide" : "Show"} Order Summary</span>
            <span><img src={showOrder ? "/up.svg" : "/down.svg"} alt="" /></span>
          </button>
          <div className="price  w-fit bg-[#0084d6] rounded-md text-white px-2 py-1">{totalPrice}</div>
        </div>
        {showOrder &&
          (<div className='w-[95%] mx-auto flex flex-col gap-4 '>

            {carts.map((product, i) => {
              return (<div key={i} className="card bg-white drop-shadow-md p-2 w-full flex justify-between items-center">
                <div className="detail flex justify-center items-center">
                  <div className="img relative px-3">
                    <img className='w-20 sm:w-32 rounded-md' src={product.image} alt="" />
                    <div className="quantity absolute top-0 right-0  w-fit px-2 bg-[#0084d6] text-white rounded-full">{product.quantity}</div>
                  </div>
                  <div className="name">{product.name}</div>
                </div>
                <div className="price  w-fit bg-[#0084d6] rounded-md text-white px-2 py-1">{product.qltyprice}</div>
              </div>)
            })}


            <div className="totalprice py-10 flex justify-around items-center">
              <div className='font-semibold'>Total:</div>
              <div className="price w-fit bg-[#0084d6] rounded-md text-white px-2 py-1">{totalPrice}</div>
            </div>

          </div>
          )}
      </div>
      <div className='flex'>
        <div className="left lg:w-[40vw] w-[95%] mx-auto lg:ml-[10vw]  my-10 p-10">
          <h2 className='font-bold text-lg'>Billing Details</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="w-full my-4">
              <input placeholder='Enter your name' type='text' {...register("name", { required: { value: true, message: "Name is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
              {errors.name && <div className='text-red-600'>{errors.name.message}</div>}
            </div>
            <div className="w-full my-4">
              <input placeholder='Enter your email' type='email' {...register("email", { required: { value: true, message: "email is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
              {errors.email && <div className='text-red-600'>{errors.email.message}</div>}
            </div>
            <div className="w-full my-4">
              <input placeholder='Enter your address' type='text' {...register("address", { required: { value: true, message: "Address is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
              {errors.address && <div className='text-red-600'>{errors.address.message}</div>}
            </div>

            <div className="w-full my-4 flex gap-2">

              <div className='w-1/3 flex flex-col'>
                <input placeholder='City' type='text' {...register("city", { required: { value: true, message: "City is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                {errors.city && <div className='text-red-600'>{errors.city.message}</div>}
              </div>

              <div className='w-1/3 flex flex-col'>
                <input placeholder='Postal code' type='text' {...register("postal", { required: { value: true, message: "Postal is required" }, minLength: { value: 5, message: "Must be 5 characters" }, maxLength: { value: 5, message: "Must be 5 characters" }, })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                {errors.postal && <div className='text-red-600'>{errors.postal.message}</div>}
              </div>

            </div>

            <h2 className='font-bold text-lg'>Additional information</h2>

            <div className="w-full my-4 flex gap-2">
              <textarea placeholder='Give us a feedback' rows="2" cols="50"  {...register("feedback")} className='px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]'>
              </textarea>
            </div>
            <div className="w-full my-4 flex justify-center items-center gap-2">
              
              <Button isSubmitting={isSubmitting} title={"Place Order"} />


            </div>

          </form>
        </div>

        <div className="right hidden lg:block min-h-screen w-[50vw] mx-2 my-10 py-3">
          <div className="cards flex flex-col gap-4 mr-[10vw]">

            {carts.map((product, i) => {
              return (<div key={i} className="card bg-white drop-shadow-md rounded-md w-full p-2 flex justify-between items-center">
                <div className="detail flex justify-center items-center">
                  <div className="img relative px-3">
                    <img className='w-20 rounded-md' src={product.image} alt="" />
                    <div className="quantity absolute top-0 right-0  w-fit px-2 bg-[#0084d6] text-white rounded-full">{product.quantity}</div>
                  </div>
                  <div className="name">{product.name}</div>
                </div>
                <div className="price  w-fit bg-[#0084d6] rounded-md text-white px-2 py-1">{product.qltyprice}</div>
              </div>)
            })}

          </div>

          <div className="totalprice pt-10 flex justify-around items-center">
            <div className='font-semibold'>Total:</div>
            <div className="price  w-fit bg-[#0084d6] rounded-md text-white px-2 py-1">{totalPrice}</div>
          </div>

        </div>
      </div>
    </>
  )
}

export default checkout