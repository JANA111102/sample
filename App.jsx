import React from "react"
import { useState } from "react"


// let App =()=>{
//     console.log("App Components")
//     console.log("gdsgjrchdgsvmbc")

//     let username ="Jana"
//     let userid = 2002


//     return (
//     <>
//     <h1> User Name : {username}</h1>
//     <h1> User Id : {userid}</h1>

//         Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laborum quae, odio aperiam tempore minus ullam perspiciatis voluptas architecto minima cum consequatur alias iusto temporibus dolores nostrum obcaecati qui! Est voluptatibus sunt ipsum animi laudantium, repellat expedita odit omnis at. Facere dicta amet distinctio pariatur eos molestiae cumque nesciunt hic explicabo?<br /><br />

//         <label htmlFor="UserName">Name :</label>
//         <input type="text" id="UserName" />

//         <button type="Submit"> Submit</button>

//     </>)

// }


// export default App;


// import ChildComponent from "./ChildComponents";

// let App =()=>{
//     console.log("Hi Welcome");

//     return(
//         <>
//         <h1>ChildComponent</h1>
//         <ChildComponent name = "Jana" age ="20" course ="JD"></ChildComponent>
//         <ChildComponent name = "Veera" age ="25" course ="Jfd"></ChildComponent>
//         <ChildComponent name = "Manoj" age ="22" course ="wd"></ChildComponent>
//         <ChildComponent name = "Karthi" age ="30" course ="sd"></ChildComponent>

//         </>
//     )
// }

// import ChildComponent from"./ChildComponent";
// let App =() =>{
//   console.log("I am app component");
//   return(
//     <>
//     <h1> I am app component</h1>
//     <ChildComponent name="kumar" age="21" course="JFS"></ChildComponent>
//     <ChildComponent name="siva" age="22" course="JFS"></ChildComponent>
//     <ChildComponent name="saran" age="23" course="JFS"></ChildComponent>
//     <ChildComponent name="sam" age="24" course="JFS"></ChildComponent>
//     <ChildComponent name="ram" age="23" course="JFS"></ChildComponent>


//     </>
//   );

// };
// export  default App;


// example 2:E commerce products

// import Product from"./ChildComponent";
// let App=()=>{
//   console.log("I am app component");
//   return(
//     <>
//     <h1> Welcome to amazon offers</h1>
//     <Product
//     title="iphone 13 pro max"
//     image="https://m.media-amazon.com/images/I/618vU2qKXQL._AC_UY218_.jpg"
//     />
//     <Product
//     title="bike"
//     image="https://m.media-amazon.com/images/I/71KbOxlAYHL._AC_UL320_.jpg"
//     />
//     <Product
//     title="apple "
//     image="https://m.media-amazon.com/images/I/51pE0WOKtwL._AC_UY218_.jpg"
//     />
//     </>
//   );
// };
// export default App;

// example:3

// import Student from "./ChildComponent";

// let App = () => {
//   console.log("I am component");
//   return(
//     <>
//     <h1>I am component</h1>
//     <Student sname="kumar"
//       age="21"
//       course="JFS"
//       friend= {false}
//       frndsname= {["siva","kir","harish"]}
//       address={{
//         street: "777",
//         city: "tenkasi"
//       }}
      
//       >
      
//       </Student>

//       <Student sname="kumar"
//       age="19"
//       course="dS"
//       friend= {false}
//       frndsname= {["siva","kir","harish","mohan","mathesh"]}
//       address={{
//         street: "143",
//         city: "cbe"
//       }}>
      
//       </Student>

//       <Student sname="kir"
//       age="20"
//       course="pFS"
//       friend= {true}
//       frndsname= {["kumar","siva","harish","mohan","sanjay"]}
//       address={{
//         street: "108",
//         city: "chennai"
//       }}>
      
//       </Student>

//     </>
//   )
// };
// export default App;

// import ChildComponent from"./ChildComponent";
// let App=()=>{
//   console.log("I am App component");
//   return(
//     <>
//     <h1>I am App component</h1>
//     <ChildComponent

