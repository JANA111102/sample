// import React from "react";
// import { MyContext } from "./App";

// const ChildA =()=>{
 
//     return(
//         <>
//         <h1>Child A</h1>
//         <MyContext.Consumer>
//             {data =>{
//                 console.log(data)
//                 return(
//                     <h4>
//                         Link : <a href={data}>React JS</a>
//                     </h4>
//                 )
//             }}
//         </MyContext.Consumer>
//         </>
//     )

// }

// export default ChildA;

import React from "react";
import HOC from "./HOC"

const ChildA = props =>{
    return(
        <div>
            <h2>ChildA</h2>
            <h4>Name : {props.name}</h4>
            <h4>City : {props.city}</h4>
            <h4>Pincode : {props.pincode}</h4>
        </div>
    )
}

export default HOC(ChildA);