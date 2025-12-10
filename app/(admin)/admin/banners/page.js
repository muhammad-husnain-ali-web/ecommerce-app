"use client"
import React from 'react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from 'react-toastify';
import ImageUpload from '@/components/ImageUpload';
import Button from '@/components/Button';

const bannersAction = () => {
    const [banners, setbanners] = useState([])
    const [popup, setpopup] = useState(false)
    const [Id, setId] = useState(null)
    const [preview, setpreview] = useState([])
    const [files, setFiles] = useState([]);


    const { register, reset, resetField, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();

    const onSubmit = async (data) => {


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



        const { title } = data
        const banner = {
            id: Id,
            title,
            url: images
        }

        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/admin/banner/update`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ banner })
        })
        let res = await r.json();
        console.log(res)
        getdata();
        setId(null)
        setpopup(false)
    }


    const updateBanner = async (banner) => {
        setId(banner._id)
        let b = {
            title: banner.title,
            url: banner.image,
        }
        reset(b)

        setpopup(true)
    }


    const deleteBanner = async (id) => {
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/admin/banner/delete`, { method: "DELETE", headers: { "Cotent-Type": "application/json" }, body: JSON.stringify({ id }) })
        let res = await r.json()
        console.log(res)
        getdata()
    }

    const getdata = async () => {
        let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/banners`)
        let res = await r.json()
        setbanners(res)
    }
    useEffect(() => {
        getdata()
    }, [])


    return (
        <div className="md:w-[70vw] w-[90vw] mx-auto py-20 flex flex-col justify-center items-center md:items-start lg:mb-0 mb-20">
            <ToastContainer />
            <div className="flex justify-between items-center w-full mb-6">
                <h1 className="text-xl font-bold">Manage Banners</h1>
                <Link href={'/admin/banner'} className="px-4 py-2 bg-[#0084d6] text-white rounded-lg shadow hover:bg-[#06649e]">
                    + Add Banner
                </Link>
            </div>

            <div className="overflow-x-auto w-full bg-white shadow rounded-lg">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-center border-b">
                            <th className="p-3">Image</th>
                            <th className="p-3">Title</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {banners && banners.map(banner => (
                            <tr key={banner._id} className="hover:bg-gray-50 text-center border-b">
                                <td className="p-3 flex justify-center items-center">
                                    <img
                                        loading='lazy'
                                        src={banner.image}
                                        alt="Product"
                                        className="w-14 h-14 rounded-md object-cover"
                                    />
                                </td>
                                <td className="p-3">{banner.title}</td>
                                <td className="p-3 space-x-2 space-y-2">
                                    <button className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer" onClick={() => { updateBanner(banner) }} >
                                        Edit
                                    </button>
                                    <button className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 cursor-pointer" onClick={() => { deleteBanner(banner._id) }} >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div >


                {popup && <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-10 bg-blue-00/50 ">
                    <div className="bg-white p-8 rounded-2xl relative shadow-2xl max-h-[70vh] w-[360px]  sm:w-[500px] md:w-[600px] text-center overflow-y-auto">
                        <button className='cursor-pointer absolute top-3 right-3' onClick={() => { setpopup(!popup) }}>
                            <img src="/cross.svg" alt="cross" />
                        </button>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="w-full my-4">
                                <p className='text-[#8a8a8a] text-start'>Title</p>
                                <input type='text' {...register("title", { required: { value: true, message: "Title is required" } })} className='w-full px-2 py-3 border border-[#e7e7e7] rounded-lg focus:outline-none' />
                                {errors.title && <div className='text-red-600'>{errors.title.message}</div>}
                            </div>

                            <ImageUpload preview={preview} files={files} setpreview={setpreview} setFiles={setFiles} />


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

export default bannersAction

