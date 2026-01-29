import React from 'react'
import {useState, useEffect} from 'react'

function Faqs() {
  const [faqs, setFaqs] = useState([]);
  const [isFaqDropdownActive, setIsFaqDropdownActive] = useState(false)

  useEffect(() => {
    fetch("/faqs.json")
      .then((res) => res.json())
      .then((data) => setFaqs(data));
  }, []);

  console.log("faqs:", faqs)

  const handleFaqDropdown = (event, faq) => {
    console.log("FAQ dropdown")
    console.log("event;", event)
    console.log("clicked FAQ", faq)

    setIsFaqDropdownActive(!isFaqDropdownActive);
  }

  return (
    <section className='grid place-items-center gap-y-5'>
      <p className='font-bold texts-lg'>FAQ</p>

      <div className='space-y-2'>{faqs?.map(faq => 
        <div key={faq.question} className=''>
          {/* <div className='flex justify-between gap-1.5 py-4 px-12 rounded-sm bg-[#38E5A61A]'> */}
          <div className='flex justify-between gap-1.5 py-4 px-5 rounded-sm bg-[#38E5A61A]'>
            <p>{faq.question}</p>

            <button onClick={(e) => handleFaqDropdown(e, faq)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 9L12 15L18 9" stroke="#2C2C2C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      )}</div>

    </section>
  )
}

export default Faqs