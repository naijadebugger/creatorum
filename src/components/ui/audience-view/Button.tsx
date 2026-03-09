import React from 'react'
// const cardBtnStyling = 'bg-gradient-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap';

interface ButtonProps {
    btnTitle: string;
    // buttonFn : (arg : string) => void;
    buttonFn : () => void;
}

// const handleButtonFn = (action : ()=> void) => {
//     action()

// }



// function Button({ btnTitle, buttonFn }: ButtonProps) {
function Button({ btnTitle, buttonFn }: ButtonProps) {
  return (
    // <button onClick={buttonFn} className='bg-linear-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap'>
    <button onClick={buttonFn} className='bg-linear-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-25 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap'>
        {btnTitle}
    </button>
  )
}

export default Button