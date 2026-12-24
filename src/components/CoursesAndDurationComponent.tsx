import type {FC} from "react";
import type {ICoursesAndDuration} from "../models/ICoursesAndDuration.ts";

type CoursesPropType = {
    coursesAndDurationArray: ICoursesAndDuration[];
}


const CoursesAndDurationComponent: FC<CoursesPropType> = ({coursesAndDurationArray}) => {
    return (
        <ul>
            {
                coursesAndDurationArray.map((value, index) => {
                    return <li key={index}>{index + 1}: {value.title}-{value.monthDuration} months</li>
                })
            }
        </ul>


);
};
export default CoursesAndDurationComponent;



