import type {FC} from "react";

type CoursesTitlePropType = {
    coursesTitleArray: string[];
}

const CoursesTitleComponent: FC<CoursesTitlePropType> = ({coursesTitleArray}) => {
    return (
        <>
            {
                coursesTitleArray.map((course, index) => (
                    <div>
                        {index+1} - {course};
                    </div>
                ))
            }
        </>
    );
};

export default CoursesTitleComponent;
