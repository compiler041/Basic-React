import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div className='bg-blue-900 w-full min-h-screen flex flex-col items-center justify-center space-y-6'>
    <div>
      <h1 className='text-blue-100 text-6xl'>Webinar.gg</h1>
    </div>
    <div>
      <h2 className='text-white text-2xl font-bold'>Verify Your Age</h2>
    </div>
    <div>
      <h4 className='text-gray-100'>Please confirm your age to continue</h4>
      <input className="border border-gray-300 rounded-md p-2" placeholder="Your Birth Year"></input>
    </div>
    <div>
    <button className='bg-blue-500 text-white rounded-md p-2 ml-2 hover:bg-blue-600'>Submit</button>
    </div>
    </div>
  )
}

export default App
