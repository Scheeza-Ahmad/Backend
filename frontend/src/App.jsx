import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'
function App() {
  const [jokes, setJokes] = useState([])
  useEffect(()=>{
    // axios.get('http://localhost:4000/api/jokes')//hum hamesha itna bhara url nhi likhain ga kyun ka yeh sense nhi banata 
    axios.get('/api/jokes') //yeh aesa likha jata hai magar ab yeh koi url nhi hai to iss case main hum proxy ko use karta hai
    .then((response)=>{
      setJokes(response.data)
    })
    .catch((error)=>{
      console.log(error)
    })
  })

  return (
    <>
      <p>Jokes:{jokes.length}</p>
      {jokes.map((joke, index) => (
        <div key={joke.id}>
          <h3>{joke.title}</h3>
          <h3>{joke.content}</h3>
        </div>

      ))}
    </>
  )
}

export default App