//     ename="kumar"
//     job="software eng"
//     experience={2}
//     >
//       <b>Hello world</b>
//       <i>Bye world</i>
//     </ChildComponent>

//         <ChildComponent

//     ename="siva"
//     job="developer"
//     sal={100000}
//     >
//       <b>Hello world</b>
//       <i>Bye world</i>
//     </ChildComponent>

//         <ChildComponent

//     ename="sanjay"
//     experience={2}
//     sal={2000000}
//     >
//       <b>Hello world</b>
//       <i>Bye world</i>
//     </ChildComponent>
//     </>
//   );
// };
// export default App;

// let App = () => {
//     console.log("I am App Component");

//     return (
//         <>
//           <h1>I am App Component</h1>
//             <section id="container" >
//             <div className="Items">Home</div>
//             <div className="Items">About</div>
//             <div className="Items">Contact</div>
//             <div className="Items">Login</div>
//           </section>
//         </>
//     );
// };

// export default App;

// ? case3: number,string,boolean

// import { useState } from "react";

// let App=()=>{
//   console.log("I am App component");

//   let[age,setAge]=useState(20);

//   let[course,setCourse]=useState("jfs");

//   let[married,SetMarried]=useState(false);

//   let[present,setPresent]=useState(false);

//   return(
//     <>
//     <h1>I am app component</h1>
//     <h3>Age: {age}</h3>
//     <button onClick={() => setAge(age-1)}>decrement</button>
//     <button onClick={() => setAge(20)}>reset</button>
//     <button onClick={() => setAge(age+1)}>increment</button>

//      <hr/>
//      <h3>course:{course}</h3>
//     <button onClick={() => setCourse("jfs")}>shortname</button>
//     <button onClick={() => setCourse("java full stack")}>fullname</button>

//     <hr />

//     <h3>married: {married ? "yes , thrice":"no ,not even once"}</h3>
//     <button onClick={() => SetMarried(true)}>yes</button>
//     <button onClick={() => SetMarried(false)}>no</button>
//     <hr />
//     <h3>present: {present ? "yes":"no"}</h3>
//     <button onClick={() => setPresent(!present)}>update status</button>
//     </>
//   );

// };


// let App =()=>{
//     console.log("Welcome")

//     let Data1={
//         Sname : "Jana",Course : "JFS",
//         Collegename : "GCE-E", City : "Erode",
//     }

//     let Data2={
//         Sname : "Manoj",Course : "JFS",
//         Collegename : "HIT", City : "CBE",
//     }

//     let [Data, setData]=useState(Data1);
//     console.log(Data)

//     return(
//         <>
//         <h1>UseState Hook</h1>
//         <button onClick={()=>setData(Data1)}>Data1</button>

//         <button onClick={()=>setData(Data2)}>Data2</button>

//         <h2>Name : {Data.Sname}</h2>
//         <h2>Course : {Data.Course}</h2>
//         <h2>Collegename : {Data.Collegename}</h2>

//         </>
//     )

// }


// let App=()=>{

//     console.log("Skill Sets")

//     let[count,setCount]=useState(20)
    
//     let PythonSkill=["Python","SQL","WEB","Django"]
//     let JavaSkill=["Java","Advance Java","SQL","WEB"]
//     let MernSkill=["SQL","WEB","Advance Java"]

//     let[Skill,setskill]=useState(JavaSkill)
// return(
//     <>

//     <h1>Select any Skills</h1>

//     <button onClick={()=>setskill(JavaSkill)}>Java</button>
//     <button onClick={()=>setskill(PythonSkill)}>Python</button>
//     <button onClick={()=>setskill(MernSkill)}>Mern</button>

//     <ul>
//         {Skill.map((x,y)=>{
//             return <li key={y}>{x}</li>
//         })}
//     </ul>

//     </>
// )


// }
import ChildComponents from "./ChildComponents";
// let App=()=>{

