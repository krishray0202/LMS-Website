import React from 'react'
// import { Button } from './components/ui/button'
import Navbar from './components/ui/Navbar'
import Hero from './components/ui/Hero'
import {createBrowserRouter,RouterProvider,} from 'react-router-dom'
import Courses from './pages/Courses'
import Home from './pages/Home'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import Footer from './components/ui/Footer'
import Profile from './pages/Profile'
import Admin from './pages/admin/Admin'
import Dashboard from './pages/admin/Dashboard'
import Course from './pages/admin/Course'
import CreateCourse from './pages/admin/CreateCourse'
import UpdateCourse from './pages/admin/UpdateCourse'
const router=createBrowserRouter([
  {
    path: "/",
    element: <><Navbar/><Home/></>
  },
  {
    path: "/signup",
    element: <><Navbar/><Signup /></>
  },
  {
    path: "/login",
    element: <><Navbar/><Login /></>
  },
  {
    path:"/courses",
    element: <><Navbar/><Courses/></>
  },
  {
    path:"/profile",
    element: <><Navbar/><Profile/></>
  },
  {
     path: "/admin",
     element: <><Navbar/><Admin/></>,
     children: [
       {
         path: "dashboard",
         element: <Dashboard/>
       },
       {
         path: "course",
         element: <Course/>
       },
       {
         path: "course/create",
         element: <CreateCourse/>
       },
       {
         path: "course/:courseId",
         element: <UpdateCourse/>
       },
      //  {
      //    path: "course/:courseId/lecture",
      //    element: <CreateLecture/>
      //  },
      //  {
      //    path: "course/:courseId/lecture/:lectureId",
      //    element: <EditLecture/>
      //  },
     ]
   },
])

const App = () => {
  return (
    <>
       <RouterProvider router={router}/>
       <Footer/>
    </>
  )
}

export default App

