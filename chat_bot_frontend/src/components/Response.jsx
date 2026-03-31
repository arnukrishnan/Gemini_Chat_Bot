import React from 'react'

const Response = ({answer}) => {
  return (
      <div className='w-[80vw] mx-[10%] mt-3 p-2 shadow-md'>
        <div className='text-lg my-2 font-bold'>Response</div>
         <div>{answer}</div> 
      </div>
  )
}

export default Response