//     const fakeAPIData=[
//   {
//     "id": 1,
//     "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
//     "price": 109.95,
//     "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//     "category": "men's clothing",
//     "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
//     "rating": {
//       "rate": 3.9,
//       "count": 120
//     }
//   },
//   {
//     "id": 2,
//     "title": "Mens Casual Premium Slim Fit T-Shirts ",
//     "price": 22.3,
//     "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
//     "category": "men's clothing",
//     "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
//     "rating": {
//       "rate": 4.1,
//       "count": 259
//     }
//   },
//   {
//     "id": 3,
//     "title": "Mens Cotton Jacket",
//     "price": 55.99,
//     "description": "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.",
//     "category": "men's clothing",
//     "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
//     "rating": {
//       "rate": 4.7,
//       "count": 500
//     }
//   },
//   {
//     "id": 4,
//     "title": "Mens Casual Slim Fit",
//     "price": 15.99,
//     "description": "The color could be slightly different between on the screen and in practice. / Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.",
//     "category": "men's clothing",
//     "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
//     "rating": {
//       "rate": 2.1,
//       "count": 430
//     }
//   },
//   {
//     "id": 5,
//     "title": "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
//     "price": 695,
//     "description": "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl. Wear facing inward to be bestowed with love and abundance, or outward for protection.",
//     "category": "jewelery",
//     "image": "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
//     "rating": {
//       "rate": 4.6,
//       "count": 400
//     }
//   },
//   {
//     "id": 6,
//     "title": "Solid Gold Petite Micropave ",
//     "price": 168,
//     "description": "Satisfaction Guaranteed. Return or exchange any order within 30 days.Designed and sold by Hafeez Center in the United States. Satisfaction Guaranteed. Return or exchange any order within 30 days.",
//     "category": "jewelery",
//     "image": "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png",
//     "rating": {
//       "rate": 3.9,
//       "count": 70
//     }
//   },
//   {
//     "id": 7,
//     "title": "White Gold Plated Princess",
//     "price": 9.99,
//     "description": "Classic Created Wedding Engagement Solitaire Diamond Promise Ring for Her. Gifts to spoil your love more for Engagement, Wedding, Anniversary, Valentine's Day...",
//     "category": "jewelery",
//     "image": "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png",
//     "rating": {
//       "rate": 3,
//       "count": 400
//     }
//   },
//   {
//     "id": 8,
//     "title": "Pierced Owl Rose Gold Plated Stainless Steel Double",
//     "price": 10.99,
//     "description": "Rose Gold Plated Double Flared Tunnel Plug Earrings. Made of 316L Stainless Steel",
//     "category": "jewelery",
//     "image": "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png",
//     "rating": {
//       "rate": 1.9,
//       "count": 100
//     }
//   },
//   {
//     "id": 9,
//     "title": "WD 2TB Elements Portable External Hard Drive - USB 3.0 ",
//     "price": 64,
//     "description": "USB 3.0 and USB 2.0 Compatibility Fast data transfers Improve PC Performance High Capacity; Compatibility Formatted NTFS for Windows 10, Windows 8.1, Windows 7; Reformatting may be required for other operating systems; Compatibility may vary depending on user’s hardware configuration and operating system",
//     "category": "electronics",
//     "image": "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png",
//     "rating": {
//       "rate": 3.3,
//       "count": 203
//     }
//   },
//   {
//     "id": 10,
//     "title": "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s",
//     "price": 109,
//     "description": "Easy upgrade for faster boot up, shutdown, application load and response (As compared to 5400 RPM SATA 2.5” hard drive; Based on published specifications and internal benchmarking tests using PCMark vantage scores) Boosts burst write performance, making it ideal for typical PC workloads The perfect balance of performance and reliability Read/write speeds of up to 535MB/s/450MB/s (Based on internal testing; Performance may vary depending upon drive capacity, host device, OS and application.)",
//     "category": "electronics",
//     "image": "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png",
//     "rating": {
//       "rate": 2.9,
//       "count": 470
//     }
//   },
//   {
//     "id": 11,
//     "title": "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5",
//     "price": 109,
//     "description": "3D NAND flash are applied to deliver high transfer speeds Remarkable transfer speeds that enable faster bootup and improved overall system performance. The advanced SLC Cache Technology allows performance boost and longer lifespan 7mm slim design suitable for Ultrabooks and Ultra-slim notebooks. Supports TRIM command, Garbage Collection technology, RAID, and ECC (Error Checking & Correction) to provide the optimized performance and enhanced reliability.",
//     "category": "electronics",
//     "image": "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_t.png",
//     "rating": {
//       "rate": 4.8,
//       "count": 319
//     }
//   },
//   {
//     "id": 12,
//     "title": "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive",
//     "price": 114,
//     "description": "Expand your PS4 gaming experience, Play anywhere Fast and easy, setup Sleek design with high capacity, 3-year manufacturer's limited warranty",
//     "category": "electronics",
//     "image": "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png",
//     "rating": {
//       "rate": 4.8,
//       "count": 400
//     }
//   },
//   {
//     "id": 13,
//     "title": "Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin",
//     "price": 599,
//     "description": "21. 5 inches Full HD (1920 x 1080) widescreen IPS display And Radeon free Sync technology. No compatibility for VESA Mount Refresh Rate: 75Hz - Using HDMI port Zero-frame design | ultra-thin | 4ms response time | IPS panel Aspect ratio - 16: 9. Color Supported - 16. 7 million colors. Brightness - 250 nit Tilt angle -5 degree to 15 degree. Horizontal viewing angle-178 degree. Vertical viewing angle-178 degree 75 hertz",
//     "category": "electronics",
//     "image": "https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_t.png",
//     "rating": {
//       "rate": 2.9,
//       "count": 250
//     }
//   },
//   {
//     "id": 14,
//     "title": "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor (LC49HG90DMNXZA) – Super Ultrawide Screen QLED ",
//     "price": 999.99,
//     "description": "49 INCH SUPER ULTRAWIDE 32:9 CURVED GAMING MONITOR with dual 27 inch screen side by side QUANTUM DOT (QLED) TECHNOLOGY, HDR support and factory calibration provides stunningly realistic and accurate color and contrast 144HZ HIGH REFRESH RATE and 1ms ultra fast response time work to eliminate motion blur, ghosting, and reduce input lag",
//     "category": "electronics",
//     "image": "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_t.png",
//     "rating": {
//       "rate": 2.2,
//       "count": 140
//     }
//   },
//   {
//     "id": 15,
//     "title": "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
//     "price": 56.99,
//     "description": "Note:The Jackets is US standard size, Please choose size as your usual wear Material: 100% Polyester; Detachable Liner Fabric: Warm Fleece. Detachable Functional Liner: Skin Friendly, Lightweigt and Warm.Stand Collar Liner jacket, keep you warm in cold weather. Zippered Pockets: 2 Zippered Hand Pockets, 2 Zippered Pockets on Chest (enough to keep cards or keys)and 1 Hidden Pocket Inside.Zippered Hand Pockets and Hidden Pocket keep your things secure. Humanized Design: Adjustable and Detachable Hood and Adjustable cuff to prevent the wind and water,for a comfortable fit. 3 in 1 Detachable Design provide more convenience, you can separate the coat and inner as needed, or wear it together. It is suitable for different season and help you adapt to different climates",
//     "category": "women's clothing",
//     "image": "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png",
//     "rating": {
//       "rate": 2.6,
//       "count": 235
//     }
//   },
//   {
//     "id": 16,
//     "title": "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket",
//     "price": 29.95,
//     "description": "100% POLYURETHANE(shell) 100% POLYESTER(lining) 75% POLYESTER 25% COTTON (SWEATER), Faux leather material for style and comfort / 2 pockets of front, 2-For-One Hooded denim style faux leather jacket, Button detail on waist / Detail stitching at sides, HAND WASH ONLY / DO NOT BLEACH / LINE DRY / DO NOT IRON",
//     "category": "women's clothing",
//     "image": "https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_t.png",
//     "rating": {
//       "rate": 2.9,
//       "count": 340
//     }
//   },
//   {
//     "id": 17,
//     "title": "Rain Jacket Women Windbreaker Striped Climbing Raincoats",
//     "price": 39.99,
//     "description": "Lightweight perfet for trip or casual wear---Long sleeve with hooded, adjustable drawstring waist design. Button and zipper front closure raincoat, fully stripes Lined and The Raincoat has 2 side pockets are a good size to hold all kinds of things, it covers the hips, and the hood is generous but doesn't overdo it.Attached Cotton Lined Hood with Adjustable Drawstrings give it a real styled look.",
//     "category": "women's clothing",
//     "image": "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2t.png",
//     "rating": {
//       "rate": 3.8,
//       "count": 679
//     }
//   },
//   {
//     "id": 18,
//     "title": "MBJ Women's Solid Short Sleeve Boat Neck V ",
//     "price": 9.85,
//     "description": "95% RAYON 5% SPANDEX, Made in USA or Imported, Do Not Bleach, Lightweight fabric with great stretch for comfort, Ribbed on sleeves and neckline / Double stitching on bottom hem",
//     "category": "women's clothing",
//     "image": "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_t.png",
//     "rating": {
//       "rate": 4.7,
//       "count": 130
//     }
//   },
//   {
//     "id": 19,
//     "title": "Opna Women's Short Sleeve Moisture",
//     "price": 7.95,
//     "description": "100% Polyester, Machine wash, 100% cationic polyester interlock, Machine Wash & Pre Shrunk for a Great Fit, Lightweight, roomy and highly breathable with moisture wicking fabric which helps to keep moisture away, Soft Lightweight Fabric with comfortable V-neck collar and a slimmer fit, delivers a sleek, more feminine silhouette and Added Comfort",
//     "category": "women's clothing",
//     "image": "https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_t.png",
//     "rating": {
//       "rate": 4.5,
//       "count": 146
//     }
//   },
//   {
//     "id": 20,
//     "title": "DANVOUY Womens T Shirt Casual Cotton Short",
//     "price": 12.99,
//     "description": "95%Cotton,5%Spandex, Features: Casual, Short Sleeve, Letter Print,V-Neck,Fashion Tees, The fabric is soft and has some stretch., Occasion: Casual/Office/Beach/School/Home/Street. Season: Spring,Summer,Autumn,Winter.",
//     "category": "women's clothing",
//     "image": "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png",
//     "rating": {
//       "rate": 3.6,
//       "count": 145
//     }
//   }
// ];

