export const ArrayTopic = () => {
 //Array Topics  
const Arraycatgories = ["Array Topics", 34, false, {myhome : "Hyderabad"}]   
   
    return(
        <div>
            <h3>My Name is: {Arraycatgories[0]} </h3>
             <h3>My Name Age is: {Arraycatgories[1]}</h3>
              <h3>My Hometown is : {Arraycatgories[3].myhome}</h3>
        </div>
    )
}
