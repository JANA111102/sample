import React from "react";
import { MyContext } from "./App";

const ChildA =()=>{
 
    return(
        <>
        <h1>Child A</h1>
        <MyContext.Consumer>
            {data =>{
                console.log(data)
                return(
                    <h4>
                        Link : <a href={data}>React JS</a>
                    </h4>
                )
            }}
        </MyContext.Consumer>
        </>
    )

}

export default ChildA;