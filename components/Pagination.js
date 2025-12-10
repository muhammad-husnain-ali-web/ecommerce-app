import React from 'react'

const Pagination = ({page, totalPages, setPage}) => {
    return (
        <div className="new md:w-[70vw] w-[90vw] mx-auto my-10 flex gap-3">
            <button disabled={page === 1} onClick={() => setPage((prev) => prev - 1)} className='w-8 h-8 border border-gray-600 cursor-pointer disabled:opacity-50'>&lt;</button>
            {totalPages && [...Array(totalPages)].map((_, i) => {
                return (<button key={i} onClick={() => { setPage(i + 1) }} className={`w-8 h-8 border border-gray-600 cursor-pointer ${page === (i + 1) ? "bg-blue-500 text-white" : "bg-gray-200"}`}>
                    {i + 1}
                </button>)
            })}
            <button disabled={page === totalPages} onClick={() => setPage((prev) => prev + 1)} className='w-8 h-8 border border-gray-600 cursor-pointer disabled:opacity-50'>&gt;</button>
        </div>
    )
}

export default Pagination
