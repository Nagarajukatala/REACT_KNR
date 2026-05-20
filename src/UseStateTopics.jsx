import { useState } from "react"

//UseState

const UseStateTopic = () =>{
    let student = "Suresh"

    const [sample, setSample] = useState("Satish")

    const studentUpdate = () => {
        setSample ("Manoj")
    }

return (
    <div>
        <h3>{sample}</h3>
        <button onClick={studentUpdate}>New Student</button>
    </div>
)
}

export default UseStateTopic