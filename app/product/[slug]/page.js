'use client'
import React from 'react'
import Link from 'next/link'
import { useEffect, useState, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '@/app/redux/cart1/cartSlice'
 import { ToastContainer, toast } from 'react-toastify';


const Product = ({ params }) => {
    const [cartvalue, setCartvalue] = useState(1)
    const [loading, setloading] = useState(true)
    const [product, setproduct] = useState({})
    const [disabale, setdisabale] = useState(false)
    const dispatch = useDispatch();

    const ref = useRef(null)

    const getProduct = async () => {

        const { slug } = await params
        const productName = decodeURIComponent(slug)
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/product/${productName}`)
        let res = await r.json()
        setproduct(res)
        setloading(false)

    }


    const imageChange = (e) => {
    ref.current.src = e.target.src

    };
    const handleAddToCart = () => {

        const order = {
            _id: product._id,
            name: product.productName,
            image: product.images[0],
            price: product.price,
            stock: product.stock,
            description: product.description,
            quantity: cartvalue,
            qltyprice: product.price * cartvalue
        }
        
        if(product.stock<cartvalue)
        {
            toast("Stock is Insufficient");
        }
        else
        {
            toast("ADD TO CART");
            dispatch(addToCart(order));
        }

    };


    const decereaseCartValue = () => {
        if (cartvalue > 1) {
            setCartvalue(cartvalue - 1)
        }
    }
    const incereaseCartValue = () => {
        setCartvalue(cartvalue + 1)
    }


    useEffect(() => {
        if(product.stock===0){
            setdisabale(true)
        }
    }, [product])
    useEffect(() => {
        getProduct();
    }, [])
    return (<>
        <ToastContainer />

        {!loading ?( 
        <div className='md:min-h-screen min-h-[170vh]'>
            <div className=' lg:w-[70vw] mx-auto grid grid-cols-1 gap-4 md:grid-cols-2 md:my-20 my-2 h-[70vh] '>
            <div className="productimage px-3 w-full h-[70vh]">
                {product &&
                product.images && <div className="images w-full h-[75%] ">
                    
                    <img ref={ref} className='w-full h-full object-cover'
                        src={product.images[0]}
                        alt="logo" /> 
                        
                </div>
                }
                <div className="img w-full grid grid-cols-4 gap-4 pt-2 h-[25%]">
                    {product && product.images && product.images.map((img, i)=>{
                        
                        return (<img key={i} onClick={imageChange} className='object-cover w-[200px] h-[130px] cursor-pointer'
                        src={img}
                        alt="image" />)
                    })}
                </div>
            </div>
            {product && <div className="productdetail px-3 h-[70vh]">
                <div className="links text-gray-400">
                    <span><Link href={'/'}>Home</Link></span> /
                    <span>{product.productName}</span>
                </div>
                <h2 className="section py-2">
                    <span >Product Name: </span>
                    <span className='font-bold'>{product.productName}</span>
                </h2>

                <div className="stock py-3">
                    <span className='font-bold'>In stock: </span>
                    <span className='py-2 px-3 bg-[#0084d6] text-white rounded-md'>{product.stock}</span>
                </div>
                <div className="price py-3">
                    <span className='font-bold'>Price: </span>
                    <span >{product.price}</span>
                </div>
                    <div className="section text-[#8a8a8a] py-3">& Free Shipping
                </div>
                <div className='text-[#8a8a8a] py-3'>Description</div>
                <p className='text-[#52484b] w-full h-[10%] overflow-hidden text-ellipsis [display: -webkit-box] [-webkit-line-camp:10] [-webkit-box-orient:vertical] '>
                    {product.description}
                </p>
                <div className='h-[1px] bg-[#dbdbdb] w-full mb-5 mt-10'></div>
                <div className="cartdata flex items-center gap-4">
                    <div className='flex' >
                        <button className='w-8 h-8 text-center border border-[#e4e4e4] cursor-pointer' disabled={disabale} onClick={decereaseCartValue}>-</button>
                        <input className='w-8 h-8 text-center border border-[#e4e4e4] focus:outline-none' disabled={disabale} onChange={(e) => { setCartvalue(parseInt(e.target.value, 10)) }} value={cartvalue} type="text" />
                        <button className='w-8 h-8 text-center border border-[#e4e4e4] cursor-pointer' disabled={disabale} onClick={incereaseCartValue}>+</button>
                    </div>
                    <div className="cartbutton">
                        <button className='py-2 px-3 bg-[#0084d6] disabled:bg-[#aedaf8] text-white rounded-full cursor-pointer' onClick={handleAddToCart} disabled={disabale}>ADD TO CART</button>
                    </div>
                </div>
                <div className='h-[1px] bg-[#dbdbdb] w-full mt-5 mb-10'></div>
                <h2 className='font-bold text-xl'>Guaranteed Safe Checkout</h2>
                <div className='w-32 h-32'>
                    <img className='object-cover' src="https://unblast.com/wp-content/uploads/2018/08/Credit-Card-Icons.jpg" alt="" />
                </div>
            </div>}
        </div> 

</div>

        ):(
            <div className='w-full h-[100vh] flex justify-center items-center text-4xl'>
                <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-20 w-20 mb-4 animate-spin border-t-blue-500"></div>
            </div>
        )}

        

    </>
    )
}

export default Product