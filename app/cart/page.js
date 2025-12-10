'use client'
import React from 'react'
import Link from 'next/link'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../redux/cart1/cartSlice'

const cart = () => {
  const dispatch = useDispatch()
  const carts = useSelector((state) => state.cart.cartItems)
  const totalPrice = useSelector((state) => state.cart.totalPrice)

  const decereaseCartValue = (id) => {
    dispatch(decreaseQuantity(id))
  }
  const incereaseCartValue = (id, quantity, stock ) => {
    if((quantity+1)>stock)
    {
      return
    }
    dispatch(increaseQuantity(id))
  }
  const removecart = (id) =>{
          dispatch(removeFromCart(id))
      }
  
  return (
    <div className='bg-[#f5f7f9] min-h-[90vh]'>
      <div className="md:w-[70vw] w-[90vw] mx-auto py-20 flex flex-col justify-center items-center md:items-start lg:mb-0 mb-20">
        <h1 className='font-bold text-4xl text-center w-full text-[#54595f]'>Cart</h1>
        {carts.length==0 ?
          (<div className='w-full mt-20'>
            <div className="bg-black h-[2px] "></div>
            <div className=' w-full flex justify-center items-center gap-8  py-6'>
              <img src="/cartempty.svg" alt="cart empty" />
              <p className=' text-lg'>Your cart is currently empty</p>
            </div>
            <button className="bg-[#0084d6] text-white px-6 py-2 "><Link href={'/shop'}>RETURN TO SHOP</Link></button>
          </div>

          ) : (<>
            <div className='w-full lg:block hidden'>
              <table className='w-full mt-20'>
              <thead className='bg-white text-black h-16'>
                <tr className='border border-[#eaeaeb]'>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>P*Q</th>
                </tr>
              </thead>
              <tbody>
                {carts.map((product, i)=>{
                  return (<tr key={i} className='border border-[#eaeaeb] w-full'>
                  <td className='h-20 w-[50%]'>
                    <div className='flex items-center justify-around'>
                      <button className='cursor-pointer w-[25%]' onClick={()=>{removecart(product._id)}} >
                        <img src="/cross.svg" alt="" />
                      </button>

                      <img className='w-7' src={product.image} alt="" />

                      <h3 className='w-[25%]'>{product.name}</h3>
                    </div>
                  </td>
                  <td className='text-center'>
                    {product.price}
                  </td>
                  <td>
                    <div className='flex justify-center items-center'>
                      <button className='w-8 h-8 text-center border border-[#e4e4e4] cursor-pointer' onClick={()=>{decereaseCartValue(product._id)}}>-</button>
                      <div className='w-8 h-8 text-center border border-[#e4e4e4] focus:outline-none'>{product.quantity}</div>
                      <button className='w-8 h-8 text-center border border-[#e4e4e4] cursor-pointer' onClick={()=>{incereaseCartValue(product._id, product.quantity, product.stock)}}>+</button>
                    </div>
                  </td>
                  <td className='text-center'>
                    {product.qltyprice}
                  </td>
                </tr>)
                })}
              </tbody>
            </table>
            </div>

            {carts.map((product, i)=>{
              return (<ul key={product._id} className='w-full lg:hidden '>
                <li className='w-full flex justify-end items-center border border-[#eaeaeb] py-3 px-2'>
                   <button className='cursor-pointer' onClick={()=>{removecart(product._id)}}>
                        <img src="/cross.svg" alt="" />
                      </button>
                </li>
                <li className='w-full flex justify-center items-center border border-[#eaeaeb] py-3 px-2'>
                   <img className='w-16' src={product.image} alt="" />
                </li>
                <li className='w-full flex justify-center items-center border border-[#eaeaeb] py-3 px-2'>
                   <div className='font-semibold'>{product.name}</div>
                </li>
                <li className='w-full flex justify-between items-center border border-[#eaeaeb] py-3 px-2'>
                   <div className='font-semibold'>Price:</div>
                   <div >{product.price}</div>
                </li>
                <li className='w-full flex justify-between items-center border border-[#eaeaeb] py-3 px-2'>
                   <div className='font-semibold'>Quality:</div>
                    <div className='flex justify-center items-center'>
                      <button className='w-8 h-8 text-center border border-[#e4e4e4] cursor-pointer' onClick={()=>{decereaseCartValue(product._id)}}>-</button>
                      <div className='w-8 h-8 text-center border border-[#e4e4e4] focus:outline-none'>{product.quantity}</div>
                      <button className='w-8 h-8 text-center border border-[#e4e4e4] cursor-pointer' onClick={()=>{incereaseCartValue(product._id, product.quantity, product.stock)}}>+</button>
                    </div>
                </li>
                <li className='w-full flex justify-between items-center border border-[#eaeaeb] py-3 px-2'>
                   <div className='font-semibold'>P*Q:</div>
                   <div >{product.qltyprice}</div>
                </li>
              </ul>)
            })}




            <div className="shop w-full flex justify-end items-center mt-20">
              <button className='bg-[#0084d6] text-white px-6 py-2'><Link href={'/shop'}>Countinue Shoping</Link></button>
            </div>

              <table className='lg:w-[50%] w-[98%] mt-20 '>
              <thead className='bg-white text-black h-16'>
                <tr className='border border-[#eaeaeb]'>
                  <th>Cart totals</th>
                </tr>
              </thead>
              <tbody>
                <tr className='border border-[#eaeaeb] w-full'>
                  <td className='h-20 w-[50%]'>
                   <div className='flex items-center justify-around'>
                    <div>Total</div>
                    <div>{totalPrice}</div>
                   </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className='lg:w-[50%] w-[98%] flex justify-center items-center p-2 border border-[#eaeaeb] '>
             <Link  className=" bg-[#0084d6] text-white text-center p-6 w-full " href={'/checkout'}>CHECKOUT</Link>
            </div>
          </>
          )}
      </div>
    </div>
  )
}

export default cart