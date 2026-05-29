import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
      </div>
  <div className='my-10 flex flex-col md:flex-row gap-12'>
  <img className='w-full md:max-w-90' src={assets.about_image} alt="" />
  <div className='flex flex-col justify-center gap-6 md:w-2/4 text-md text-gray-600'>
    <p className='text-gray-700 mb-4'>
      Welcome to our platform, where your health and well-being are our top priorities. 
      We provide a seamless way to connect with trusted and experienced doctors, 
      making healthcare more accessible and convenient for everyone.
    </p>

    <p className='text-gray-700 mb-4'>
      Our mission is to simplify the appointment booking process by offering a 
      user-friendly interface that allows you to browse doctors, check availability, 
      and schedule appointments in just a few clicks.
    </p>
    <b className='text-gray-800'>Our Vision</b>

    <p className='text-gray-700'>
      We are committed to delivering reliable, efficient, and high-quality healthcare 
      services, ensuring that you receive the best possible care whenever you need it.
    </p>
  </div>
</div>
<div className='text-xl my-4'>
<p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
</div>
<div className='flex flex-col md:flex-row mb-20'>
  <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px]  hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
      <b>EFFICIENCY</b>
      <p>Streamlined Appointment scheduling That Fits in Ur Busy Lifestyle</p>
  </div>
  <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer' >
      <b> CONVINIENCE</b>
      <p> Access to Network of Trusted Healthcare Professionals in You Area</p>
  </div>
  <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px]  hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
      <b> PERSONALIZATION</b>
      <p>Tailored Recommendations And Remineers To help you Stay On Top Of Your Health</p>
  </div>
</div>
      
</div>
  )
}

export default About
