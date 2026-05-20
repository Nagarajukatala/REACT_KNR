//object 
const MyDetails = {
    MyName : "Object Topics",
    MyAge: 34,
    MyHomeTown: "Hyderabad",
    MyMobileNo: 9542878847
}    
export const ObjectTopics = () =>{
    return(
        <div>
            <h3>MY Name is: {MyDetails.MyName}</h3>
            <h3>MY Age is: {MyDetails.MyAge}</h3>
            <h3>MY Home Town is: {MyDetails.MyHomeTown}</h3>
            <h3>MY Mobile No is: {MyDetails.MyMobileNo}</h3>
        </div>
    )
}