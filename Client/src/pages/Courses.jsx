import React from "react";
import CourseCard from "@/components/ui/CourseCard";
import FSDevel from "../assets/FSDevel.jpg"
import DSA from "../assets/DSA.jpeg"
import PY from "../assets/PY.png"
import ML from "../assets/ML.png"
import AAP from "../assets/AAP.jpeg"
import UI from "../assets/UI.jpeg"
import CY from "../assets/CY.jpeg"
import AWS from "../assets/AWS.png"
import C from "../assets/C.jpeg"
import REACT from "../assets/REACT.jpg"

export const coursesJson=[
  {
    "id": 1,
    "title": "Full Stack Web Development",
    "description": "Learn HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB from scratch. Build real-world full stack projects.",
    "image":FSDevel
  },
  {
    "id": 2,
    "title": "Data Structures & Algorithms (DSA)",
    "description": "Master DSA concepts including arrays, linked lists, trees, graphs, dynamic programming, and algorithms.",
    "image":DSA
  },
  {
    "id": 3,
    "title": "Python for Beginners",
    "description": "Start your programming journey with Python. Covers variables, loops, functions, file handling, and mini projects.",
    "image":PY
  },
  {
    "id": 4,
    "title": "Machine Learning Basics",
    "description": "Introduction to machine learning models, supervised & unsupervised learning, linear regression, and practical examples.",
    "image": ML
  },
  {
    "id": 5,
    "title": "Android App Development",
    "description": "Build Android applications using Kotlin and Jetpack components. Learn UI design, APIs, Firebase integration.",
    "image":AAP
  },
  {
    "id": 6,
    "title": "UI/UX Design",
    "description": "Learn user experience principles, wireframing, prototyping, Figma, and design fundamentals.",
    "image": UI
  },
  {
    "id": 7,
    "title": "Cyber Security Essentials",
    "description": "Understand ethical hacking, networking basics, encryption, vulnerabilities, and cybersecurity best practices.",
    "image": CY
  },
  {
    "id": 8,
    "title": "Cloud Computing with AWS",
    "description": "Learn about EC2, S3, Lambda, IAM, and build cloud applications with Amazon Web Services.",
    "image": AWS
  },
  {
    "id": 9,
    "title": "C++ Programming Mastery",
    "description": "Deep dive into C++ basics, OOP concepts, STL, memory management, and competitive programming patterns.",
    "image": C
  },
  {
    "id": 10,
    "title": "React.js Complete Guide",
    "description": "Master React components, hooks, state management, routing, and building dynamic web apps.",
    "image": REACT
  }
  
]


const Courses = () => {
  return (
    <div className="bg-gray-100 pt-14">
      <div className="min-h-screen max-w-7xl mx-auto py-10">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">
            Our Courses
          </h1>
          <p className="text-center text-gray-600 mb-12">
            Explore our curated courses to boost your skills and career. Whether
            you're a beginner or an expert, we have something for everyone.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursesJson?.map((course) => (
               <CourseCard
                course={course}
                className="bg-white shadow-lg rounded-lg overflow-hidden transition-transform transform "
              >
              </CourseCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;

//   [
//   {
//     "id": 1,
//     "title": "Full Stack Web Development",
//     "description": "Learn HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB from scratch. Build real-world full stack projects.",
//     "image": "https://via.placeholder.com/300x200?text=Full+Stack+Web+Development"
//   },
//   {
//     "id": 2,
//     "title": "Data Structures & Algorithms (DSA)",
//     "description": "Master DSA concepts including arrays, linked lists, trees, graphs, dynamic programming, and algorithms.",
//     "image": "https://via.placeholder.com/300x200?text=DSA+Course"
//   },
//   {
//     "id": 3,
//     "title": "Python for Beginners",
//     "description": "Start your programming journey with Python. Covers variables, loops, functions, file handling, and mini projects.",
//     "image": "https://via.placeholder.com/300x200?text=Python+Course"
//   },
//   {
//     "id": 4,
//     "title": "Machine Learning Basics",
//     "description": "Introduction to machine learning models, supervised & unsupervised learning, linear regression, and practical examples.",
//     "image": "https://via.placeholder.com/300x200?text=Machine+Learning"
//   },
//   {
//     "id": 5,
//     "title": "Android App Development",
//     "description": "Build Android applications using Kotlin and Jetpack components. Learn UI design, APIs, Firebase integration.",
//     "image": "https://via.placeholder.com/300x200?text=Android+Development"
//   },
//   {
//     "id": 6,
//     "title": "UI/UX Design",
//     "description": "Learn user experience principles, wireframing, prototyping, Figma, and design fundamentals.",
//     "image": "https://via.placeholder.com/300x200?text=UI+UX+Design"
//   },
//   {
//     "id": 7,
//     "title": "Cyber Security Essentials",
//     "description": "Understand ethical hacking, networking basics, encryption, vulnerabilities, and cybersecurity best practices.",
//     "image": "https://via.placeholder.com/300x200?text=Cyber+Security"
//   },
//   {
//     "id": 8,
//     "title": "Cloud Computing with AWS",
//     "description": "Learn about EC2, S3, Lambda, IAM, and build cloud applications with Amazon Web Services.",
//     "image": "https://via.placeholder.com/300x200?text=AWS+Cloud"
//   },
//   {
//     "id": 9,
//     "title": "C++ Programming Mastery",
//     "description": "Deep dive into C++ basics, OOP concepts, STL, memory management, and competitive programming patterns.",
//     "image": "https://via.placeholder.com/300x200?text=C%2B%2B+Programming"
//   },
//   {
//     "id": 10,
//     "title": "React.js Complete Guide",
//     "description": "Master React components, hooks, state management, routing, and building dynamic web apps.",
//     "image": "https://via.placeholder.com/300x200?text=React+Course"
//   }
// ]