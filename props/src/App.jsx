import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card.jsx'
import Click from './components/Click.jsx'

function App() {
  const [count, setCount] = useState(0)
  let myObj = {
  username:"hitesh",
  age: 21
  };
  let arr=[1,2,3]
    return (
  <>
     <Card username="hitesh"/>
     <Card />
     <Click/>
  </>
  )
}

export default App
