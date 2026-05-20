//States vs Variables

//var, let and const

let student ="Anil"
student="Suresh"

const nameHandler = () =>{
    student = "harish",
    console.log("new student is", student)
}

const StateTopics = () =>{
    return (
        <div>
            <h3>{student}</h3>
            <button onClick={nameHandler}>Change Name</button>
        </div>
    )
}


export default StateTopics