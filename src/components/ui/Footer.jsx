import React from 'react'
import StackedCarousel from './StackedCarousel'
import { Link } from 'react-router-dom'
import InstagramLogo from '../../assets/footer/Instagram-logo.png'
import XLogo from '../../assets/footer/x-logo.png'
import GmailLogo from '../../assets/footer/gmail-logo.png'

const socials = [
  {
    title: "instagram",
    src:  "", // company's x account
    logo: InstagramLogo
  },

  {
    title: "x",
    src:  "", // company's x account
    logo: XLogo
  },

   {
    title: "gmail",
    src:  "", // company's email address
    logo: GmailLogo
  },


]


function Footer() {
  return (
    <div className='grid place-items-center gap-y-5  bg-[#000000] w-full  [clip-path:ellipse(85%_100%_at_50%_100%)] py-15 px-'>
      <p className='text-[#FFFFFF]'>Connect with us</p>

      <div className='flex gap-x-3'>
        {socials?.map(s => 
          <div key={s.title}>
            {/* i may change this to a button with useNavigate() depending on our use case */}
            <Link to={s.src}>
              <img src={s.logo} alt="" />
            </Link>
          </div>
        )}
      </div>


      <p className='text-[#F9FBFA]'>Privacy Policy | Terms of service</p>

      <div className='flex items-center gap-x-1'>
        {/* from iconify */}
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 256 256"><path fill="#ffff" d="M128 56a72 72 0 1 0 72 72a72.08 72.08 0 0 0-72-72m0 104a31.8 31.8 0 0 0 25.61-12.8a8 8 0 1 1 12.79 9.61a48 48 0 1 1 0-57.63a8 8 0 1 1-12.79 9.61A32 32 0 1 0 128 160m0-136a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88" stroke='#ffff'/></svg>

        <p className='text-[#F9FBFA]'>Creatorum. All rights reserved.</p>
      </div>

    </div>
  )
}

export default Footer