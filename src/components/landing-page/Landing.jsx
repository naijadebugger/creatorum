import React from 'react';
import UnifiedAnalytics from '../../assets/landing-page/unified-analytics.png';
import BuiltIinMonetization from '../../assets/landing-page/built-in-monetization.png';
import PerformanceBasedCollaboration from '../../assets/landing-page/performance-based-collaboration.png';
import ClarityOverGuesswork from '../../assets/landing-page/clarity-over-guesswork.png';
import SustainableGrowth from '../../assets/landing-page/sustainable-growth.png';
import FairMonetization from '../../assets/landing-page/fair-monetization.png';
import Faqs from './Faqs';
import StackedCarousel from '../ui/StackedCarousel';

function LandingPage() {
  const handleJoinWaitlist = () => console.log("user wants to join waitlist");

  return (
    <div className="bg-[#F9FBFA] font-sans overflow-x-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="bg-[#10b981] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#38E5A6] via-[#10b981] to-[#059669] px-6 pt-16 pb-12 text-center">
        <h1 className="text-3xl text-white font-bold leading-tight mb-4 px-2">
          The operating system for modern creators
        </h1>
        <p className="text-white/90 text-sm font-normal mb-10 max-w-xs mx-auto">
          Creatorum brings analytics, monetization, and brand collaborations into one focused platform built for creators, brands and sellers.
        </p>

        {/* Layered Images from Screenshot 114 */}
        <div className="relative h-72 w-full max-w-sm mx-auto mb-12">
          <img src={UnifiedAnalytics} className="absolute left-0 bottom-4 w-32 -rotate-6 rounded-2xl shadow-xl border border-white/20 z-10" alt="" />
          <img src={BuiltIinMonetization} className="absolute right-0 bottom-8 w-32 rotate-6 rounded-2xl shadow-xl border border-white/20 z-10" alt="" />
          <img src={PerformanceBasedCollaboration} className="absolute left-1/2 -translate-x-1/2 top-0 w-44 rounded-2xl shadow-2xl border-2 border-white z-20" alt="" />
        </div>

        <button 
          onClick={handleJoinWaitlist} 
          className="bg-[#262626] text-white py-4 px-10 rounded-full font-bold shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:scale-105 transition-transform"
        >
          Join the Waitlist!
        </button>
        <p className="text-white font-medium mt-4">Early access opening soon.</p>
        
        <div className="flex items-center justify-center gap-2 mt-12 opacity-80">
            <p className="text-black/70 text-sm font-semibold">Swipe to view more</p>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="animate-bounce">
                <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </div>
      </section>

      {/* --- FEATURES SECTION (Green Background) --- */}
      <section className="bg-[#10b981] px-6 py-16">
        <h2 className="text-white text-2xl font-bold text-center mb-10">Everything you need in one place</h2>
        
        <div className="space-y-6 max-w-md mx-auto">
          {[
            { title: "Unified Analytics", text: "Track performance across platforms in one place...", img: UnifiedAnalytics },
            { title: "Built-in Monetization", text: "Run storefronts, resell products, and manage deals...", img: BuiltIinMonetization },
            { title: "Collaboration", text: "Creators and brands work together using real data...", img: PerformanceBasedCollaboration }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 bg-[#1A4C3A]/30 backdrop-blur-md rounded-[32px] p-6 border border-white/10 shadow-lg">
              <div className="flex-1">
                <h3 className="text-white text-lg font-bold mb-1">{item.title}</h3>
                <p className="text-white/80 text-xs leading-relaxed">{item.text}</p>
              </div>
              <img src={item.img} className="w-20 h-20 object-contain" alt="" />
            </div>
          ))}
        </div>
      </section>

      {/* --- VALUES SECTION (White Curve Section) --- */}
      <section className="bg-[#F9FBFA] rounded-t-[50px] -mt-12 pt-16 px-6 pb-16 relative z-30">
        <h2 className="text-[#2C2C2C] text-2xl font-bold text-center mb-12">Designed to work in your favor</h2>
        
        <div className="space-y-12 max-w-sm mx-auto">
          {[
            { title: "Clarity over guesswork", text: "Make decisions using real insights instead of assumptions.", img: ClarityOverGuesswork },
            { title: "Sustainable Growth", text: "Build long-term value without chasing algorithms.", img: SustainableGrowth },
            { title: "Fair Monetization", text: "Earn in ways that reward performance and transparency.", img: FairMonetization }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="bg-white p-4 rounded-2xl shadow-sm mb-4">
                <img src={item.img} className="w-12 h-12" alt="" />
              </div>
              <h3 className="text-lg font-bold text-black">{item.title}</h3>
              <p className="text-gray-500 text-sm mt-2 px-6">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- CAROUSEL SECTION --- */}
      <section className="bg-white px-6 py-12 text-center">
        <h2 className="text-black font-bold text-2xl mb-4">Built with Creators</h2>
        <p className="text-gray-600 text-sm mb-10 max-w-xs mx-auto leading-relaxed">
          Creatorum is being developed closely with creators to ensure the tools solve real problems.
        </p>
        <StackedCarousel />
      </section>

      {/* --- FAQ & FOOTER --- */}
      <div className="relative bg-white">
        <Faqs />
        
        {/* Black Footer with Upward Curve */}
        <footer className="bg-black text-white pt-24 pb-12 px-6 relative mt-20">
          <div className="absolute top-[-40px] left-0 w-full h-[80px] bg-black rounded-[100%_100%_0_0]" />
          
          <div className="relative z-10 flex flex-col items-center gap-8">
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Connect with us</p>
            <div className="flex gap-10">
                <InstagramIcon />
                <XIcon />
                <EmailIcon />
            </div>
            <div className="text-center space-y-2 mt-8">
                <p className="text-[10px] text-gray-500 font-medium">Privacy Policy | Terms of service</p>
                <p className="text-[10px] text-gray-600">© Creatorum. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

// Minimal Social Icons for the look
const InstagramIcon = () => (
    <div className="w-8 h-8 border-2 border-[#38E5A6] rounded-lg flex items-center justify-center">
        <div className="w-4 h-4 border-2 border-[#38E5A6] rounded-full" />
    </div>
);
const XIcon = () => <div className="text-[#38E5A6] font-bold text-2xl">𝕏</div>;
const EmailIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#38E5A6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
    </svg>
);

export default LandingPage;