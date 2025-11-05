import { useState , useEffect, } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("")
  useEffect(() => {
    fetch("http://localhost:4000/api/message")
    .then((res) => res.json())
    .then((data) => {
      console.log(data)
      setMessage(data.message)
    })
  }, [])
  return (
    <>
    <h1>Welcom To Devs Crusader Front End</h1>
    <h2>data {message}</h2>
    </>
  )
}

export default App
