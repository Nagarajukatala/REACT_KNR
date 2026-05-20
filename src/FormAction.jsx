import React from 'react'

const FormAction = () => {
  
    const studentHandler = () =>{
        const name = studentData.get("StudentName")
        const email = studentData.get("StudentEmail")
        console.log({name,email})
    }
  
  
  
    return (
    <div>
        <form action={studentHandler}>
            <div>Student Name</div>
            <input type="text" name="StudentName" />

             <div>Student Email</div>
            <input type="text" name="StuedentEmail" />  <br/><br/>

            <button type='submit'>Submit Student Details</button>

            
        </form>
    </div>
  )
}

export default FormAction