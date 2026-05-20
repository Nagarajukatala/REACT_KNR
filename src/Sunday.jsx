import React from 'react'
import { Monday } from './Monday'

//varible types = var, let, const

const myname = "My Name is Variables"

const StudentName = "React JS"

const Sunday = () => {
  return (
    <div>
        <h3>{myname}</h3>
        <Monday stname = {StudentName}/>
    </div>
  )
}

export default Sunday
