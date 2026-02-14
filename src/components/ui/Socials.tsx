import React from 'react'
import StackedCarousel from './StackedCarousel.js'
import { Link } from 'react-router-dom'
import InstagramLogo from '../../assets/socials/Instagram-logo.png'
import XLogo from '../../assets/socials/x-logo.png'
import GmailLogo from '../../assets/socials/gmail-logo.png'
import { div } from 'motion/react-client'

interface SocialsProps {
    // Socials
    // textStyling
    connectWithUsTextStyling: string
}

export default function Socials({connectWithUsTextStyling: connectWithUsTextStyling}: SocialsProps){
    const socials = [
  {
    title: "instagram",
    src:  "https://www.instagram.com/creatorum_hub",
    logo: InstagramLogo
  },

  {
    title: "x",
    src:  "https://x.com/Creatorum_hub",
    logo: XLogo
  },

   {
    title: "gmail",
    src: "mailto:creatorum.team@gmail.com",
    logo: GmailLogo
  },

]

    return (
        <div className='flex flex-col items-center gap-x-3 justify-center'>
            {/* <p className='text-[#FFFFFF]'>Connect with us</p> */}
            <p className={`${connectWithUsTextStyling} py-4 text-xl`}>Connect with us</p>
            {/* connectWithUsTextStyling */}
            <div className='flex gap-x-3'>
            {socials?.map(s => 
                <div key={s.title}>
                <a href={s.src} target={s.title !== "gmail" ? "_blank" : "_self"} rel="noreferrer">
                    <img src={s.logo} alt={s.title} />
                </a>
                </div>
            )}
            </div>
        </div>
        
    )
}