'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useContext } from 'react'
import AuthContext from '@/app/context/useContext'
import { useRouter } from 'nextjs-toploader/app';


const Navbar = () => {
    const router = useRouter()
    const { user, setUser } = useContext(AuthContext)
    const [dropDown, setDropDown] = useState(false)
    const [searchValue, setSearchValue] = useState("")
    const [mobileDropDown, setMobileDropDown] = useState(false)
    const cartCount = useSelector((state) => state.cart.totalItems)
    
    const handleLogout = async () => {
        setDropDown(false)
        await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/auth/logout`, { method: "POST" });
        setUser({ auth: false, user: null })
        router.push(`${process.env.NEXT_PUBLIC_HOST}/auth/login`);
    };
    const handleSearch = () => {
        router.push(`${process.env.NEXT_PUBLIC_HOST}/search?search=${searchValue}`);
    }
    return (
        <nav >
            <div className='flex justify-between items-center h-16 bg-[#131921] text-white px-3'>
                <Link href={'/'} className="nav-logo flex justify-center items-center">
                    <Image className='rounded-full mx-2'
                        src="/logo.jpg"
                        width={60}
                        height={60}
                        alt="logo"
                    />
                    <span className='font-bold text-xl'>Amazon in</span>
                </Link>
                    <div className='searchbar hidden md:flex flex-row w-[25%]'>
                        <input value={searchValue} onChange={(e)=>{setSearchValue(e.target.value)}} className='w-[98%] px-3 py-1 rounded-l-md focus:outline-none bg-white text-black' type="text" placeholder='Search Product' name="search" id="search" />
                    <button onClick={handleSearch}  className='bg-[#febd69] px-2 py-1 rounded-r-md cursor-pointer'>
                        <Image
                            src="/search.svg"
                            width={30}
                            height={30}
                            alt="logo"
                        />
                    </button>
                    </div>
                <div className="shopping flex flex-row justify-center items-center gap-2">
                    <span className='cursor-pointer md:inline hidden'>
                        <Link href={'/'}>Home</Link>
                    </span>
                    <span className='cursor-pointer md:inline hidden'>
                        <Link href={'/shop'}>Shop</Link>
                    </span>
                    {user && <div className="user relative " >
                        <span className='cursor-pointer'>
                            {user && user.auth ? (<button className='bg-blue-600 cursor-pointer px-3 py-1 rounded' onClick={() => { setDropDown(!dropDown) }} onMouseOver={() => { setDropDown(true) }} onMouseLeave={() => { setDropDown(false) }} >
                                <Image
                                    src="/user.svg"
                                    width={30}
                                    height={30}
                                    alt="logo"
                                />
                            </button>) : (
                                <Link href={`${process.env.NEXT_PUBLIC_HOST}/auth/login`} className="bg-blue-600 px-3 py-1 rounded">
                                    Login
                                </Link>)}
                        </span>
                        {dropDown && (
                            <div className='absolute z-30 top-10 right-3' onMouseOver={() => { setDropDown(true) }} onMouseLeave={() => { setDropDown(false) }}>

                                <div className=" mt-2 px-4 py-2 w-48 bg-white text-black rounded-lg shadow-lg">
                                    {user.user.role === "user" && (<><div className="px-4 py-2 border-b">
                                        <div className="logout flex items-center gap-1">
                                            <Image
                                                src="/user1.svg"
                                                width={30}
                                                height={30}
                                                alt="myorders"
                                            />
                                            <p className="font-medium">Hello, {user.user.name}</p>
                                        </div>
                                    </div>

                                        <div className="logout flex items-center gap-1">
                                            <Image
                                                src="/cartwhite.svg"
                                                width={30}
                                                height={30}
                                                alt="myorders"
                                            />
                                            <Link href={'/my-orders'} className="block px-4 py-2 hover:bg-gray-100">My Orders </Link>
                                        </div>

                                    </>)}

                                    {user.user.role === "admin" && (
                                        <>
                                            <div className="px-4 py-2 border-t text-sm text-gray-500">Admin Panel</div>
                                            <Link href="/admin/product" className="block px-4 py-2 hover:bg-gray-100">
                                                Add Product
                                            </Link>
                                            <Link href="/admin/banner" className="block px-4 py-2 hover:bg-gray-100">
                                                Add Banner
                                            </Link>
                                            <Link href="/admin/actions" className="block px-4 py-2 hover:bg-gray-100">
                                                Manage Products
                                            </Link>
                                            <Link href="/admin/banners" className="block px-4 py-2 hover:bg-gray-100">
                                                Manage Banners
                                            </Link>
                                            <Link href="/admin/orders" className="block px-4 py-2 hover:bg-gray-100">
                                                Manage Orders
                                            </Link>
                                        </>
                                    )}

                                    <div className="logout flex items-center gap-1">
                                        <Image
                                            src="/logout.svg"
                                            width={30}
                                            height={30}
                                            alt="logo"
                                        />
                                        <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100">Logout</button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>}
                    <Link href={'/cart'}>
                        <span className='relative cursor-pointer'>
                            <Image
                                src="/cart.svg"
                                width={30}
                                height={30}
                                alt="logo"
                            />
                            <span className="cartcount font-bold text-xl text-[#ec8605] absolute top-[-10] right-[30%] ">{cartCount}</span>
                        </span>
                    </Link>
                    <span>
                        <span className='md:hidden cursor-pointer' onClick={() => { setMobileDropDown(!mobileDropDown) }}>
                            {mobileDropDown ? (<Image
                                className='invert-100'
                                src="/cross.svg"
                                width={30}
                                height={30}
                                alt="hamburger"
                            />) : (<Image
                                src="/hamburger.svg"
                                width={30}
                                height={30}
                                alt="cross"
                            />)}
                        </span>
                    </span>
                </div>



            </div>

            {mobileDropDown && (
                <div className="absolute top-16 left-0 w-full h-fit bg-[#131921] flex flex-col gap-10 py-2 px-6 z-50 md:hidden text-white">
                    <div className='cursor-pointer'>
                        <Link className='font-bold text-xl' href={'/'}>Home</Link>
                    </div>
                    <div className='cursor-pointer'>
                        <Link className='font-bold text-xl' href={'/shop'}>Shop</Link>
                    </div>
                    <div className="input flex flex-row justify-center items-center">
                        <input
                            value={searchValue} onChange={(e)=>{setSearchValue(e.target.value)}}
                            className="w-[80%] h-9 px-3 py-1 rounded-l-md focus:outline-none bg-white text-black"
                            type="text"
                            placeholder="Search Product"
                            name="search"
                            id="search"
                        />
                        <button type='submit' onClick={handleSearch} className="bg-[#febd69] h-9 px-2 py-1 rounded-r-md cursor-pointer">
                            <Image src="/search.svg" width={30} height={30} alt="search" />
                        </button>
                    </div>
                </div>
            )}


        </nav>
    )
}

export default Navbar
