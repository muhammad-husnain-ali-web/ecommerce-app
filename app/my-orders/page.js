'use client'
import React from 'react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Pagination from '@/components/Pagination'

const myorders = () => {
    const [orders, setOrders] = useState(null)
    const [popup, setpopup] = useState(false)
    const [order, setOrder] = useState([])
    const [productShow, setProductShow] = useState(false)
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(null)

    const productUpdate = async (order) => {
        let product = order.products
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/detail`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ product })
        })
        let res = await r.json();
        order.products = res
        setOrder(order)
        setpopup(!popup)
    }
    const getdata = async () => {

        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/myorders?page=${page}`)
        let res = await r.json()
        if (res.success) {
            setTotalPages(res.totalOrders)


            const orders = res.orders.map(i => {
                const date = new Date(i.createdAt);

                const formatted = date.toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true
                });

                return {
                    ...i,
                    createdAt: formatted.replace(",", "")
                };
            })


            setOrders(orders)
        }
    }


    useEffect(() => {
        getdata();
    }, [page])

    return (
        <div className='md:w-[70vw] w-[90vw] mx-auto py-20 '>
            <h2 className='font-bold text-4xl text-[#54595f] text-center'>Orders Details:</h2>
            <div className='h-[1px] bg-[#dbdbdb] w-full my-10'></div>



            {orders === null ? (<div className='w-full h-[50vh] flex justify-center items-center text-4xl'>
                <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-20 w-20 mb-4 animate-spin border-t-blue-500"></div>
            </div>) : (
                <div>
                    {orders.length == 0 ? (
                        <div className='w-full flex flex-col justify-center items-center'>
                            <div className=' w-full flex justify-center items-center gap-8  py-6'>
                                <img src="/cartempty.svg" alt="cart empty" />
                                <p className=' text-lg'>You dont have any order</p>
                            </div>
                            <button className="bg-[#0084d6] text-white px-6 py-2 rounded-md "><Link href={'/shop'}>Order</Link></button>
                        </div>
                    ) : (

                       <>
                        <div className="overflow-x-auto w-full bg-white shadow rounded-lg">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="bg-gray-100 text-center border-b">
                                        <th className="p-3">Order ID</th>
                                        <th className="p-3">Date</th>
                                        <th className="p-3">Payment Status</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Total</th>
                                        <th className="p-3">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order._id} className="hover:bg-gray-50 text-center border-b">

                                            <td className="p-3">{order.orderId}</td>

                                            <td className="p-3">{order.createdAt}</td>
                                            <td className="p-3">{order.paymentStatus}</td>
                                            <td className="p-3 bg-white">
                                                <div className={` px-2 py-1 font-semibold rounded-md  ${order.status === "Pending"
                                                    ? "bg-yellow-100 text-yellow-700"
                                                    : order.status === "Delivered"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                    }`}>{order.status}</div>
                                            </td>
                                            <td className="p-3">{order.total}</td>
                                            <td className="p-3 space-x-2 space-y-2">
                                                <button className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer" onClick={() => { productUpdate(order) }}>
                                                    View Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                          
                        </div>
                          <Pagination page={page} totalPages={totalPages} setPage={setPage}/>
                       </>
                    )}
                </div>)}


            <div >


                {popup && <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-10 bg-blue-00/50 ">
                    <div className="bg-white p-8 rounded-2xl relative shadow-2xl max-h-[70vh] w-[360px]  sm:w-[500px] md:w-[600px] text-center overflow-y-auto">
                        <button className='cursor-pointer absolute top-3 right-3' onClick={() => { setpopup(!popup) }}>
                            <img src="/cross.svg" alt="cross" />
                        </button>
                        <button className="product bg-[#0084d6] shadow-sm shadow-blue-900 text-white text-center px-4 py-1 my-2 rounded-md  flex w-full justify-center items-center cursor-pointer" onClick={() => { setProductShow(!productShow) }}>
                            <span>{productShow ? "Hide" : "Show"} Product Detail</span>
                            <span><img className='invert-100' src={productShow ? "/up.svg" : "/down.svg"} alt="" /></span>
                        </button>
                        {productShow && <div className="cards my-2 ">
                            {order && order.products.map((order, i) => {
                                return (<div key={i} className="card my-2 bg-white drop-shadow-md p-2 w-full flex justify-between items-center">
                                    <div className="detail flex justify-center items-center">
                                        <div className="img relative px-3">
                                            <img className='w-20 sm:w-32 rounded-md' src={order.productImage} alt="" />
                                            <div className="quantity absolute top-0 right-0  w-fit px-2 bg-[#0084d6] text-white rounded-full">{order.quantity}</div>
                                        </div>
                                        <div className="name">{order.productName}</div>
                                    </div>
                                    <div className="price  w-fit bg-[#0084d6] rounded-md text-white px-2 py-1">{order.qltyprice}</div>
                                </div>)
                            })}
                        </div>}





                        <div className="ordersdata bg-white drop-shadow-md rounded-md p-4 flex flex-col gap-2">
                            <div className="id w-full flex justify-between items-center py-2">
                                <span >Name:</span>
                                <span>{order.customer.name}</span>
                            </div>
                            <div className="id w-full flex justify-between items-center py-2">
                                <span >Email:</span>
                                <span>{order.customer.email}</span>
                            </div>
                            <div className="id w-full flex justify-between items-center py-2">
                                <span >Address:</span>
                                <span className='max-w-2/4 bg-white drop-shadow-md rounded-md p-2 h-10 break-words overflow-y-auto'>{order.customer.address}</span>
                            </div>
                            <div className="id w-full flex justify-between items-center py-2">
                                <span >City:</span>
                                <span>{order.customer.city}</span>
                            </div>
                            <div className="id w-full flex justify-between items-center py-2">
                                <span >postal:</span>
                                <span>{order.customer.postal}</span>
                            </div>

                            <div className="id w-full flex justify-between items-center py-2">
                                <span >Total Price:</span>
                                <span>{order.total}</span>
                            </div>
                        </div>


                    </div>
                </div>}


            </div>


        </div>
    )
}

export default myorders