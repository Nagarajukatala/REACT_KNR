import React, { useState } from 'react'

const ControlledComponents = () => {
  
  const [Username, setUsername] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const [contact, setcontact] = useState("")

  //controlled components
  const userdataHandler = (e)=>{
    e.preventDefault()
    console.log("user details from form", Username, email, password, contact)
  }

  return (
    <div>
        <h3>Contact Form</h3>

       <form onSubmit={userdataHandler}>
         <div>User Name</div>
        <input type="text" value={Username} onChange={(event)=>setUsername(event.target.value)}/>

        <div>Email id</div>
        <input type="email" value={email} onChange={(event)=>setemail(event.target.value)}/>

        <div>Password</div>
        <input type="password" value={password} onChange={(event)=>setpassword(event.target.value)}/>

        <div>Mobile Number</div>
        <input type="number"  value={contact} onChange={(event)=>setcontact(event.target.value)}/>

      <br/>

      <button type='submit'>Submit</button>
       </form>


    </div>
  )
}

export default ControlledComponents