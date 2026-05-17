import React from 'react'
import { Card } from './card'
import { Button } from './button'
const CourseCard = ({course}) => {
  return (
    <div>
      <Card className='bg-white shadow-lg'>
        <img src={course.image} className='w-full h-48 object-cover rounded-t-xl'/>
        <div className='p-6'>
           <h2 className='text-xl font-semibold text-gray-800 mb-3'>{course.title}</h2>
           <p className='text-gray-600 mb-4'>{course.description}</p>
           <Button>Learn More</Button>
        </div>
      </Card>
    </div>
  )
}

export default CourseCard
// w-full h-48 object-cover rounded-t-xl