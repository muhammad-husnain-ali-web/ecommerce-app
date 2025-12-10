import React from 'react'

const ImageUpload = ({preview, files, setpreview, setFiles}) => {

    const removeImage = (i) => {
        setpreview(preview.filter((item, idx) => {
            if (i !== idx) {
                return item
            }
        }))
        setFiles(files.filter((item, idx) => {
            if (i !== idx) {
                return item
            }
        }))
    }
    const handleChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            const img = URL.createObjectURL(file);
            setpreview((prev) => [...prev, img])
        }
        setFiles((prev) => [...prev, ...e.target.files])
    }


  return (
    <div>
       <div className="flex flex-wrap gap-2">
                            <label
                                htmlFor="fileUpload"
                                className="w-[31%] h-[100px] sm:h-[200px] border-2 border-dashed bg-[#f0faff] border-[#78cafd] rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#e0f4ff] transition"
                            >
                                + Add Image
                            </label>
                            <input
                                type="file"
                                multiple
                                accept="image/*"
                                onChange={handleChange}
                                className="hidden"
                                id="fileUpload"
                            />
                            {preview && preview.map((src, i) => {
                                return (<div
                                    key={i}
                                    className="w-[31%] relative h-[100px] sm:h-[200px] border rounded-lg overflow-hidden shadow-md"
                                >
                                    <img
                                        src={src}
                                        alt={`Preview `}
                                        className="w-full h-full object-center"
                                    />
                                    <button type="button" className='cursor-pointer absolute top-1 right-0.5 z-20' onClick={() => { removeImage(i) }} >
                                        <img src="/cross.svg" alt="cross" />
                                    </button>
                                </div>)
                            })}


                        </div>
    </div>
  )
}

export default ImageUpload
