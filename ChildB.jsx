import React from "react";
import { MyContext } from "./App";
import { useContext } from "react";

const ChildB =()=>{
    
    let data = useContext(MyContext)
    console.log(data)

    return(
        <>
        <h2>Child B</h2>
        Link : <a href={data}>React JS</a>
        </>
    )

}

export default ChildB;