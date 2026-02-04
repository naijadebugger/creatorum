import React from 'react'
import { motion, useScroll } from "motion/react"

interface FeatureProps {
  title: string,
  description: string,
  imageSrc: string,
  imageAlt: string
}

// export default function AnimatedFeatureCard({ children } : { children: React.ReactNode}) {
export default function AnimatedFeatureCard({ title, description, imageSrc, imageAlt }: FeatureProps) {
  return (
    // <div>AnimatedFeatureCard</div>

    <div>
        <motion.div 
            className={`flex ${title === "Built in Monetization" && 'flex-row-reverse'} bg-[#1A4C3A] text-[#FFFFFF] rounded-3xl p-4`}
            // initial={{ opacity: 0, y: 100 }}
            // whileInView={{ opacity: 1, y: 50 }}
            // transition={{ duration: 0.9, ease: "easeOut" }}
            // viewport={{ once: true }} // When this element enters the viewport the first time, play the animation, then never reset it again, even if it leaves and re-enters
            // viewport={{ once: false }}

            // initial={{ opacity: 0, y: 120 }}
            //   whileInView={{ opacity: 1, y: 0 }}
            // transition={{
            //     duration: 1,
            //     ease: [0.16, 1, 0.3, 1] // smooth, premium ease
            // }}
            // viewport={{ once: true, amount: 0.2 }}

            //   initial={{ opacity: 0, y: 160, scale: 0.96 }}
            // whileInView={{ opacity: 1, y: 0, scale: 1 }}

            // initial={{ opacity: 0, y: "30vh" }}
            // whileInView={{ opacity: 1, y: 0 }}



            initial={{
        opacity: 0,
        // y: "35vh",
        // y: "3vh",
        y: "20vh",
        scale: 0.9,
        filter: "blur(10px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
          // y: "3vh",
        scale: 1,
        filter: "blur(0px)",
      }}
    transition={{
  duration: 1.2,
//   delay,
//   ease: [0.16, 1, 0.3, 1],
}}
      viewport={{ once: false, amount: 0.15 }}
        >

            {/* {children} */}

            <div className='space-y-2'>
                <p className='text-lg font-semibold'>{title}</p>
                <p className='font-normal'>{description}</p>
            </div>
            <img src={imageSrc} alt="" />
            
        </motion.div>    
    </div>
  )
}
