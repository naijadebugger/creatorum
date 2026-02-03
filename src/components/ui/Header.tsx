import React from 'react'

function Header({isScrolled} : {isScrolled: boolean}) {
  return (
    // <div className='flex justify-between p-4 bg-[#38E5A6]'>
    // <div className='flex justify-between p-4 bg-[#1A4C3A] border-b'>
    // <div className='flex justify-between p-4 bg-[#1A4C3A] border-b w-full'>

    // the has to detect the bg color and adapt to it
    // white text, if the bg is dark green
    // black text, if the bg is light green
    <div className='flex justify-between px-4 border-b-[#F9FBFA] w-full fixed top-5 z-10'>
        {/* <h1 className={`${tisCrolled ? text-white }text-3xl font-semibold`}>Creatorum</h1> */}
        <h1 className={`text-white }text-3xl font-semibold`}>Creatorum</h1>
        <button>
            <svg width="34" height="24" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.75 11.75H31.75M1.75 1.75H31.75M1.75 21.75H31.75" stroke="#F9FBFA" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg> 
        
        </button>
    </div>
  )
}

export default Header