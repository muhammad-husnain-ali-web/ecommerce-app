'use client'
import React from 'react'
import { useEffect, useState } from 'react'
import Link from 'next/link'

const confirmation = () => {
    const [orderId, setorderId] = useState(null)

    useEffect(() => {
        const orderId =JSON.parse(localStorage.getItem("orderId"))
        setorderId(orderId)
    }, [])


    return (
        <div className='md:w-[70vw] w-[95vw] mx-auto  my-16'>
            <div className="info flex flex-col gap-2 justify-center items-center">
                <img className="img w-fit bg-[#0084d6] rounded-full px-2 py-1" src="/cartdone.svg" alt="" />
                <h2 className='font-bold text-2xl'>Thank You For Order</h2>
                <p className='text-[#8a8a8a]'>Your order has been confirmed</p>
                {orderId && <div className="orderid">
                    <span>Order ID:</span>
                    <span >{orderId}</span>
                </div>}
                <button className='bg-[#0084d6] text-white px-2 py-1 rounded-full'><Link href={'/shop'}>Order More</Link></button>
                <h3 className='mt-8 '>Your Order Details.</h3>

                <div className='h-[1px] bg-[#dbdbdb] w-full mt-5 mb-10'></div>
            </div>

            <div className='flex justify-center items-center'>
                <Link className='bg-[#0084d6] text-white p-2 rounded-md my-2' href={'/my-orders'}>Check your Orders</Link>
            </div>
        </div>
    )
}

export default confirmation