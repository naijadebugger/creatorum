import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  isScrolled: boolean;
  scrollToTop: () => void;
  scrollToBottom: () => void;
  handleJoinWaitList: () => void;
}

function Header({ scrollToTop, isScrolled, scrollToBottom, handleJoinWaitList }: HeaderProps) {
  const [isBurgerMenuActive, setIsBurgerMenuActive] = useState(false);

  const handleBurgerMenu = (): void => {
    setIsBurgerMenuActive(!isBurgerMenuActive);
  };

  const handleMenuItemClick = (action: () => void) => {
    action();
    setIsBurgerMenuActive(false);
  };

  return (
    <nav className='flex fixed h-15 bg-[#A3A3A340] backdrop-blur-sm justify-between items-center border-b-[#F9FBFA] w-full top-0 p-2 z-50'>
      <h1 className='text-[#2C2C2C] text-3xl font-semibold px-4'>Creatorum</h1>

      <div className='grid place-items-end gap-y-1'>
        <button onClick={handleBurgerMenu} className='px-4' aria-label="Toggle menu">
          {isBurgerMenuActive ? (
            <svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path stroke='#2C2C2C' d="M7.66667 34.5C6.60812 34.5 5.75 33.6419 5.75 32.5833C5.75 31.5248 6.60812 30.6667 7.66667 30.6667H28.75C29.8085 30.6667 30.6667 31.5248 30.6667 32.5833C30.6667 33.6419 29.8085 34.5 28.75 34.5H7.66667ZM38.9083 31.2417C38.1674 31.9826 36.966 31.9826 36.225 31.2417L29.3975 24.4142C28.6165 23.6332 28.6165 22.3668 29.3975 21.5858L36.225 14.7583C36.966 14.0174 38.1674 14.0174 38.9083 14.7583C39.6493 15.4993 39.6493 16.7007 38.9083 17.4417L34.7642 21.5858C33.9832 22.3668 33.9832 23.6332 34.7642 24.4142L38.9083 28.5583C39.6493 29.2993 39.6493 30.5007 38.9083 31.2417ZM7.66667 24.9167C6.60812 24.9167 5.75 24.0585 5.75 23C5.75 21.9415 6.60812 21.0833 7.66667 21.0833H23C24.0585 21.0833 24.9167 21.9415 24.9167 23C24.9167 24.0585 24.0585 24.9167 23 24.9167H7.66667ZM7.66667 15.3333C6.60812 15.3333 5.75 14.4752 5.75 13.4167C5.75 12.3581 6.60812 11.5 7.66667 11.5H28.75C29.8085 11.5 30.6667 12.3581 30.6667 13.4167C30.6667 14.4752 29.8085 15.3333 28.75 15.3333H7.66667Z" fill="#1D1B20"/>
            </svg>
          ) : (
            <svg width="34" height="34" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.75 11.75H31.75M1.75 1.75H31.75M1.75 21.75H31.75" stroke="#2C2C2C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>

        {/* Hamburger Menu with slide-in animation */}
        <div 
          className={`fixed top-15 right-0 bg-[#F9FBFA] shadow-lg rounded-tl-3xl rounded-bl-3xl z-50 transition-transform duration-300 ease-in-out ${
            isBurgerMenuActive ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className='flex flex-col items-start px-12 py-6 gap-y-4'>
            <Link to={''} className='w-full'>
              <button 
                onClick={() => handleMenuItemClick(scrollToTop)}
                className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
              >
                Home
              </button>
            </Link>
{/* 
            <Link to={'features'} className='w-full'>
              <button
                onClick={() => setIsBurgerMenuActive(false)}
                className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
              >
                Features
              </button>
            </Link> */}

            {/* <Link to={'about-us'} className='w-full'>
              <button
                onClick={() => setIsBurgerMenuActive(false)}
                className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
              >
                About us
              </button>
            </Link> */}

            {/* <Link to={''} className='w-full'>
              <button 
                onClick={() => handleMenuItemClick(scrollToBottom)}
                className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
              >
                FAQ
              </button>
            </Link> */}

            <button 
              className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg whitespace-nowrap mt-2 border-t border-gray-200 pt-4 w-full text-left' 
              onClick={() => handleMenuItemClick(handleJoinWaitList)}
            //   onClick={() => window.open(
            //   "https://docs.google.com/forms/d/e/1FAIpQLSeNM1y-A9PNc9pqfnu0HQq2zmjzvA0qisJqsmuGiy0bSLlxnA/viewform",
            //   "_blank"
            // )}
            >
              Join Waitlist
            </button>
          </div>
        </div>

        {/* Overlay when menu is open */}
        {isBurgerMenuActive && (
          <div 
            className='fixed inset-0 bg-black/20 z-40'
            onClick={handleBurgerMenu}
          />
        )}
      </div>
    </nav>
  );
}

export default Header;

// import React from 'react';
// import { useState } from 'react';
// import { Link } from 'react-router-dom';

// interface HeaderProps {
//   isScrolled: boolean;
//   scrollToTop: () => void;
//   scrollToBottom: () => void;
//   handleJoinWaitList: () => void;
// }

// function Header({ scrollToTop, isScrolled, scrollToBottom, handleJoinWaitList }: HeaderProps) {
//   const [isBurgerMenuActive, setIsBurgerMenuActive] = useState(false);

//   const handleBurgerMenu = (): void => {
//     setIsBurgerMenuActive(!isBurgerMenuActive);
//   };

//   const handleMenuItemClick = (action: () => void) => {
//     action();
//     setIsBurgerMenuActive(false);
//   };

//   return (
//     <nav className='flex fixed h-15 bg-[#A3A3A340] backdrop-blur-sm justify-between items-center border-b-[#F9FBFA] w-full top-0 p-2 z-50'>
//       <h1 className='text-[#2C2C2C] text-3xl font-semibold px-4'>Creatorum</h1>

//       <div className='grid place-items-end gap-y-1'>
//         <button onClick={handleBurgerMenu} className='px-4' aria-label="Toggle menu">
//           {isBurgerMenuActive ? (
//             <svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path stroke='#2C2C2C' d="M7.66667 34.5C6.60812 34.5 5.75 33.6419 5.75 32.5833C5.75 31.5248 6.60812 30.6667 7.66667 30.6667H28.75C29.8085 30.6667 30.6667 31.5248 30.6667 32.5833C30.6667 33.6419 29.8085 34.5 28.75 34.5H7.66667ZM38.9083 31.2417C38.1674 31.9826 36.966 31.9826 36.225 31.2417L29.3975 24.4142C28.6165 23.6332 28.6165 22.3668 29.3975 21.5858L36.225 14.7583C36.966 14.0174 38.1674 14.0174 38.9083 14.7583C39.6493 15.4993 39.6493 16.7007 38.9083 17.4417L34.7642 21.5858C33.9832 22.3668 33.9832 23.6332 34.7642 24.4142L38.9083 28.5583C39.6493 29.2993 39.6493 30.5007 38.9083 31.2417ZM7.66667 24.9167C6.60812 24.9167 5.75 24.0585 5.75 23C5.75 21.9415 6.60812 21.0833 7.66667 21.0833H23C24.0585 21.0833 24.9167 21.9415 24.9167 23C24.9167 24.0585 24.0585 24.9167 23 24.9167H7.66667ZM7.66667 15.3333C6.60812 15.3333 5.75 14.4752 5.75 13.4167C5.75 12.3581 6.60812 11.5 7.66667 11.5H28.75C29.8085 11.5 30.6667 12.3581 30.6667 13.4167C30.6667 14.4752 29.8085 15.3333 28.75 15.3333H7.66667Z" fill="#1D1B20"/>
//             </svg>
//           ) : (
//             <svg width="34" height="34" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M1.75 11.75H31.75M1.75 1.75H31.75M1.75 21.75H31.75" stroke="#2C2C2C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
//             </svg>
//           )}
//         </button>

//         {/* Hamburger Menu with slide-in animation */}
//         <div 
//           className={`fixed top-15 right-0 bg-[#F9FBFA] shadow-lg rounded-tl-3xl rounded-bl-3xl z-50 transition-transform duration-300 ease-in-out ${
//             isBurgerMenuActive ? 'translate-x-0' : 'translate-x-full'
//           }`}
//         >
//           <div className='flex flex-col items-start px-12 py-6 gap-y-4'>
//             <Link to={''} className='w-full'>
//               <button 
//                 onClick={() => handleMenuItemClick(scrollToTop)}
//                 className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
//               >
//                 Home
//               </button>
//             </Link>

//             <Link to={'features'} className='w-full'>
//               <button
//                 onClick={() => setIsBurgerMenuActive(false)}
//                 className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
//               >
//                 Features
//               </button>
//             </Link>

//             <Link to={'about-us'} className='w-full'>
//               <button
//                 onClick={() => setIsBurgerMenuActive(false)}
//                 className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
//               >
//                 About us
//               </button>
//             </Link>

//             <Link to={''} className='w-full'>
//               <button 
//                 onClick={() => handleMenuItemClick(scrollToBottom)}
//                 className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
//               >
//                 FAQ
//               </button>
//             </Link>

//             <button 
//               className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg whitespace-nowrap mt-2 border-t border-gray-200 pt-4 w-full text-left' 
//               onClick={() => handleMenuItemClick(handleJoinWaitList)}
//             >
//               Join Waitlist
//             </button>
//           </div>
//         </div>

//         {/* Overlay when menu is open */}
//         {isBurgerMenuActive && (
//           <div 
//             className='fixed inset-0 bg-black/20 z-40'
//             onClick={handleBurgerMenu}
//           />
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Header;



// // add transition for this to come from the side smoothly
// import { div, title } from 'motion/react-client'
// import React from 'react'
// import { useState, useRef } from 'react'
// import { Link } from 'react-router-dom'

// import AboutUs from '../../pages/AboutUs.js'
// import Features from '../../pages/Features.js'

//   interface HeaderProps {
//     isScrolled : boolean,
//     scrollToTop: () => void,
//     scrollToBottom: ()=> void,
//     handleJoinWaitList: ()=> void,
//   }



//   // function Header({isScrolled} : {isScrolled: boolean}, scrollToTop: {scrollToTop: () => void}, scrollToBottom: {scrollToBottom: ()=> void}) {
//   function Header({ scrollToTop, isScrolled, scrollToBottom, handleJoinWaitList } : HeaderProps) {
//     const [isBurgerMenuActive, setIsBurgerMenuActive] = useState(false)

//   const handleBurgerMenu = (): void => { 

//     setIsBurgerMenuActive(!isBurgerMenuActive)
  
//   }

//   // interface HarmburgerMenuLinksAliase {
//   //   title: string,
//   //   src: string
//   // }
  
//   // const harmburgerMenuLinks = [
//   //   { title: "Home", src: AboutUs },
//   //   { title: "Features" }
//   // ] : HarmburgerMenuLinksAliase


  
//   return (
//     // <div className='flex justify-between p-4 bg-[#38E5A6]'>
//     // <div className='flex justify-between p-4 bg-[#1A4C3A] border-b'>
//     // <div className='flex justify-between p-4 bg-[#1A4C3A] border-b w-full'>

//     // the has to detect the bg color and adapt to it
//     // white text, if the bg is dark green
//     // black text, if the bg is light green
//     // <div className='flex justify-between items-center px-4 border-b-[#F9FBFA] w-full fixed top-5 z-10'>
    
//       <nav className='flex fixed h-15 bg-[#A3A3A340] justify-between items-center border-b-[#F9FBFA] w-full  top-0 p-2 z-50'>
//       {/* <h1 className={`${tisCrolled ? text-white }text-3xl font-semibold`}>Creatorum</h1> */}
//       <h1 className={`text-[#2C2C2C] text-3xl font-semibold px-4`}>Creatorum</h1>

//      <div className=' grid place-items-end gap-y-1 '>
//       <button onClick={handleBurgerMenu} className='px-4'>
//         {isBurgerMenuActive ? (
//           <svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <path stroke='#2C2C2C' d="M7.66667 34.5C6.60812 34.5 5.75 33.6419 5.75 32.5833C5.75 31.5248 6.60812 30.6667 7.66667 30.6667H28.75C29.8085 30.6667 30.6667 31.5248 30.6667 32.5833C30.6667 33.6419 29.8085 34.5 28.75 34.5H7.66667ZM38.9083 31.2417C38.1674 31.9826 36.966 31.9826 36.225 31.2417L29.3975 24.4142C28.6165 23.6332 28.6165 22.3668 29.3975 21.5858L36.225 14.7583C36.966 14.0174 38.1674 14.0174 38.9083 14.7583C39.6493 15.4993 39.6493 16.7007 38.9083 17.4417L34.7642 21.5858C33.9832 22.3668 33.9832 23.6332 34.7642 24.4142L38.9083 28.5583C39.6493 29.2993 39.6493 30.5007 38.9083 31.2417ZM7.66667 24.9167C6.60812 24.9167 5.75 24.0585 5.75 23C5.75 21.9415 6.60812 21.0833 7.66667 21.0833H23C24.0585 21.0833 24.9167 21.9415 24.9167 23C24.9167 24.0585 24.0585 24.9167 23 24.9167H7.66667ZM7.66667 15.3333C6.60812 15.3333 5.75 14.4752 5.75 13.4167C5.75 12.3581 6.60812 11.5 7.66667 11.5H28.75C29.8085 11.5 30.6667 12.3581 30.6667 13.4167C30.6667 14.4752 29.8085 15.3333 28.75 15.3333H7.66667Z" fill="#1D1B20"/>
//           </svg>
//         ) : (
//           <svg width="34" height="34" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <path d="M1.75 11.75H31.75M1.75 1.75H31.75M1.75 21.75H31.75" stroke="#2C2C2C" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
//           </svg>
//         )}
//       </button>

//       {isBurgerMenuActive && (
//         <div className='absolute items-start top-15 bg-[#F9FBFA] px-12 py-2 rounded-tl-3xl rounded-bl-3xl rounded-br-3xl z-50'>
//         <Link to={''}>

//         {/* clicking FAQ directs you to top */}

//           <button onClick={scrollToTop}>
//             <p>Home</p>
//           </button>
//         </Link>

//         <Link to={'features'}>
        
//           <p>Features</p>
//         </Link>

//         <Link to={'about-us'}>
//           <p>About us</p>
//         </Link>

//         {/* clicking FAQ directs you to bottom */}
//         <Link to={''}>
//         <button onClick={scrollToBottom}>
//           <p>FAQ</p>
//         </button>
//         </Link>

//         <button className='block text-nowrap' onClick={handleJoinWaitList}>Join Waitlist</button>
//       </div>
//        )}
//      </div>
//     </nav>
    
//   )
// }

// export default Header