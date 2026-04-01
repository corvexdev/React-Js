import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cards from "./components/card.jsx"
import Counter from "./components/state.jsx"
import WelcomeComponent from './components/welcome.jsx'
import StatusMessage from './components/statusmessage.jsx'
import "./style/index.scss"
import State from './components/state.jsx'
import StudentList from './components/studentslist.jsx'
import UseStateComponent from "./components/useState.jsx"
import ClickEvent from './components/Events.jsx'
import OnChangeEvent from './components/OnChangeEvent.jsx'
import TwoStateComponent from './components/TwoStateComponent.jsx'
import DarkMode from './components/DarkMode.jsx'


function App() {

  return (
    <div className='cards'
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Cards title="Card 1" description="lorem" price={200} discount={-10} />
      <Cards title="Card 2" description="lorem" price={400} discount={-20} />
      <Cards title="Card 3" description="lorem" price={600} discount={-30} />
      <State />
      <div>
        <WelcomeComponent isloggedIn={true} />
        <StatusMessage isOnline={true} />
        <StudentList />
        <UseStateComponent />
        <ClickEvent />
        <OnChangeEvent />
        <TwoStateComponent />
        <DarkMode/>
      </div>
    </div>
  );

}



export default App
