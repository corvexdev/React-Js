import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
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
import RenderListObjects from './components/RenderListObjects.jsx';
import Courses from './components/Courses.jsx'
import Movies from './components/Movies.jsx'
import FormSubmit from './components/FormSubmit.jsx';



function App() {

  const movies = [
    {
      id: 1,
      movieName: "test",
      isAvbiable: false,
      paragraph: "test",
      rateMovie: 10
    }
  ]

  const courses = [
    {
      id: 1,
      title: "react",
      instructor: "leon",
      price: 2200
    },
        {
      id: 2,
      title: "react",
      instructor: "leon",
      price: 2300
    },
        {
      id: 3,
      title: "react",
      instructor: "leon",
      price: 2400
    },
        {
      id: 4,
      title: "react",
      instructor: "leon",
      price: 2500
    }
    ]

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
        <DarkMode />
        <RenderListObjects />
        <FormSubmit />
        {
          courses.map(course => (
            <Courses title={course.title}
              instructor={course.instructor}
              price={course.price}
            />
          ))
        }
        {
          movies.map(movie => (
            <Movies movieName={movie.movieName}
              paragraph={movie.paragraph}
              rateMovie={movie.rateMovie}
              isAvbiable={movie.isAvbiable}
            />
          ))
        }

        
      </div>
    </div>
  );

}



export default App
