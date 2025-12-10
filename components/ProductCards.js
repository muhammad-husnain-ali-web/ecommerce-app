import React from 'react'
import Link from 'next/link'

const ProductCards = ({products}) => {
  return (
    <div className=' md:w-[70vw] w-[95vw] grid sm:grid-cols-3 grid-cols-2 gap-4 my-10 mx-auto'>
           
           {products && products.map((product, i)=>{
            return (<div key={i} className="card bg-white drop-shadow-md rounded-md">
                <div className="images w-full h-36 lg:h-56  overflow-hidden">
                    <Link href={`product/${product.productName.toLowerCase()}`} className='w-full h-full '>
                        <img loading='lazy' className='w-full h-full rounded-md'
                            src={product.images[0]}
                            alt="logo"
                        />
                    </Link>
                </div>
                <div className="cardinfo flex justify-between">
                    <div className="info">
                        <Link href={`product/${product.productName.toLowerCase()}`} >
                            <h2 className='font-bold'>{product.productName}</h2>
                        </Link>
                        <div ><span>Price:</span> <span className="price font-bold ">{product.price}</span></div>
                    </div>
                    <div>
                        <Link href={'/cart'}>
                            <img className='rounded-full mx-2'
                                src="/cart1.svg"
                                width={30}
                                height={30}
                                alt="logo"
                            />
                        </Link>
                    </div>

                </div>
            </div>)
           })}

        </div>
  )
}

export default ProductCards

















// 'use client'
// import React from 'react'
// import { useEffect, useState } from 'react'
// import Link from 'next/link'



// const ProductCards = () => {

//     const [products, setproducts] = useState([]);
//     const getdata = async () => {
//         let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/products`)
//         let res = await r.json();
//         if (res) {
//             console.log(res)
//         }
//         setproducts(res)
//     }

//     useEffect(() => {
//         getdata()
//     }, [])


//     return (
//         <>

//             <div className="new md:w-[70vw] w-[90vw] mx-auto my-20 flex flex-col justify-center items-center md:items-start">
//                 <h1 className='font-bold text-4xl'>New Arrials</h1>
//                 <p className="newdisc text-center">Be the first to wear this season’s latest looks. Handpicked and freshly styled.</p>
//             </div>

//             <div className=' md:w-[70vw] w-[95vw] grid md:grid-cols-3 grid-cols-2 gap-4 my-10 mx-auto'>
//                 {products && products.map((product, i) => {
//                     return (<div key={product._id} className="card">
//                         <div className="images w-full py-2">
//                             {/* <Link href={'product/Essential-Polos'}>
//                         <img className='object-cover'
//                             src='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD…Kjdiu9NuxJr2uoijOplbY0+srFRk11dWRhRY4pOo11dRFZ//Z'

//                             alt="logo"
//                         />
//                     </Link> */}
//                             {product.images.map((url, i) => (
//                                 <img
//                                     key={i}
//                                     src={url}
//                                     alt={`Product image ${i}`}
//                                     className="w-40 h-40 object-cover rounded"
//                                 />
//                             ))}
//                         </div>
//                         {/* <div className="cardinfo flex justify-between">
//                     <div className="info">
//                         <Link href={'product/Essential-Polos'}>
//                             <h2 className='font-bold'>Essential Polos</h2>
//                         </Link>
//                         <div className="catagary text-gray-500">Men</div>
//                         <div className="price font-bold ">₹80.00 – ₹90.00</div>
//                     </div>
//                     <div>
//                         <Link href={'/cart'}>
//                             <Image className='rounded-full mx-2'
//                                 src="/cart1.svg"
//                                 width={30}
//                                 height={30}
//                                 alt="logo"
//                             />
//                         </Link>
//                     </div>

//                 </div> */}
//                     </div>)
//                 })}

//             </div>

//         </>
//     )
// }

// export default ProductCards




