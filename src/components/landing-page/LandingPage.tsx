import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll } from "motion/react"
import Overview from '../../assets/landing-page/overview.png'
import YourContentPerformance from '../../assets/landing-page/your-content-performance.png'
import WeeklyMagazineSignup from '../../assets/landing-page/weekly-magazine-signup.png'

import UnifiedAnalytics from '../../assets/landing-page/unified-analytics.png'
import BuiltIinMonetization from '../../assets/landing-page/built-in-monetization.png'
import PerformanceBasedCollaboration from '../../assets/landing-page/performance-based-collaboration.png'

// import ClarityOverGuesswork from '../../assets/landing-page/clarity-over-guesswork.png'
import RealMonetization from '../../assets/landing-page/real-monetization.png'
import SustainableGrowth from '../../assets/landing-page/sustainable-growth.png'

// import FairMonetization from '../../assets/landing-page/fair-monetization.png'
import ClarityOverGuesswork from '../../assets/landing-page/clarity-over-guesswork.png'

import Faqs from './Faqs.js'
import StackedCarousel from '../ui/StackedCarousel.js'
import LandingPageHeader from '../ui/LandingPageHeader.js'
import Footer from '../ui/Footer.js'
// import ScrollLinked from '../ui/ScrollLinked.js'
import AnimatedFeatureCard from '../AnimatedFeatureCard.js'
import WaitList from '../ui/WaitList.js'
import ValueComparisonStack from '../ui/ValueComparisonStack.js'
import CreatorCatalog from '../ui/CreatorCatalog.js'

// Use the snap-always utility together with the snap-mandatory utility to force a snap container to always stop on an element before the user can continue scrolling to the next item:


// import React, { useRef } from 'react';

// function App() {
//   // 1. Create a ref for the bottom element
//   const faqsRef = useRef(null);

//   // 2. Function to scroll to the top
//   const scrollToHome = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // 3. Function to scroll to the bottom (FAQ)
//   const scrollToFaqs= () => {
//     faqsRef.current?.scrollIntoView({ behavior: 'smooth' });
//   };

//   return (
//     <div>
//       <nav style={{ position: 'fixed', top: 0 }}>
//         <button onClick={scrollToHome}>Home</button>
//         <button onClick={scrollToFaqs>FAQ</button>
//       </nav>

//       <div style={{ height: '150vh', marginTop: '50px' }}>
//         <h1>Main Content</h1>
//         <p>Scroll down...</p>
//       </div>

//       {/* 4. Assign the ref to the FAQ section */}
//       <div ref={faqsRef} style={{ height: '50vh', background: '#f0f0f0' }}>
//         <h2>FAQ Section (Bottom)</h2>
//       </div>
//     </div>
//   );
// }

// export default App;


