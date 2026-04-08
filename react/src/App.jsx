// import { useState } from 'react'
import './App.scss'
import Counter from './componenets/Counter'

function App() {

  return (
       <div>
      <div className='header'>
        <h1>Student Courses App</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
      </div>
    <div className="herobanner">
        <Counter />
      </div>
    </div>
    
    
  )
}

export default App