{/* 
        <div className="new md:w-[25vw] w-[90vw] mx-auto my-20 flex flex-col justify-center items-center ">
                <h1 className='font-bold text-4xl'>Bestsellers</h1>
                <p className="newdisc text-center">From cult-favorite jackets to must-have dresses – These are our customer faves.</p>
            </div>


        <div className=' md:w-[70vw] w-[95vw] grid md:grid-cols-3 grid-cols-2 gap-4 my-10 mx-auto'>
            <div className="card">
                <div className="images w-full py-2">
                    <Link href={'product/Essential-Polos'}>
                        <img className='object-cover'
                            src="https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/polo-tshirt.jpg"
                            alt="logo"
                        />
                    </Link>
                </div>
                <div className="cardinfo flex justify-between">
                    <div className="info">
                        <Link href={'product/Essential-Polos'}>
                            <h2 className='font-bold'>Essential Polos</h2>
                        </Link>
                        <div className="catagary text-gray-500">Men</div>
                        <div className="price font-bold ">₹80.00 – ₹90.00</div>
                    </div>
                    <div>
                        <Link href={'/cart'}>
                            <Image className='rounded-full mx-2'
                                src="/cart1.svg"
                                width={30}
                                height={30}
                                alt="logo"
                            />
                        </Link>
                    </div>

                </div>
            </div>
            <div className="card">
                <div className="images w-full py-2">
                    <Link href={'product/Essential-Polos'}>
                        <img className='object-cover'
                            src="https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/polo-tshirt.jpg"
                            alt="logo"
                        />
                    </Link>
                </div>
                <div className="cardinfo flex justify-between">
                    <div className="info">
                        <Link href={'product/Essential-Polos'}>
                            <h2 className='font-bold'>Essential Polos</h2>
                        </Link>
                        <div className="catagary text-gray-500">Men</div>
                        <div className="price font-bold ">₹80.00 – ₹90.00</div>
                    </div>
                    <div>
                        <Link href={'/cart'}>
                            <Image className='rounded-full mx-2'
                                src="/cart1.svg"
                                width={30}
                                height={30}
                                alt="logo"
                            />
                        </Link>
                    </div>

                </div>
            </div>
            
            <div className="card">
                <div className="images w-full py-2">
                    <Link href={'product/Essential-Polos'}>
                        <img className='object-cover'
                            src="https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/polo-tshirt.jpg"
                            alt="logo"
                        />
                    </Link>
                </div>
                <div className="cardinfo flex justify-between">
                    <div className="info">
                        <Link href={'product/Essential-Polos'}>
                            <h2 className='font-bold'>Essential Polos</h2>
                        </Link>
                        <div className="catagary text-gray-500">Men</div>
                        <div className="price font-bold ">₹80.00 – ₹90.00</div>
                    </div>
                    <div>
                        <Link href={'/cart'}>
                            <Image className='rounded-full mx-2'
                                src="/cart1.svg"
                                width={30}
                                height={30}
                                alt="logo"
                            />
                        </Link>
                    </div>

                </div>
            </div>
            <div className="card">
                <div className="images w-full py-2">
                    <Link href={'product/Essential-Polos'}>
                        <img className='object-cover'
                            src="https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/polo-tshirt.jpg"
                            alt="logo"
                        />
                    </Link>
                </div>
                <div className="cardinfo flex justify-between">
                    <div className="info">
                        <Link href={'product/Essential-Polos'}>
                            <h2 className='font-bold'>Essential Polos</h2>
                        </Link>
                        <div className="catagary text-gray-500">Men</div>
                        <div className="price font-bold ">₹80.00 – ₹90.00</div>
                    </div>
                    <div>
                        <Link href={'/cart'}>
                            <Image className='rounded-full mx-2'
                                src="/cart1.svg"
                                width={30}
                                height={30}
                                alt="logo"
                            />
                        </Link>
                    </div>

                </div>
            </div>


        </div> */}
