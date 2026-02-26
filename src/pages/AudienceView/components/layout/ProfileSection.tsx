import React from 'react'
import ProfilePic from '/images/audience-view-page/profile-pic.png'

function ProfileSection() {
  return (
    <div className=''>
                <div className='relative bg-linear-to-r from-[#701a1a] to-[#c2b910] py-7 my-5 mx-7'>
                    <p className=' text-center bg-re-400 x-4 '>“One for all”</p>
                 <img className='absolute left- bottom- w-12 h-12 rounded-full' src={ProfilePic} alt="Profile" />
                </div>
                {/* <p className='ml-33'>Welcome to Gadgets and Things!</p> */}
                <p className='ml- text-center'>Welcome to Gadgets and Things!</p>
      </div>
  )
}

export default ProfileSection