// console.log(fakeAPIData);

//     let [data,setData]=useState(fakeAPIData);
//     console.log(data);
//     return(
//         <>
//         <center>
//             <h1>Welcome to Fake Clothing Store.</h1>
//             <button onClick={()=> setData(fakeAPIData)}>All Products</button>
            
//             <button onClick={()=>{
//               let filteredData= fakeAPIData.filter((val,ind)=>{
//                 return val.category =="men's clothing";
//               });
//               console.log(filteredData)
//               setData(filteredData);
//             }}>Men's Clothing</button>

//             <button onClick={()=>{
//               let filteredData= fakeAPIData.filter(val => val.category =="women's clothing"
//               );
//                 console.log(filteredData)
//                 setData(filteredData);
//             }}>Womens Clothing</button>

//             <button onClick={()=>{
//               let filteredData= fakeAPIData.filter(val => val.category =="electronics"
//               );
//                 console.log(filteredData)
//                 setData(filteredData);
//             }}>Electronics</button>

//             <button onClick={()=>{
//               let filteredData= fakeAPIData.filter(val => val.category =="jewelery"
//               );
//                 console.log(filteredData)
//                 setData(filteredData);
//             }}>Jewelery</button>
//         </center>
//         <section
//             style={{
//                 display : "flex",
//                 flexWrap : "wrap",
//                 gap : "10px",
//                 justifyContent : "center",
//                 alignItem : "center",
//             }}
//         >
//         {data.map((val,ind) => {
//           return<ChildComponents product={val}/>
//         })}
//         </section>
//         </>
//     )
// }

