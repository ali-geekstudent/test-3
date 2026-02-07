import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [user, setUser] = useState([])

  useEffect (() => {
    axios.get('https://api.thedogapi.com/v1/images/search?limit=12')
    .then((response) => setUser(response.data))
    .catch((e) => console.log(e)
    )
  }, [])

  return (
    <>
      <div className="container">
        <div className="row">
          {
            user.map((item) => (
              <div key={item.id} className="card">
                <div className='first crads'></div>
                <div className='second crads'></div>
                <div className='labs'></div>
                <img className='image' src={item.url} alt="" />
              </div>
            ))
          }
        </div>
      </div>
    </>
  )
}

export default App