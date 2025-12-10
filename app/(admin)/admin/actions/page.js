'use client'
import React from 'react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useForm } from "react-hook-form";
import Pagination from '@/components/Pagination';
import { ToastContainer, toast } from 'react-toastify';
import ImageUpload from '@/components/ImageUpload';
import Button from '@/components/Button';

const action = () => {
    const [products, setproducts] = useState([])
    const [popup, setpopup] = useState(false)
    const [searchValue, setsearchValue] = useState("")
    const [Id, setId] = useState(null)

    const [preview, setpreview] = useState([])

    const [files, setFiles] = useState([]);

    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(null)

    const { register, reset, resetField, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();

    const onSubmit = async (data) => {

        if (files.length !== 4) {
            toast("Image should be 4")
            return
        }

        const { price, description, stock } = data

        const productPrice = parseInt(price)
        const productStock = parseInt(stock)


        if (isNaN(productPrice) || isNaN(productStock)) {
            toast("input is incorrect")
            return
        }
        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            formData.append("images", files[i]); // "images" matches multer field
        }

        const resultImage = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/admin/upload`, {
            method: "POST",
            body: formData,
        });

        const img = await resultImage.json();
        const images = img.images

        if (!img.success) {
            toast(img.message);
            return;
        }
        const product = {
            id: Id,
            description,
            preview: images,
            price: productPrice,
            stock: productStock,
        }

        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/admin/update`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ product })
        })
        let res = await r.json();
        await getdata();
        setpreview([])
        setFiles([])
        setId(null)
        setpopup(false)

    }

    const updateProduct = async (product) => {
        setId(product._id)
        let p = {
            productName: product.productName,
            description: product.description,
            price: product.price,
            stock: product.stock,
        }
        reset(p)

        setpopup(true)
    }
    
    const deleteProduct = async (id) => {
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/admin/delete`, { method: "POST", headers: { "Cotent-Type": "application/json" }, body: JSON.stringify({ id }) })
        let res = await r.json()
        getdata()
    }


    const search = async () => {
        const r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/products?page=${page}`)
        const res = await r.json()
        const ordersfilter = res.products.filter(i => {
            if (i.productName.includes(searchValue)) {
                return i
            }
        })
        setproducts(ordersfilter)
    }

    useEffect(() => {
        if (searchValue === "") {
            getdata()
        }
        else {
            search()
        }
    }, [searchValue])

    const getdata = async () => {
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/products?page=${page}`)
        let res = await r.json()
        if (res.success) {
            setproducts(res.products)
            setTotalPages(res.totalProducts)
        }
    }

    useEffect(() => {
        getdata()
    }, [page])


    return (
        <div className="md:w-[70vw] w-[90vw] mx-auto py-20 flex flex-col justify-center items-center md:items-start lg:mb-0 mb-20">
            <ToastContainer />
            <div className="flex justify-between items-center w-full mb-6">
                <h1 className="text-xl font-bold">Manage Products</h1>
                <Link href={'/admin/product'} className="px-4 py-2 bg-[#0084d6] text-white rounded-lg shadow hover:bg-[#06649e]">
                    + Add Product
                </Link>
            </div>

            <div className="search relative mx-auto w-full md:w-[50%] my-5">
                <input placeholder='Search Order' type='text' value={searchValue} onChange={(e) => { setsearchValue(e.target.value) }} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                <button className='absolute right-1 top-[25%] cursor-pointer' onClick={() => { setsearchValue("") }}>
                    <img src="/cross.svg" alt="nf" />
                </button>
            </div>

            <>
                <div className="overflow-x-auto w-full bg-white shadow rounded-lg">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-center border-b">
                                <th className="p-3">Image</th>
                                <th className="p-3">Name</th>
                                <th className="p-3">Price</th>
                                <th className="p-3">Stock</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products && products.map(product => (
                                <tr key={product._id} className="hover:bg-gray-50 text-center border-b">
                                    <td className="p-3 flex justify-center items-center">
                                        <img
                                            src={product.images[0]}
                                            alt="Product"
                                            className="w-14 h-14 rounded-md object-cover"
                                        />
                                    </td>
                                    <td className="p-3">{product.productName}</td>
                                    <td className="p-3">{product.price}</td>
                                    <td className="p-3">{product.stock}</td>
                                    <td className="p-3 space-x-2 space-y-2">
                                        <button className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer" onClick={() => { updateProduct(product) }}>
                                            Edit
                                        </button>
                                        <button className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 cursor-pointer" onClick={() => { deleteProduct(product._id) }}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Pagination page={page} totalPages={totalPages} setPage={setPage} />
            </>

            <div >


                {popup && <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-10 bg-blue-00/50 ">
                    <div className="bg-white p-8 rounded-2xl relative shadow-2xl max-h-[70vh] w-[360px]  sm:w-[500px] md:w-[600px] text-center overflow-y-auto">
                        <button className='cursor-pointer absolute top-3 right-3' onClick={() => { setpopup(!popup) }}>
                            <img src="/cross.svg" alt="cross" />
                        </button>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="w-full my-4">
                                <p className='text-[#8a8a8a] text-start'>Product Name <span className='text-gray-400 text-xs px-2'>(readOnly)</span></p>
                                <input type='text' {...register("productName", { required: { value: true, message: "Name is required" } })} readOnly className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-none' />
                                {errors.productName && <div className='text-red-600'>{errors.productName.message}</div>}
                            </div>
                            <div className="w-full my-4">
                                <p className='text-[#8a8a8a] text-start'>Product Description</p>
                                <textarea rows="5" {...register("description")} className='px-2 py-3 w-[32ch] sm:w-[50ch] md:w-[60ch] border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec] '>
                                </textarea>
                                {errors.description && <div className='text-red-600'>{errors.description.message}</div>}
                            </div>
                            <div className="w-full my-4">
                                <p className='text-[#8a8a8a] text-start'>Product Price</p>
                                <input type='text' {...register("price", { required: { value: true, message: "Price is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                                {errors.price && <div className='text-red-600'>{errors.price.message}</div>}
                            </div>
                            <div className="w-full my-4">
                                <p className='text-[#8a8a8a] text-start'>Product Stock</p>
                                <input type='text' {...register("stock", { required: { value: true, message: "Stock is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                                {errors.stock && <div className='text-red-600'>{errors.stock.message}</div>}
                            </div>

                            <div className='flex flex-col gap-4 w-full'>
                                <div className='border border-[#8a8a8a] w-full p-4 rounded-md flex flex-col gap-2'>
                                    <h2 className=''>Product Image</h2>
                                    <div className="bg-[#8a8a8a] h-[1px]"></div>

                                    <ImageUpload preview={preview} files={files} setpreview={setpreview} setFiles={setFiles} />

                                </div>

                            </div>


                            <div className="w-full my-4 flex justify-center items-center gap-2">
                                
                                <Button isSubmitting={isSubmitting} title={"Update"} />

                            </div>
                        </form>
                    </div>
                </div>}


            </div>

        </div>
    )
}

export default action
