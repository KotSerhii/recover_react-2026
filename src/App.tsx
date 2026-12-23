import './App.css'
import CoursesTitleComponent from "./components/CoursesCmponent/CoursesComponent.tsx";
import {coursesTitleArray} from "./data/coursesTitle.ts";

function App() {

    return (
        <>
            <CoursesTitleComponent coursesTitleArray={coursesTitleArray}/>
        </>
    )
}

export default App
