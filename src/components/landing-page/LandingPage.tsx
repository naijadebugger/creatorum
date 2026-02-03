import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll } from "motion/react"
import Overview from '../../assets/landing-page/overview.png'
import YourContentPerformance from '../../assets/landing-page/your-content-performance.png'
import WeeklyMagazineSignup from '../../assets/landing-page/weekly-magazine-signup.png'

import UnifiedAnalytics from '../../assets/landing-page/unified-analytics.png'
import BuiltIinMonetization from '../../assets/landing-page/built-in-monetization.png'
import PerformanceBasedCollaboration from '../../assets/landing-page/performance-based-collaboration.png'
import ClarityOverGuesswork from '../../assets/landing-page/clarity-over-guesswork.png'
import SustainableGrowth from '../../assets/landing-page/sustainable-growth.png'
import FairMonetization from '../../assets/landing-page/fair-monetization.png'
import Faqs from './Faqs.js'
import StackedCarousel from '../ui/StackedCarousel.js'
import Header from '../ui/Header.js'
import Footer from '../ui/Footer.js'
// import ScrollLinked from '../ui/ScrollLinked.js'
import AnimatedFeatureCard from '../features/AnimatedFeatureCard.js'



function LandingPage() {


    const [isScrolled, setIsScrolled] = useState(false);
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll()
    
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsScrolled(!entry?.isIntersecting)
            }, {threshold: 0.1}
        )

        if(sectionRef.current){
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect();
    }, [])

    const handleJoinWaitlist = (e: React.MouseEvent<HTMLButtonElement>): void => {
        console.log("user wants to join waitlist")
    }

    const handleViewMore = (): void => {
        console.log("user wants to view more")
    }

    const handleJoinTheWaitlist = (): void => {
        console.log("user wants to join the waitlist")
    }

    const fannedStackImages = [
        {title: 'yourContentPerformance', src: YourContentPerformance},  {title: 'overview', src: Overview},  {title: 'weeklyMagazineSignup', src: WeeklyMagazineSignup}
    ]
    const primaryGradientSectionStyle = 'px-4 py-25 space-y-10 bg-linear-to-b  from-[#1A4C3A] from-5% to-[#38E5A6] grid place-items-center gap-y-5 min-h-screen'

    // from a darker shade of green to a lighter
    // const primaryGradientSectionStyle = 'p-4 bg-linear-to-b from-[#1A4C3A] to-[#38E5A6] grid place-items-center gap-y-5 h-screen'
    // const primaryGradientSectionStyle = 'p-4 bg-linear-to-b from-[#1A4C3A] to-[#38E5A6] grid place-items-center gap-y-5'

    // the css fanned stack implementation

    const fadeUp = {
    hidden: {
        opacity: 0,
        y: 40,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
        duration: 0.6,
        ease: "easeOut",
        },
    },
    }


  return (
    // <div>LandingPage</div>
    // #38E5A6

    // <div className='p-4 bg-[#38E5A6] flex justify-center flex-col items-center gap-y-5'>
    // <div className='p-4 bg-linear-to-tr from-[#38E5A6] to-[#1A4C3A] -[#38E5A6] grid place-items-center gap-y-7'>
    // <div className='p-4 bg-linear-to-b from-[#1A4C3A] to-[#38E5A6] grid place-items-center gap-y-7'>
    // <div className='p-4 grid place-items-center gap-y-7'>
    // <div className=' grid place-items-center'>
    <div className=' '>
    
    {/* <div className='p-4 grid place-items-center gap-y-7'> */}
        {/* <Header  /> */}
        {/* i'll probably move this <section> to be a component */}

        {/* <ScrollLinked /> */}
       <section className={`${primaryGradientSectionStyle} ' ` }>
            <Header isScrolled={isScrolled} />

            <div className='relative'>
                <h1 className='text-3xl text-[#F9FBFA] font-semibold text-center'>Creatorum turns creators into distribution channels — and audiences into income.</h1>
                {/* <div className='absolute top-0 right-0 w-[200px] p-8 bur'>Circle</div> */}
                <div className='rounded-full  absolute top-0 right-0 w-16 h-16 bg-white/80 z-50 blur-2xl' />
            </div>

            <div className='relative grid place-items-center'>
                <p className='text-2xl text-[#F9FBFA] font-normal text-center'>Creatorum is a creator-centric platform that helps you monetize your content, resell products, access brand deals, and understand your performance — all from one platform.</p>
                <div className='rounded-full  absolute top-0 left-0 w-16 h-16 bg-white/80 z-50 blur-2xl' />
            </div>

        <div className='flex relative h-[500px]'>
            {/* {fannedStackImages?.map(image => 
                <figure key={image.title} className='absolute'>
                    <img src={image.src} alt="" className=''/>
                </figure>

            )} */}
            <figure className='absolute bottom-10 right-5  rounded-lg overflow-hidden w-45 h-90 z-20'>
                <img src={Overview} alt={'Overview'} className='w-full'/>
            </figure>
            <figure className='absolute bottom-0 left-5  rounded-lg overflow-hidden w-45 h-100 z-10'>
                <img src={WeeklyMagazineSignup} alt={'WeeklyMagazineSignup'} className='w-full'/>
            </figure>
            <figure className='absolute bottom-0 left-1/2 transform -translate-x-1/2  rounded-lg overflow-hidden w-45 h-fit  z-30'>
                <img src={YourContentPerformance} alt={'YourContentPerformance'} className='w-full'/>
            </figure>
        </div>

        {/* <div className='relative w-full h-[500px]'> 
            {fannedStackImages?.map((image, index) => (
                <figure 
                    key={image.title} 
                    className='absolute transition-transform duration-300'
                    style={{ 
                        zIndex: index, 
                        transform: `rotate(${index * 5}deg) translateX(${index * 10}px)` 
                    }}
                >
                    <img src={image.src} alt={image.title} className='w-64 shadow-xl'/>
                </figure>
            ))}
        </div> */}




            {/* i may use a Link instead of  a button for this */}
            {/* <button onClick={(e) => handleJoinWaitlist()} className='bg-black text-white'> */}
            {/* <button 
                onClick={(e) => handleJoinWaitlist()} 
                className='bg-black text-[#F9FBFA] py-2 px-6 rounded-3xl font-semibold'
            >
                Join the Waitlist!
            </button> */}

              <button 
                onClick={handleJoinWaitlist} 
                className='bg-[#1A1A1A] text-[#F9FBFA] py-4 px-10 rounded-full font-bold shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:scale-105 transition-transform'
            >
                Join the Waitlist!
            </button>

            <p className='text-lg text-[#F9FBFA] font-medium'>Early access opening soon.</p>

            <div className='flex gap-2 w-fit'>
                <p className='text-[#2C2C2C]'>Swipe to view more</p>
                <button onClick={handleViewMore}>
                    {/* <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="#2C2C2C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg> */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="animate-bounce">
                    <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>

                </button>
            </div>
       </section>
   
   {/* <div className='bg-linear-to-b from-[#38E5A6] to-[#38E5A6] w-full h-4' /> */}

       <section className={primaryGradientSectionStyle}>
            <div className='relative'>

                <p className='text-xl text-[#F9FBFA] font-bold'>Everything you need in one place</p>
                <div className='rounded-full  absolute top-0 right-0 w-16 h-16 bg-white/80 z-50 blur-2xl' />

            </div>

            <div className='space-y-8 relative bg-red'>
                {/* <motion.div 
                    className='flex items-center bg-[#1A4C3A] text-[#FFFFFF] rounded-3xl p-4 '
                    // initial={{ opacity: 0 }}
                    // whileInView={{ opacity: 3 }}
                    // initial="hidden"
                    // whileInView="visible"
                    // viewport={{ once: true }}


                    // id="scroll-indicator"
                    // style={{
                    //     scaleX: scrollYProgress,
                    //     position: "fixed",
                    //     top: 0,
                    //     bottom:0,
                    //     // left: 0,
                    //     // right: 0,
                    //     height: 10,
                    //     originY: 0,
                    //     backgroundColor: "#ff0088",
                    // }}
                                        
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    // viewport={{ once: true }} // When this element enters the viewport the first time, play the animation, then never reset it again, even if it leaves and re-enters
                    viewport={{ once: false }} 
                >
                    <div className='space-y-2'>
                        <p className='text-lg font-semibold'></p>
                        <p className='font-normal'></p>
                    </div>
                    <img src={} alt="" />

                    <div className='rounded-full  absolute top-0 left-0 w-16 h-16 bg-white/80 z-50 blur-2xl' />

                </motion.div> */}

                <AnimatedFeatureCard 
                    title={'Unified Analytics'}
                    description={'Track performance across platforms in one place, See what’s working, what’s not, and why?'}
                    imageSrc={UnifiedAnalytics}
                    imageAlt={''}
                />
                

                <AnimatedFeatureCard 
                    title={'Built in Monetization'}
                    description={'Run storefronts, resell products, and manage brand deals without juggling tools.'}
                    imageSrc={BuiltIinMonetization}
                    imageAlt={''}
                />

                <AnimatedFeatureCard 
                    title={'Performance-Based Collaboration'}
                    description={'Creators, brands and sellers work together using real data, not surface metrics.'}
                    imageSrc={PerformanceBasedCollaboration}
                    imageAlt={''}
                />

            </div>
        </section>

        <section className='px-4 py-12  bg-linear-to-b to-white from-[#38E5A6] grid place-items-center gap-y-5 min-h-screen overflow-hidden [clip-path:ellipse(150%_100%_at_50%_0%)]'>
            <p className='font-bold text-[#2C2C2C] text-xl px-2'>Designed to work in your favor</p>

            {/* <div className='bg-[#F9FBFAE5] grid place-items-center rounded-3xl p-4'> */}
            {/* <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8 border-gray-600 border'> */}
            <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8 border border-gray-100 shadow-sm'>
                <img src={ClarityOverGuesswork} alt="" />
                <div className='grid place-items-center'>
                    <p className='text-lg font-semibold'>Clarity over guesswork</p>
                    <p className='font-normal'>
                        Make decisions using real insights instead of assumptions and vanity metrics.
                    </p>
                </div>
            </div>

            {/* <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8 border-gray-600 border'> */}
            <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8 border border-gray-100 shadow-sm'>
                <img src={SustainableGrowth} alt="" />
                <div className='grid place-items-center'>
                    <p className='text-lg font-semibold'>Sustainable Growth</p>
                    <p className='font-normal'>
                        Build long-term value without chasing algorithms or burning out.
                    </p>
                </div>
            </div>
            
            {/* <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8 border-gray-600 border'> */}
             <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8 border border-gray-100 shadow-sm'> 
                <img src={FairMonetization} alt="" />
                <div className='grid place-items-center'>
                    <p className='text-lg font-semibold'>Fair Monetization</p>
                    <p className='font-normal'>
                        Earn, collaborate, and sell in ways that reward performance and transparency.
                    </p>
                </div>
            </div>
        </section>

        <section className='px-4 py-12 bg-linear-to-b to-white from-[#38E5A6] grid place-items-center gap-y-5 min-h-screen'>
            <p className='text-[#2C2C2C] font-bold text-lg'>Built with Creators</p>

            <p className='text-[#000000] font-normal'>Creatorum is being developed closely with creators to ensure the tools solve real problems, not imagined ones. Early users help shape the platform from day one.</p>

            <StackedCarousel  />

        </section>

        <section className='px-4 py-12 grid place-items-center gap-y-5 p-4'>
            <div className='grid place-items-center gap-y-10'>
                <Faqs />
                <p>So what are you waiting for?</p>

                {/* add the button shadow */}
                <button 
                    onClick={handleJoinTheWaitlist}
                    className='bg-[#2C2C2C] px-15 py-2 text-[#F9FBFA] rounded-3xl'
                >Join the Waitlist!</button>
            </div>

        </section>

        <div className=''>
            <Footer />
        </div>

        
        
    </div>


  )
}

export default LandingPage