// import { createContext } from "react";

// export let MyContext = createContext();

// import ChildA from "./ChildA";
// import ChildB from "./ChildB";

// let App =()=>{
//   console.log("I am Context API")

//   return(
//     <>
//     <h1>
//       <b>I am Context API</b>
//     </h1>
//     <MyContext.Provider value={"http://react.dev/"}>
//         <ChildA/>
//         <ChildB/>
//     </MyContext.Provider>
//     </>
//   )

// }

import ChildA from "./ChildA"
import ChildB from "./ChildB"

// const App =()=>{
//     return (
//         <>
//         <h1>App Component</h1>
//         <ChildA userName = "Janarthanan"/>
//         <ChildA userName = "Janarthanan Balasundaramoorthy"/>
//         </>
//     );
// };

// function App(){
//   return(
//     <>
//     <h1>App Component</h1>
//     <ChildA/>
//     <ChildB/>
//     </>
//   )
// }



// let App=()=>{

//   let [name ,setName]=useState("");
//   const [email , setEmail]=useState("");
//   const [contactNo , setContactNo]=useState("");

//   let handleSubmit =(e)=>{
//     e.preventDefault();
//     console.log("Form Submited");

//     console.log(name);
//     console.log(email);
//     console.log(contactNo);

//   };

// return(
//   <>

