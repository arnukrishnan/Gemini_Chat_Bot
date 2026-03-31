import React, { useState } from 'react'

const Input = ({onSubmit}) => {

    const [question, setQuestion] = useState("");
    
    function handleSubmit()
    {
             if(question.trim())
             {
                onSubmit(question)
                setQuestion("")
             }

    }
                                                                                
    return (
        <div className='w-[80vw] mx-[10%] mt-3'>
            <label htmlFor="question" className='font-light md:text-2xl text-lg'>Ask a Question</label><br />
            <input type="text" name='question' placeholder='Enter a question'
                value={question}
                onChange={(e)=>setQuestion(e.target.value)}
                className='w-full rounded-sm p-2 md:px-3 mt-1.5 outline-none border focus:border-none focus:ring-1 focus:ring-violet-700'
            />
            <button 
              onClick={handleSubmit}
            className='bg-teal-600 hover:bg-teal-900 text-xl mt-2 font-semibold text-white p-2.5 px-3 rounded-sm'>send</button>
        </div>
    )
}

export default Input