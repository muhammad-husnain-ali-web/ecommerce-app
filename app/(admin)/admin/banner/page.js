'use client'
import Button from '@/components/Button';
import ImageUpload from '@/components/ImageUpload';
import React from 'react'
import { useState } from 'react';
import { useForm } from 'react-hook-form'
import { ToastContainer, toast } from 'react-toastify';

const banner = () => {

    const { register, resetField, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();

    const [preview, setpreview] = useState([])

    const [files, setFiles] = useState([]);

    const onSubmit = async (data) => {
        const { title } = data

        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            formData.append("images", files[i]); // "images" matches multer field
        }

        const resultImage = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/admin/upload1`, {
            method: "POST",
            body: formData,
        });

        const img = await resultImage.json();
        const images = img.images

        if (!img.success) {
            toast(img.message);
            return;
        }


        const banner = {
            title,
            url: images
        }


        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/admin/banners`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ banner })
        })
        let res = await r.json();
        if (res) {
            toast(res.message);
        }
    }
    return (<div className='w-screen h-screen flex justify-center '>
        <ToastContainer />
        <form onSubmit={handleSubmit(onSubmit)} className='w-[90%] md:w-[70%] lg:w-[50%]  my-14'>
            <div className='flex flex-col gap-4 w-full'>
                <div className='border border-[#8a8a8a] w-full p-4 rounded-md flex flex-col gap-2'>
                    <h2 className=''>Add New Banner</h2>
                    <div className="bg-[#8a8a8a] h-[1px]"></div>
                    <p className='text-[#8a8a8a]'>Title:</p>
                    <input type='text' {...register("title", { required: { value: true, message: "Title is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-[#88c6ec]' />
                    {errors.title && <div className='text-red-600'>{errors.title.message}</div>}


                    <ImageUpload preview={preview} files={files} setpreview={setpreview} setFiles={setFiles} />

                    <Button isSubmitting={isSubmitting} title={"Add Banner"} />

                </div>
            </div>
        </form>
    </div>

    )
}

export default banner