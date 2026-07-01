import React,{useState} from "react";

// const HOC = WrapperComponent =>{
//     return props =>{
//         console.log("I Am HOC");
//         return(
//             <WrapperComponent
//             name={props.userName}
//             city="Coimbatore"
//             pincode="789456"
//             />
//         );
//     };
// };

const HOC =(WrappedComponent, initialValues)=>{
    return function EnhancedComponent(){
        const [count, setCount] = useState(initialValues);

        const increment =()=> {setCount(count +1)};

        const decrement =()=> {setCount(count -1)};
        const reset =()=> {setCount(0)};
        return(
            <WrappedComponent 
            count ={count}
            increment ={increment}
            decrement = {decrement}
            reset ={reset}
            />
        )
    };
};



export default HOC;
