'use client'
import { useState, useEffect, useRef } from 'react'
import React from 'react'

const HeroSection = () => {
    const [index, setindex] = useState(0)
    const [images, setimages] = useState([])
    const [delay, setdelay] = useState(3000)
    const timeoutRef = useRef(null);

    const resetTimeout = () => {
        if (timeoutRef.current) {
            clearInterval(timeoutRef.current)
        }
    }

    const nextSlide = () => {

        setindex((previndex) => (previndex + 1) % images.length)
    }
    const handleManual = (newindex) => {
        resetTimeout();
        setindex(newindex)
    }
    useEffect(() => {
        if (images.length === 0) {
            return;
        }
        resetTimeout();
        timeoutRef.current = setTimeout(nextSlide, delay)
    }, [index, images])


    const getdata = async () => {
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/banners`)
        let res = await r.json()
        setimages(res)
    }

    useEffect(() => {
        getdata()
    }, [])

    return (<>
        <div className='relative mx-auto my-10 md:w-[70%] w-[95vw] h-[40vh] '>

            {images && images.map((img, i) => (
                <div
                    key={i}
                    className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out 
                            ${i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                    <img
                        src={img.image}
                        alt={`Banner ${i + 1}`}
                        className="object-cover rounded-md w-full h-full"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white">
                        <div className="text-center">
                            <h1 className="text-3xl md:text-5xl font-bold mb-4">{img.title}</h1>
                            <button className="bg-[#febd69] text-black px-6 py-2 font-semibold rounded-md">Shop Now</button>
                        </div>
                    </div>
                </div>
            ))}

        </div>
        <div className="flex justify-center items-center gap-2">
            {images && images.map((_, i) => (
                <button
                    key={i}
                    onClick={() => handleManual(i)}
                    className={`w-3 h-3 rounded-full cursor-pointer  ${i === index ? 'bg-yellow-400' : 'bg-gray-300'
                        }`}
                />
            ))}
        </div>
    </>
    )
}

export default HeroSection