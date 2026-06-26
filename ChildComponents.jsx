import { Children } from "react";

// let ChildComponent =props =>{
//     console.log("I am ChildComponent");
//     console.log(props);
//     console.log(props.name);

//     return(
//         <>

//         <h2> I am child component</h2>
//         <h3>name: {props.name}</h3>
//         <h3>age: {props.age}</h3>
//         <h3>course:{props.course}</h3>
//         </>
//     );
// };
// export default ChildComponent;

//example:
//  let Product =props =>{
//      console.log("I am Product");
//      console.log(props);
    
//      return(
//          <>
//          <h2> I am product</h2>
//          <img src={props.image} alt="" height="300px"/>
//          <p>Title: {props.title}</p>
//          </>
//      );
//     };
//     export default Product;


// let Student= props => {
//     console.log("I am component");
//     console.log(props);
//     return (
//         <>
//         <h2>I am Student</h2>
//         <h2>sname:{props.sname}</h2>
//         <h2>age:{props.age}</h2>
//         <h2>course:{props.course}</h2>
//         <h3>friend:{props.friend ? "yes":"no"}</h3>
//         <h3>frndsname:{props.frndsname}</h3>
//         <h4>frndsname: {props.frndsname.join(" , ")}</h4>
//         <h4>
//             frndsname :
//             <ul>
//                 {props.frndsname.map((val,ind) => {
//                     console.log(val);
//                     return <li key={ind}>{val}</li>;
//                 })}
//             </ul>
//         </h4>
//         <h4>street:{props.street}</h4>
//         <h4>city:{props.city}</h4>
//         </>
//     );
// };
// export default Student;

// let ChildComponent=({
//     ename="not mentioned",
//     job="yet to decide",
//     experience="fresher",
//     sal=0,
//     Children,
// })=>{
//     console.log("I am ChildComponent");
//     console.log(ename);
//     console.log(job);
//     console.log(experience);
//     console.log(sal);

//     return(
//         <>
//         <h2>Employee Details</h2>
//         {Children}

//         <h3>Ename: {ename}</h3>
//         <h3> Job:{job}</h3>
//         <h3>Experience:{experience}</h3>;
//         <h3>Salary:{sal}</h3>
//         </>
//     );

// };

let Childcomponents=({product})=>{
    return(
        <article
                style={{
                    border : "0.9px solid Black",
                    background : "Brown",
                    height : "400px",
                    width : "300px",
                    display : "flex",
                    justifyContent : "center",
                    alignItems : "center",
                    flexDirection : "column",
                }}
        >
            <img src={product.image} alt="img" height="70%" width="70%"/>
            <h4>Title: {product.title.slice(0,30)}...</h4>
            <h4>Category: {product.category}</h4>
        </article>
    );


}







export default Childcomponents;