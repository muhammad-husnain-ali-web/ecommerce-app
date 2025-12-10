'use client'
import React from 'react'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductCards from '@/components/ProductCards'

const search = () => {
    const [products, setProducts] = useState(null)

    const searchParam = useSearchParams()
    const [search, setsearch] = useState(searchParam.get("search"))


    const searchProducts = async () => {
        setProducts(null)
        console.log(search)
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/search?search=${search}`)
        let res = await r.json();
        console.log(res)
        setProducts(res.products)

    }

    useEffect(() => {
        console.log(search)
        searchProducts()
    }, [search])
    useEffect(() => {
        setsearch(searchParam.get("search"))
    }, [searchParam])
    return (<>
        {!products ? (
            <div className='w-full h-[100vh] flex justify-center items-center text-4xl'>
                <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-20 w-20 mb-4 animate-spin border-t-blue-500"></div>
            </div>
        ) : (
            <>
            <div>
                <h1 className="font-bold text-3xl text-center lg:my-16 my-3 mx-2">Search Results for: <span className='text-blue-400'>{search}</span></h1>

                <div className="h-[1px] bg-[#b0b0b0] w-full opacity-25"></div>
            </div>
            {products.length === 0 ? (
                <div className="new md:w-[70vw] w-[90vw] mx-auto my-10 flex flex-col justify-center">
                        <h1 className='font-bold text-4xl'>Nothing found</h1>
                        <div className="h-[1px] bg-[#b0b0b0] w-full my-8 opacity-100"></div>
                       <div className="result ">Sorry, but nothing matched your search terms. Please try again with some different keywords.</div>
                    </div>
            ) : (
                <ProductCards products={products} />
            )}

            </>
        )}

    </>
    )
}

export default search
