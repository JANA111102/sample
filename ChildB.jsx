// import React from "react";
// import { MyContext } from "./App";
// import { useContext } from "react";

// const ChildB =()=>{
    
//     let data = useContext(MyContext)
//     console.log(data)

//     return(
//         <>
//         <h2>Child B</h2>
//         Link : <a href={data}>React JS</a>
//         </>
//     )

// }

// export default ChildB;

import React from "react";
import HOC from "./HOC";

const ChildB = props =>{
    return(
        <div>
            <h2>ChildB</h2>
            <h4>Name : {props.name}</h4>
            <h4>City : {props.city}</h4>
            <h4>Pincode : {props.pincode}</h4>
        </div>
    );
};

export default HOC(ChildB);