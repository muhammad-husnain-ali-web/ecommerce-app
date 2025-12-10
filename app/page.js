'use client'
import HeroSection from "@/components/HeroSection";
import ProductCards from "@/components/ProductCards";
import { useEffect, useState } from 'react'

import React from 'react'

const Home = () => {
   const [products, setproducts] = useState([])
  
      const getdata = async () =>{
          let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/new`)
          let res = await r.json()
          setproducts(res);
      }
  
      useEffect(() => {
        getdata()
      }, [])
      
  
  return (
    <div>
      <HeroSection/>
      <div className="new md:w-[70vw] w-[90vw] mx-auto my-20 flex flex-col justify-center items-center md:items-start">
            <h1 className='font-bold text-4xl'>New Arrials</h1>
            <p className="newdisc text-center">Be the first to wear this season’s latest looks. Handpicked and freshly styled.</p>
        </div>
      <ProductCards products={products}/>
    </div>
  );
}

export default Home
