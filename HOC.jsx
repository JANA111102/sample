import React,{useState} from "react";

const HOC = WrapperComponent =>{
    return props =>{
        console.log("I Am HOC");
        return(
            <WrapperComponent
            name={props.userName}
            city="Coimbatore"
            pincode="789456"
            />
        );
    };
};

export default HOC;
