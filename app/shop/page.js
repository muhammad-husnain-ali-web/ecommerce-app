'use client'
import React from 'react'
import { useEffect, useState } from 'react'
import ProductCards from '@/components/ProductCards'
import Pagination from '@/components/Pagination'

const shop = () => {
    const [products, setProducts] = useState([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(null)
    const [totalProducts, setTotalProducts] = useState(null)

    const getdata = async () => {
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/products?page=${page}`)
        let res = await r.json()
        if (res.success) {
            setProducts(res.products)
            setTotalPages(res.totalProducts)
            setTotalProducts(res.totalDocuments)
        }
    }

    useEffect(() => {
        getdata()
    }, [page])


    return (<>


        {products.length === 0 ? (
            <div className='w-full h-[100vh] flex justify-center items-center text-4xl'>
                    <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-20 w-20 mb-4 animate-spin border-t-blue-500"></div>
                </div>
        ):(
                <>
                    <div className="new md:w-[70vw] w-[90vw] mx-auto my-10 flex flex-col justify-center">
                        <h1 className='font-bold text-4xl'>Shop</h1>
                        <div className="h-[1px] bg-[#b0b0b0] w-full my-8 opacity-100"></div>
                        {totalPages && <div className="result ">Showing {page}–{totalPages} of {totalProducts} results</div>}
                    </div>
                    {products && <ProductCards products={products} />}
                    <Pagination page={page} totalPages={totalPages} setPage={setPage}/>

                </>
            )
        }

    </>
    )
}

export default shop




//  <div className="new md:w-[70vw] w-[90vw] mx-auto my-10 flex flex-col justify-center">
//             <h1 className='font-bold text-4xl'>Shop</h1>
//             <div className="h-[1px] bg-[#b0b0b0] w-full my-8 opacity-100"></div>
//             {totalPages &&  <div className="result ">Showing {page}–{totalPages} of {totalProducts} results</div>}
//         </div>
//         {products && <ProductCards products={products}/>}



// <div className="new md:w-[70vw] w-[90vw] mx-auto my-10 flex gap-3">
//     <button disabled={page===1} onClick={()=>setPage((prev)=>prev-1)} className='w-8 h-8 border border-gray-600 cursor-pointer disabled:opacity-50'>&lt;</button>
//     {totalPages && [...Array(totalPages)].map((_, i)=>{
//         return(<button key={i} onClick={()=>{setPage(i+1)}} className={`w-8 h-8 border border-gray-600 cursor-pointer ${page===(i+1) ? "bg-blue-500 text-white": "bg-gray-200"}`}>
//             {i+1}
//         </button>)
//     })}
//     <button disabled={page===totalPages} onClick={()=>setPage((prev)=>prev+1)} className='w-8 h-8 border border-gray-600 cursor-pointer disabled:opacity-50'>&gt;</button>
// </div>