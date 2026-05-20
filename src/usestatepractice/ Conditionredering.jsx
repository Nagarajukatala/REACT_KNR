import React, { useState } from 'react'
import Firstcomp from './Firstcomp'
import Secondcomp from './Secondcomp'

const  Conditionredering = () => {
 
    const [showResult, setshowResult] = useState(true)
  
    // conditional statement
    // ternary operators
    // condition? true : false
    // short cicuit evaluation
    // condition && ""

    return (
    <div>
        {showResult? <Firstcomp/> : <Secondcomp/> }
        {showResult && "Yes this is output form true value"}
    </div>
  )
}

export default  Conditionredering