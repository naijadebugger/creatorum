import React from 'react'
import UnifiedAnalytics from '../../assets/landing-page/unified-analytics.png'
import BuiltIinMonetization from '../../assets/landing-page/built-in-monetization.png'
import PerformanceBasedCollaboration from '../../assets/landing-page/performance-based-collaboration.png'
import ClarityOverGuesswork from '../../assets/landing-page/clarity-over-guesswork.png'
import SustainableGrowth from '../../assets/landing-page/sustainable-growth.png'
import FairMonetization from '../../assets/landing-page/fair-monetization.png'
import Faqs from './Faqs'
// import  from /..

function LandingPage() {

    const handleJoinWaitlist = (e) =>{
        console.log("user wants to join waitlist")
    }

    const handleViewMore = () => {
        console.log("user wants to view more")
    }

  return (
    // <div>LandingPage</div>
    // #38E5A6

    // <div className='p-4 bg-[#38E5A6] flex justify-center flex-col items-center gap-y-5'>
    // <div className='p-4 bg-[#38E5A6] grid place-items-center gap-y-7'>
    <div className='p-4 grid place-items-center gap-y-7'>
       <section className='grid place-items-center gap-y-5'>
            <h1 className='text-xl text-[#F9FBFA] font-semibold'>The operating system for modern creators</h1>
            <p className='text-[#F9FBFA] font-normal'>Creatorum brings analytics, monetization,  and brand collaborations into one focused platform built for creators, brands and sellers.</p>




            {/* i may use a Link instead of  a button for this */}
            {/* <button onClick={(e) => handleJoinWaitlist()} className='bg-black text-white'> */}
            <button 
                onClick={(e) => handleJoinWaitlist()} 
                className='bg-black text-[#F9FBFA] py-2 px-6 rounded-3xl font-semibold'
            >
                Join the Waitlist!
            </button>

            <p className='text-lg text-[#F9FBFA] font-medium'>Early access opening soon.</p>

            <div className='flex gap-2 w-fit'>
                <p className='text-[#2C2C2C]'>Swipe to view more</p>
                <button onClick={handleViewMore}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="#2C2C2C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </div>
       </section>
   

        <section className='grid place-items-center gap-y-5'>
            <p className='text-xl text-[#F9FBFA] font-bold'>Everything you need in one place</p>

            <div className='space-y-8'>
                <div className='flex bg-[#1A4C3A] text-[#FFFFFF] rounded-3xl p-4 '>
                    <div>
                        <p className='text-lg font-semibold'>Unified Analytics</p>
                        <p className='font-normal'>Track performance across platforms in one place, See what’s working, what’s not, and why?</p>
                    </div>
                    <img src={UnifiedAnalytics} alt="" />
                    {/* <img src={BuiltIinMonetization} alt="" /> */}
                </div>

                <div className='flex bg-[#1A4C3A] text-[#FFFFFF] rounded-3xl p-4'>
                    <img src={BuiltIinMonetization} alt="" />
                    <div>
                        <p className='text-lg font-semibold'>Built in Monetization</p>
                        <p className='font-normal'>Run storefronts, resell products, and manage brand deals without juggling tools.</p>
                    </div>
                </div>

                <div className='flex bg-[#1A4C3A] text-[#FFFFFF] rounded-3xl p-4'>
                    <img src={PerformanceBasedCollaboration} alt="" />
                    <div>
                        <p className='text-lg font-semibold'>Performance-Based Collaboration</p>
                        <p className='font-normal'>Creators, brands and sellers work together using real data, not surface metrics.</p>
                    </div>
                </div>

            </div>
        </section>

        <section className='grid place-items-center gap-y-5'>
            <p className='font-bold text-[#2C2C2C] text-xl'>Designed to work in your favor</p>

            {/* <div className='bg-[#F9FBFAE5] grid place-items-center rounded-3xl p-4'> */}
            <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8'>
                <img src={ClarityOverGuesswork} alt="" />
                <div className='grid place-items-center'>
                    <p className='text-lg font-semibold'>Clarity over guesswork</p>
                    <p className='font-normal'>
                        Make decisions using real insights instead of assumptions and vanity metrics.
                    </p>
                </div>
            </div>

            <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8'>
                <img src={SustainableGrowth} alt="" />
                <div className='grid place-items-center'>
                    <p className='text-lg font-semibold'>Sustainable Growth</p>
                    <p className='font-normal'>
                        Build long-term value without chasing algorithms or burning out.
                    </p>
                </div>
            </div>
            
            <div className='bg-[#F9FBFAE5] flex items-center flex-col justify-center rounded-3xl px-6 py-8'>
                <img src={FairMonetization} alt="" />
                <div className='grid place-items-center'>
                    <p className='text-lg font-semibold'>Fair Monetization</p>
                    <p className='font-normal'>
                        Earn, collaborate, and sell in ways that reward performance and transparency.
                    </p>
                </div>
            </div>
        </section>

        <section className='grid place-items-center gap-y-5'>
            <p className='text-[#2C2C2C] font-bold text-lg'>Built with Creators</p>

            <p className='text-[#000000] font-normal'>Creatorum is being developed closely with creators to ensure the tools solve real problems, not imagined ones. Early users help shape the platform from day one.</p>

            <div>
                Screen record of prototype.................................................................................
            </div>
        </section>

        <Faqs />
        
    </div>


  )
}

export default LandingPage