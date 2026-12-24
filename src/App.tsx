import './App.css'
import CoursesAndDurationComponent from "./components/CoursesAndDurationComponent.tsx";
import {coursesAndDurationArray} from "./data/CoursesAndDuration.ts";

function App() {

  return (
    <>

        <CoursesAndDurationComponent coursesAndDurationArray={coursesAndDurationArray}/>

    </>
  )
}

export default App
