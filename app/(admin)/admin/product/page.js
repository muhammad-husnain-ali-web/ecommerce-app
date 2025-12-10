'use client'
import Button from '@/components/Button';
import ImageUpload from '@/components/ImageUpload';
import React from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ToastContainer, toast } from 'react-toastify';

const product = () => {
    const [preview, setpreview] = useState([])

    const [files, setFiles] = useState([]);

    const { register, resetField, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();

    const onSubmit = async (data) => {
        const { price, description, productName, stock } = data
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
            productName,
            description,
            preview: images,
            price: productPrice,
            stock: productStock,
        }
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/admin/products`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ product })
        })
        let res = await r.json();
        if (res) {
            toast(res.message);
        }
    }
    return (
        <div className='md:w-[70vw] w-[90vw] mx-auto py-20 flex flex-col justify-center items-center md:items-start gap-4 lg:mb-0 mb-20'>
            <ToastContainer />
            <h1 className='font-bold text-2xl text-black my-2'>ADD New Product</h1>
            <p className='text-[#8a8a8a]'>Add a new product to your store</p>
            <div className="bg-black w-full h-[1px]"></div>
            <form onSubmit={handleSubmit(onSubmit)} className='w-full grid grid-cols-1 lg:grid-cols-2 gap-4'>
                <div className='flex flex-col gap-4 w-full'>
                    <div className='border border-[#8a8a8a] w-full p-4 rounded-md flex flex-col gap-2'>
                        <h2 className=''>Name and Description</h2>
                        <div className="bg-[#8a8a8a] h-[1px]"></div>
                        <p className='text-[#8a8a8a]'>Product Name</p>
                        <input type='text' {...register("productName", { required: { value: true, message: "Name is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                        {errors.productName && <div className='text-red-600'>{errors.productName.message}</div>}

                        <p className='text-[#8a8a8a]'>Product Description</p>
                        <textarea rows="5" cols="50"  {...register("description")} className='px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]'>
                        </textarea>
                        {errors.description && <div className='text-red-600'>{errors.description.message}</div>}
                    </div>
                    <div className='border border-[#8a8a8a] w-full p-4 rounded-md flex flex-col gap-2'>
                        <h2 className=''>Price and Stock</h2>
                        <div className="bg-[#8a8a8a] h-[1px]"></div>
                        <p className='text-[#8a8a8a]'>Product Price</p>
                        <input type='text' {...register("price", { required: { value: true, message: "Price is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                        {errors.price && <div className='text-red-600'>{errors.price.message}</div>}

                        <p className='text-[#8a8a8a]'>Product Stock</p>
                        <input type='text' {...register("stock", { required: { value: true, message: "Stock is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                        {errors.stock && <div className='text-red-600'>{errors.stock.message}</div>}
                    </div>
                </div>

                <div className='flex flex-col gap-4 w-full'>
                    <div className='border border-[#8a8a8a] w-full p-4 rounded-md flex flex-col gap-2'>
                        <h2 className=''>Product Image</h2>
                        <div className="bg-[#8a8a8a] h-[1px]"></div>
                        <ImageUpload preview={preview} files={files} setpreview={setpreview} setFiles={setFiles} />

                    </div>
                    
                    <Button isSubmitting={isSubmitting} title={"Add Product"} />

                </div>


            </form>

        </div>
    )
}

export default product
