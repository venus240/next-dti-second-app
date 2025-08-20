import React from 'react'
import Image from "next/image"


export default function Homepage() {
  return (
    <div>
      <h1 className='text-4xl font-bold text-amber-800 text-center' >
        SAU-Coffee Cafe
        </h1>
      <h3 className='text-2xl font-bold text-amber-800 text-center' >
        ยินดีต้อนรับสู่ร้านกาแฟ U
        </h3>
      <hr className='my-5 mx-10'/>
      <p className='px-8 text-center '>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque aut repudiandae in perspiciatis, quibusdam dolorum natus
      </p >
      <hr className='my-5 mx-10' />
             
      <Image src="/coffee1.jpg"
      alt="กาแฟนะจ๊ะ"
      width={400}
      height={200}
      className='flex mx-auto'
      >
        <Image src="/coffee2.jpg"
      alt="กาแฟนะจ๊ะ"
      width={400}
      height={200}
      className='flex mx-auto'
      ></Image>

      </Image>
    </div>
  )
}
