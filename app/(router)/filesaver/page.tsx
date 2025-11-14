'use client'
import { log } from 'console'
import { UploadIcon } from 'lucide-react'
import { forbidden } from 'next/navigation'
import React, { useState,useRef } from 'react'
function page() {
    const [uploading,setuploading]=useState(false)
    const inputref=useRef<HTMLInputElement | null>(null)
    const Icon=UploadIcon
    const fileupload=()=>{
        inputref.current?.click()    
    }
    const handlechange=(e: React.ChangeEvent<HTMLInputElement>)=>{
        if (!e.target.files?.length) return
        const file = e.target.files[0]
        const formdata=new FormData()
        formdata.append('file',file) 
        setuploading(true)

}
   
  return (
    <div className='w-full  flex items-center justify-center-safe'>
        <input 
        /// <reference path="" />
        ref={inputref}
        
        type='file'
        name='file'
        className='hidden'
        onChange={handlechange}
        accept='image'
       />
    <button disabled={uploading} onClick={fileupload} className='flex flex-col justify-center items-center bg-gray-200 w-150 p-14 '>
    <Icon className='w-5 h-5 text-gray-500 transition-colors' />
    <h2 className='text-[17px] text-black font-medium'>Upload a file</h2>
    <h2 className='text-[15px] text-gray-500 font-semibold'>Drag and Drop or click to upload </h2>
    </button>

    </div>
  )
}

export default page
