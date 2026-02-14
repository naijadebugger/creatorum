import React from 'react'
import {useState, useEffect} from 'react'

function Faqs() {
  interface FaqsAlias {
    question: string,
    answer: string
  }
  // const [faqs, setFaqs] = useState<FaqsAlias([]);
  const [faqs, setFaqs] = useState<FaqsAlias[]>([]);
  // FaqsAlias[]>([]);
  // const [isFaqDropdownActive, setIsFaqDropdownActive] = useState(false);
  // const [activeFaqDropdown, setActiveFaqDropdown] = useState(null);
  // const [activeFaqDropdown, setActiveFaqDropdown] = useState<string | null>(null);
  const [activeFaqDropdown, setActiveFaqDropdown] = useState<FaqsAlias | null>(null);



  useEffect(() => {
    fetch("/faqs.json")
      .then((res) => res.json())
      .then((data) => setFaqs(data));
  }, []);

  useEffect(() => {
    // console.log("activeFaqDropdown:", activeFaqDropdown)
    
    
  }, [activeFaqDropdown])
   
  // console.log("faqs:", faqs)
// React.MouseEvent<HTMLButtonElement>
  // const handleFaqDropdown = (event: React.MouseEventHandler<HTMLButtonElement> , faq: FaqsAlias) => {

    // setIsFaqDropdownActive(!isFaqDropdownActive);

    // if(activeFaqDropdown !== null) {

      // setActiveFaqDropdown(faq.question === activeFaqDropdown?.question ? null : faq)
      const handleFaqDropdown = (event: React.MouseEvent<HTMLButtonElement>, faq: FaqsAlias) => {
    setActiveFaqDropdown(faq.question === activeFaqDropdown?.question ? null : faq);
};
    // }
  // }

  return (
    <>
      <p className='font-bold text-2xl'>FAQ</p>

      <div className='space-y-2'>{faqs?.map(faq => 
        <div key={faq.question} className=''>
          {/* <div className='flex justify-between gap-1.5 py-4 px-12 rounded-sm bg-[#38E5A61A]'> */}
          {/* <div className='flex justify-between gap-1.5 py-4 px-5 rounded-sm bg-[#38E5A61A]'> */}
          <div className='space-y-3 py-4 px-5 rounded-sm bg-[#38E5A61A]'>

            <div className='flex justify-between items-center w-full'>
                {/* <p className='text-lg border-b border-gray-400'>{faq.question}</p> */}
                <p className='text-lg font-medium'>{faq.question}</p>

                {/* for that FAQ, there's no reverse arrow to collapse the dropdown */}
                <button onClick={(e) => handleFaqDropdown(e, faq)}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 9L12 15L18 9" stroke="#2C2C2C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>

              {(activeFaqDropdown !== null && activeFaqDropdown.answer === faq.answer )&& (

              <p>{faq.answer}</p>
              )}

            {/* <button onClick={(e) => handleFaqDropdown(e, faq)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 9L12 15L18 9" stroke="#2C2C2C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button> */}
          </div>
        </div>
      )}</div>

    </>
  )
}

export default Faqs