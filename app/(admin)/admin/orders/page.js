'use client'
import React from 'react'
import { useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import Pagination from '@/components/Pagination';

const myorders = () => {
    const [orders, setorders] = useState(null)
    const [searchValue, setsearchValue] = useState("")
    const [oldest, setoldest] = useState(true)
    const [states, setstates] = useState(null)
    const [orderID, setorderID] = useState(null)

    const [statusPopup, setStatusPopup] = useState(false)
    const [popup, setpopup] = useState(false)
    const [order, setOrder] = useState([])
    const [productShow, setProductShow] = useState(false)

    const [page, setPage] = useState(1)
        const [totalPages, setTotalPages] = useState(null)

    const statusShow = (order) => {

        setstates(order.status)
        setOrder(order)
        setStatusPopup(!statusPopup)
    }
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

    const handleChange = (e, orderId) => {
        setstates(e.target.value)
        setorderID(orderId)
    }

    const statusUpdate = async (orderId, currentStatus) => {
        if (states !== null && orderId === orderID && states !== currentStatus) {
            const status = {
                orderId,
                states,
            }
            let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/admin/status`, {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status })
            })
            let res = await r.json()
            if (res.status) {
                fetchOrders()
                toast(res.message);
            }
            setorderID(null)
            setStatusPopup(!statusPopup)
        }
        else{
            toast("Status is already " + currentStatus);
        }

    }




    const get = async () => {
        const r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/admin/orders?page=${page}`)
        const res = await r.json()
        if(res.success)
        {
            setTotalPages(res.totalOrders)
        }
        let data = []
        if (oldest) {
            data = res.orders.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
        }
        else {
            data = res.orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

        }
        return data
    }

    const search = async () => {
        const r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/admin/orders?page=${page}`)
        const res = await r.json()
        const ordersfilter = res.orders.filter(i => {
            if (i.customer.email.includes(searchValue) || i.orderId.includes(searchValue) || i.status.includes(searchValue)) {
                return i
            }
        })
        const filterOrder = await dateget(ordersfilter)
        setorders(filterOrder)
    }

    useEffect(() => {
        if (searchValue === "") {
            fetchOrders()
        }
        else {
            search()
        }
    }, [searchValue])



    const fetchOrders = async () => {
        const data = await get();
        const order = await dateget(data);

        setorders(order);
    };


    const dateget = (data) => {
        const order = data.map(i => {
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
        return order
    }

    useEffect(() => {
        fetchOrders();
    }, [page, oldest]);

    return (
        <div className='md:w-[70vw] w-[90vw] mx-auto py-20 '>
            <ToastContainer />
            <h2 className='font-bold text-4xl text-[#54595f] text-center'>All Customer Orders Details:</h2>
            <div className="search relative mx-auto w-full md:w-[50%] mt-10">
                <input placeholder='Search Order' type='text' value={searchValue} onChange={(e) => { setsearchValue(e.target.value) }} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                <button className='absolute right-1 top-[25%] cursor-pointer' onClick={() => { setsearchValue("") }}>
                    <img src="/cross.svg" alt="cross" />
                </button>
            </div>
            <button
                onClick={() => { setoldest(!oldest) }}
                className="flex items-center justify-between gap-2 my-4 w-11/12 mx-auto px-4 py-2 rounded-xl border border-gray-300 shadow-sm hover:bg-gray-100 hover:shadow-md transition text-lg font-medium cursor-pointer"
            >
                {oldest ? (
                    <>
                        <span>Newest</span>
                        <img src="/down.svg" alt="Newest" className="w-5 h-5" />
                    </>
                ) : (
                    <>
                        <span>Oldest</span>
                        <img src="/up.svg" alt="Oldest" className="w-5 h-5" />
                    </>
                )}
            </button>
            <div className='h-[1px] bg-[#dbdbdb] w-full my-4'></div>
            <div className='w-full'>
                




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
                            </div>
                        ) : (

                            <>
                            <div className="overflow-x-auto w-full bg-white shadow rounded-lg">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-100 text-center border-b">
                                            <th className="p-3">Order ID</th>
                                            <th className="p-3">Name</th>
                                            <th className="p-3">Email</th>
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
                                                <td className="p-3">{order.customer.name}</td>
                                                <td className="p-3">{order.customer.email}</td>

                                                <td className="p-3">{order.createdAt}</td>
                                                <td className="p-3">{order.paymentStatus}</td>
                                                <td className="p-3 bg-white ">
                                                    <div className={` px-2 py-1 font-semibold rounded-md ${order.status === "Pending"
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
                                                    <button className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 cursor-pointer" onClick={() => { statusShow(order) }}>
                                                        Change Status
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

            </div>

            <div >


                {popup && <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-10 bg-black/40 ">
                    <div className="bg-white p-8 rounded-2xl relative shadow-2xl max-h-[70vh] w-[360px]  sm:w-[500px] md:w-[600px] text-center overflow-y-auto">
                        <button className='cursor-pointer absolute top-3 right-3' onClick={() => { setpopup(!popup) }}>
                            <img src="/cross.svg" alt="cross" />
                        </button>
                        <button className="product bg-[#0084d6] shadow-sm shadow-blue-900 text-white text-center px-4 py-1 my-2 rounded-md  flex w-full justify-center items-center" onClick={() => { setProductShow(!productShow) }}>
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





                        <div className="ordersdata bg-white drop-shadow-md rounded-md p-4 flex flex-col gap-2 ">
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


            <div >


                {statusPopup && <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-10 bg-black/40 ">
                    <div className="bg-white p-8 rounded-2xl relative shadow-2xl max-h-[70vh] w-[360px]  sm:w-[500px] md:w-[600px] text-center overflow-y-auto">
                        <button className='cursor-pointer absolute top-3 right-3' onClick={() => { setStatusPopup(!statusPopup) }}>
                            <img src="/cross.svg" alt="cross" />
                        </button>

                        <div className="ordersdata bg-white drop-shadow-md rounded-md p-4 flex flex-col gap-2 ">
                            <div className="id w-full flex justify-between items-center py-2">
                                <span >Name:</span>
                                <span>{order.customer.name}</span>
                            </div>
                            <div className="id w-full flex justify-between items-center py-2">
                                <span >Enail:</span>
                                <span>{order.customer.email}</span>
                            </div>
                            <div className="id w-full flex justify-between items-center py-2">
                                <span >Total Price:</span>
                                <span>{order.total}</span>
                            </div>
                            <div className="flex flex-col gap-3  md:flex-row md:justify-between md:items-center w-full">
                                <label className='px-2 py-1 font-semibold rounded-md cursor-pointer bg-yellow-100 text-yellow-700'>
                                    <input type="radio" value={'Pending'} name="Status" id="" checked={states === "Pending"} onChange={(e) => { handleChange(e, order.orderId) }} />
                                    Pending
                                </label>
                                <label className='px-2 py-1 font-semibold rounded-md cursor-pointer bg-green-100 text-green-700'>
                                    <input type="radio" value={'Delivered'} name="Status" id="" checked={states === "Delivered"}  onChange={(e) => { handleChange(e, order.orderId) }} />
                                    Delivered
                                </label>
                                <label className='px-2 py-1 font-semibold rounded-md cursor-pointer bg-red-100 text-red-700'>
                                    <input type="radio" value={'Cancelled'} name="Status" id="" checked={states === "Cancelled"}  onChange={(e) => { handleChange(e, order.orderId) }} />
                                    Cancelled
                                </label>
                            </div>

                            <button className='bg-[#0084d6] shadow-sm shadow-blue-900 text-white text-center px-4 py-1 my-2 rounded-md cursor-pointer' onClick={() => { statusUpdate(order.orderId, order.status) }}>Change Status</button>

                        </div>
                    </div>
                </div>}


            </div>

        </div>
    )
}

export default myorders