function LandingPage() {


    const [isScrolled, setIsScrolled] = useState(false);
    const [isJoinWaitListActive, setIsJoinWaitListActive] = useState(false)
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll()

    // const faqsRef = useRef(null);
    const homeRef = useRef<HTMLDivElement>(null)
    const aboutUsRef = useRef<HTMLDivElement>(null)
    const benefitsRef = useRef<HTMLDivElement>(null)
    const featuresRef = useRef<HTMLDivElement>(null)
    const faqsRef = useRef<HTMLDivElement>(null);

    
    // const primaryGradientSectionStyle = ' px-4 py-20 bg-linear-to-b  from-[#1A4C3A] from-5% to-[#38E5A6] grid place-items-center gap-y-5 min-h-screen  snap-always'
    // cons= 'px-  px-4 py-20 bg-linear-to-b  from-[#1A4C3A] from-5% to-[#38E5A6] grid place-items-center gap-y-5 min-h-screen  snap-always4 py-20 bg-linear-to-b from-[#1A4C3A] from-0% via-[#1E5F43] via-0% via-[#247A4D] via-40% via-[#2B9659] via-60% via-[#31B166] via-80% to-[#38E5A6] to-100% grid place-items-center gap-y-5 min-h-screen  snap-always'

    // const myRef = useRef<HTMLDivElement>(null);
    const scrollToHome = () => homeRef.current?.scrollIntoView({ behavior: 'smooth' });
    const scrollToAboutUs = () => aboutUsRef.current?.scrollIntoView({ behavior: "smooth"});
    const scrollToBenefits = () => benefitsRef.current?.scrollIntoView({ behavior: "smooth"});
    const scrollToFeatures = () => featuresRef.current?.scrollIntoView({ behavior: "smooth"});
    const scrollToFaqs= () => faqsRef.current?.scrollIntoView({ behavior: 'smooth' });
    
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

    useEffect(() => {
        console.log("isJoinWaitListActive: ", isJoinWaitListActive)
    }, [isJoinWaitListActive]);

    // const handleJoinWaitList = (e: React.MouseEvent<HTMLButtonElement>): void => {
    const handleJoinWaitList = (): void => {
        console.log("user wants to join waitList")
        // set
        setIsJoinWaitListActive(!isJoinWaitListActive)
        // useRef to navigate to the top of WaitList container

    }

    const openWaitList = (): void => setIsJoinWaitListActive(true);
    const closeWaitList = (): void => setIsJoinWaitListActive(false);
    const handleViewMore = (): void => console.log("user wants to view more");

    // const handleJoinWaitList = (): void => {
    //     console.log("user wants to join the waitList")
    //     setIsJoinWaitListActive(!isJoinWaitListActive)
    // }

    const fannedStackImages = [
        {title: 'yourContentPerformance', src: YourContentPerformance},
        {title: 'overview', src: Overview},
        {title: 'weeklyMagazineSignup', src: WeeklyMagazineSignup}
    ]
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
    <>
        <LandingPageHeader 
            isScrolled={isScrolled} 
            scrollToHome={scrollToHome} 
            scrollToAboutUs={scrollToAboutUs}
            scrollToBenefits={scrollToBenefits}
            scrollToFeatures={scrollToFeatures}
            scrollToFaqs={scrollToFaqs} 
            handleJoinWaitList={openWaitList} 
        />
        {/* the homeRef should bring the user here and not the section */}
        <div className="relative h-screen overflow-y-scroll overflow-x-hidden w-full">
            {/* i'll probably move this <section> to be a component */}
            {/* 1st section: Home */}
            <section className={` px-4 pt-12 bg-linear-to-b from-[#1A4C3A] to-[#38E5A6] grid place-items-center min-h-screen ` } ref={homeRef}>
            {/* <section className={` px-4 pt-12 bg-linear-to-l bg-[#38E5A6] grid place-items-center min-h-screen ` } ref={homeRef}> */}
                <div className='relative'>
                    <h1 className='text-3xl text-[#F9FBFA] font-bold  text-start pt-5'>Everything You Need to Earn Online — in One Place</h1>
                    {/* glow divs */}
                    {/* <div className='rounded-full  absolute top-0 right-0 w-16 h-16 bg-white/90 z-50 blur-2xl' /> */}
                    <div className='rounded-full absolute top-0 right-0 w-20 h-40 bg-white/90 z-0 blur-[70px] pointer-events-none' />
                    {/* Change blur-2xl to blur-[100px] and lower opacity */}
                </div>

                <div className='relative grid place-items-center'>
                    <p className='text-xl text-[#F9FBFA] font-semibold text-start'>Creatorum is the best way for all creators to make stable income online. 
Make all kinds of sales, track performance across all social media platforms, and collaborate with brands and agencies — all in one platform.</p>
                    {/* glow divs */}
                    {/* <div className='rounded-full  absolute top-0 left-0 w-16 h-16 bg-white/100 z-50 blur-2xl' /> */}
                    <div className='rounded-full absolute top-0 left-0 w-20 h-40 bg-white/90 z-0 blur-[70px] pointer-events-none' />
                    {/* <div className='rounded-full absolute top-0 right-0 w-40 h-40 bg-white/20 z-0 blur-[100px] pointer-events-none' /> */}

                </div>

                <div className='flex relative h-[350px]'>
                    <figure className='absolute bottom-10 right-5  rounded-lg overflow-hidden w-35 h-75 z-20'>
                        <img src={Overview} alt={'Overview'} className='w-full'/>
                    </figure>
                    <figure className='absolute bottom-0 left-5  rounded-lg overflow-hidden w-35 h-85 z-10'>
                        <img src={WeeklyMagazineSignup} alt={'WeeklyMagazineSignup'} className='w-full'/>
                    </figure>
                    <figure className='absolute bottom-0 left-1/2 transform -translate-x-1/2  rounded-lg overflow-hidden w-35 h-fit  z-30'>
                        <img src={YourContentPerformance} alt={'YourContentPerformance'} className='w-full'/>
                    </figure>
                </div>

                <button 
                    onClick={handleJoinWaitList} 
                    // onClick={openWaitList}
                //     onClick={() => window.open(
                //     "https://docs.google.com/forms/d/e/1FAIpQLSeNM1y-A9PNc9pqfnu0HQq2zmjzvA0qisJqsmuGiy0bSLlxnA/viewform",
                //     "_blank"
                // )}
                
                    className='bg-[#1A1A1A] text-[#F9FBFA] py-4 px-15 rounded-full font-bold shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:scale-105 transition-transform'
                >
                    Join the WaitList!
                </button>

                <p className='text-lg text-[#F9FBFA] font-medium'>Early access opening soon.</p>

                {/* <div className='flex gap-2 w-fit'>
                    <p className='text-[#2C2C2C]'>Swipe to view more</p>
                    <button onClick={handleViewMore}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="animate-bounce">
                        <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                </div> */}
            </section>
        
            {/* 2nd section: About US */}
            <section 
                // className={' px-4 py-20 bg-[#38E5A6] grid place-items-center gap-y-10 min-h-screen '}
                className={' px-4 py- bg-[#38E5A6] grid place-items-center gap-y-10 min-h-screen '}
                ref={aboutUsRef}
            >
            
                <div className='relative'>
                    <p className='text-xl font-bold'>Everything you need in one place</p>
                    {/* glow divs */}
                    <div className='rounded-full absolute top-0 right-0 w-40 h-30 bg-white/90 z-0 blur-[70px] pointer-events-none' />
                </div>
                <div className='space-y-6 w-full max-w-md'>
                    <AnimatedFeatureCard 
                        title={'Monetization without friction'}
                        description={'Creators can earn through product sales and resales, subscriptions, deals and so much more - all from a single storefront link.'}
                        imageSrc={UnifiedAnalytics}
                        imageAlt={''}
                    />
                    

                    <AnimatedFeatureCard 
                        title={'Marketplace-driven income'}
                        description={'Creators without products can resell products or services from other creators and brands or product owners, earning commissions without creating anything from scratch.'}
                        imageSrc={BuiltIinMonetization}
                        imageAlt={''}
                    />

                    <AnimatedFeatureCard 
                        title={'Clarity through analytics'}
                        description={'One dashboard with clear insights. Know what’s working, what’s not and how to improve.'}
                        imageSrc={PerformanceBasedCollaboration}
                        imageAlt={''}
                    />

                </div>
            </section>

            {/* <section className="flex flex-col items-center rounded-3xl w-80"> */}
                {/* <ValueComparisonStack /> */}
            {/* </section> */}
            
            {/* <section className="bg-[#38E5A6] bg-inheri h-400px px-4 pb-10 grid place-items-center">
                <div className='space-y-5 text-lg'>
                <p className='font-bold text-[#2C2C2C] text-xl text-center'>A Better Solution for You</p>
                <p className='text-left'>One platform — instead of 10+ tools. Creators, brands, and sellers run everything inside Creatorum.</p>
                </div>
                <ValueComparisonStack />
                <div className='space-y-5  text-lg'>
                    <p className='font-bold text-[#2C2C2C] text-center text-xl'>The Problem Today</p>
                    <div className='space-y-1 text-left'>
                        <p>Everything is fragmented.</p>
                        <p>Creatorum Solves It by moving the right products through the right creators — to the right audiences — using intelligence designed to maximize revenue, trust, and customer satisfaction for everyone involved.</p>
                        <p>Instead of Managing Tools</p>
                        <p>Run a Commerce Engine with Creatorum.</p>
                    </div>
                </div>
                <p>
 







                </p>
            </section>
          */}
            {/* 3rd section: Benefits  */}
            {/* <section className='relative px-4 py-12 min-h-screen  snap-always'> */}
            <section 
                className='relative min-h-scren  bg-white py-12 grid place-items-center'
                ref={benefitsRef}
            >   
                <p className='absolute top-0 font-bold text-[#2C2C2C] text-xl z-50 '>Designed to work for YOU!</p>
                    
                <div className='absolute inset-0 bg-linear-to-b to-white from-[#38E5A6] [clip-path:ellipse(140%_50%_at_50%_0%)] z-10' />
                    {/* <p className=' font-bold text-[#2C2C2C] text-xl px-2 mb-4 z-50'>Designed to 
                    work for YOU!</p> */}

                <div className='relative z-10 top-0 flex flex-col items-center justify-center gap-y-5'>
                    <div className='flex flex-col gap-4 max-w-md w-full px-4'>
                        <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8 border border-gray-100 shadow-sm'>
                            <img src={RealMonetization} alt="" />
                            <div className='grid place-items-center'>
                                <p className='text-lg font-semibold'>Real Monetization</p>
                                <p className='font-normal'>
                                    Earn, collaborate, and sell in ways that reward performance and transparency.
                                </p>
                            </div>
                        </div>

                        <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8 border border-gray-100 shadow-sm'>
                            <img src={SustainableGrowth} alt="" />
                            <div className='grid place-items-center'>
                                <p className='text-lg font-semibold'>Sustainable Growth</p>
                                <p className='font-normal'>
                                    Build long-term value without chasing algorithms or burning out.
                                </p>
                            </div>
                        </div>
                        
                        <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8 border border-gray-100 shadow-sm'> 
                            <img src={ClarityOverGuesswork} alt="" />
                            <div className='grid place-items-center'>
                                <p className='text-lg font-semibold'>Clarity over guesswork</p>
                                <p className='font-normal'>
                                    Make decisions using real insights instead of assumptions and vanity metrics.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>  

            <section className=' px-4'>
                <CreatorCatalog />
            </section>
       
            {/* 4th section: Features */}
            <section 
                // className='relative px-4 py-12 min-h-screen'
                className='relative px-4 py-12'
                ref={featuresRef}
            >
                <div className='absolute inset-0 bg-linear-to-b' />
                <div className='relative z-10 top-0 flex flex-col items-center justify-between gap-y-10'>
                    <p className='text-[#2C2C2C] font-bold text-xl' >Built with Creators</p>
                    <p className='text-lg'>Creatorum is being developed closely with creators to ensure the tools solve real problems, not imagined ones. Early users help shape the platform from day one.</p>
                    <StackedCarousel />
                </div>
            </section>

            <div className='px-4 pb-8 space-y-3'>
                <p className='text-[#2C2C2C] font-bold text-xl text-center'>Seamless Integrations</p>
                <div className='space-y-1'>
                    <p>Creatorum smoothly integrates payments systems, social platforms, logistics, and security together.</p>

                    <p>Accept and receive payments in local currencies worldwide, connect your social accounts to sync audience data and track performance, ensure reliable shipping and fulfillment through trusted logistics partners, turn sales and engagement data into actionable insights, and keep all transactions and user data secure — all in one place, effortlessly.</p>
                </div>
            </div>


            {/* 5th section section: FAQs */}
            <section 
                className='px-4 grid place-items-center gap-y-5  '
                ref={faqsRef}
            >
                <div className='grid place-items-center gap-y-10'>
                    <Faqs />
                    <p>So what are you waiting for?</p>

                    <button 
                        // onClick={handleJoinWaitList}
                        // add the button shadow
                        onClick={openWaitList}
                        className='bg-[#2C2C2C] px-15 py-2 text-[#F9FBFA] rounded-3xl'
                    >Join the WaitList!</button>
                </div>

            </section>

            <div className=''>
                <Footer />
            </div>
        </div>
        {isJoinWaitListActive && <WaitList onClose={closeWaitList} /> }

    </>
  )
}

export default LandingPage
