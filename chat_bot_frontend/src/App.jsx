import React, { useState } from 'react'
import NavBar from './components/NavBar'
import Input from './components/Input'
import axios from "axios";
import Response from './components/Response';

const App = () => {

  const [isLoading, setIsLoading] = useState(false);
  const [answer, setAnswer] = useState(null)
  const [error, setError] = useState(null);

  const onSubmit = async (question) => {
    try {

      setIsLoading(true);
      setError(null)
      const response = await axios.post("http://localhost:8080/api/qstn", { question })
      console.log(response.data);
      console.log(response.data.candidates[0].content.parts[0].text)
      setAnswer(response.data.candidates[0].content.parts[0].text);
    }
    catch (error) {
      setError(error)
      console.error(error)
    }
    finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <NavBar />
      <Input onSubmit={onSubmit} />
      <div className='text-lg font-semibold grid place-content-center'>{isLoading && <div>Loading ...</div>}</div>
      {!isLoading && answer && <Response answer={answer} />}
      <div className='text-lg font-semibold grid place-content-center'>  {error && <div> {error.message}</div>}</div>
    </>
  )
}

export default App