//   <h3>Registeration Form </h3>

//   <form onSubmit={handleSubmit}>
//     <label> Name :</label>
//     <input type="text" value={name} 
//     onChange={(e)=>{
//       console.log(e.target.value);
//       setName(e.target.value);
//     }}
//     /><br/><br/>
//     <label> Email :</label>
//     <input type="email" value={email} 
//     onChange={(e)=>{
//       console.log(e.target.value);
//       setEmail(e.target.value);
//     }}
//     /><br/><br/>
//     <label> Contact No :</label>
//     <input type="tel" value={contactNo} 
//     onChange={(e)=>{
//       console.log(e.target.value);
//       setContactNo(e.target.value);
//     }}
//     />
//     <br/><br/>
//     <button type="Submit">Submit</button>

//   </form>

//   </>
// )

// };


let App =()=>{

let[num1 , setNum]=useState("");
let[num2 , setNum2]=useState("");
let[num3 , setNum3]=useState("");
let[num4 , setNum4]=useState("");
let[num5 , setNum5]=useState("");
let handleSubmit =(e)=>{
  e.preventDefault();
  console.log("Form Submited");
  
  console.log(total);
  
};

let n1=Number(num1);
let n2=Number(num2);
let n3=Number(num3);
let n4=Number(num4);
let n5=Number(num5);

let [total,settotal]=useState();

return(
  <>
  
  <h2>Sum of 5 Numbers</h2>

  <form onSubmit={handleSubmit}>
  <label> Number 1 :</label>
     <input type="number" value={num1} 
      onChange={(e)=>{
      console.log(e.target.value);
      setNum(e.target.value);
    }}
    /><br/><br/>
  <label> Number 2 :</label>
    <input type="number" 
      onChange={(e)=>{
      console.log(e.target.value);
      setNum2(e.target.value);
    }}
    /><br/><br/>  
  <label> Number 3 :</label>
    <input type="number" 
      onChange={(e)=>{
      console.log(e.target.value);
      setNum3(e.target.value);
   }}
   /><br/><br/>
  <label> Number 4 :</label>
   <input type="number" 
      onChange={(e)=>{
      console.log(e.target.value);
      setNum4(e.target.value);
  }}
  /><br/><br/>
<label> Number 5 :</label>
  <input type="number"
      onChange={(e)=>{
      console.log(e.target.value);
      setNum5(e.target.value);
 }}
 /><br/><br/>

<button type="submit" onClick={()=>{
  setTotal(num1+num2+num3+num4+num5);
}}>Total</button>
<h6>()=>{setTotal(n1+n2+n3+n4+n5)}</h6>

  </form>


  </>
)


};






export default App;