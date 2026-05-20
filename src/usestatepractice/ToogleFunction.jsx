import React, { useState } from "react"

const ToggleFunction = () => {
    
    const [showImage, setshowImage] = useState (false)
    return(
        <div>
            {showImage &&  <img src="img1.jpg" alt="" width={300}/> }
           
            <button onClick={()=>setshowImage(!showImage)}>{!showImage? "Show image" : "Hide image"}</button>
        </div>
    )
}

export default ToggleFunction