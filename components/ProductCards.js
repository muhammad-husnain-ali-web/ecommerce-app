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
