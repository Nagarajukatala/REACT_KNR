//spread operators(...)

//Array 
const students = ["Raaj", "Prince", "Samrat"]

const NewStudents = () => {
    return [...students, "Ribka"]
}
console.log("new student is", NewStudents())

//Objects
const Capitals = {Telangana: "Hyderabad", Andhrapradesh : "Amaravathi", Maharatra:"Mumbai"}
const NewCapitals = () => {
    return {...Capitals, Karnataka:"Banglore", Tamilnaadu:"Chennai"}
}

console.log("New Capitals are", NewCapitals())

//Funciton with parameeters
const products = (productname, price) =>{
    return `Product name is ${productname}, price is ${price}` 
}

console.log(products())

const FunctionTopic = () =>{
    return (
        <div>
            <h3>{products("Dell Laptop", 75000)}</h3>
            <h3>{products("Hp Laptop", 68000)}</h3>
            <h3>{NewStudents().join(" / ")}</h3>
            {/* <h3>{NewCapitals()}</h3> */}
        </div>
    )
}

export default FunctionTopic