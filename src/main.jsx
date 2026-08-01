// import React from "react";
// import ReactDOM from "react-dom/client";

// const element = <h1>Hello coder Army</h1>;

// // JSX:-JS expression liksakte ho :- expression vo hote vo koi output lage de ya resilt produce kare 
// // JSX:statement (unko app ni likte)  // ye x=2 ni aata hai exprssion mai 
// // let obj={name:"rohit". age:12}  // object mai ni smajata 
// // {} curly koi value accpet kara ya string array , number 
// // obj.name ko accpet karlega 


// function Greet(props){
//   return <h2>Ram Ram bhaiya {props.name }</h2>
// }

// const element2=<Greet name="Anand"/>;  // function/component call
// // Greer("name")
// // in this <Greet name="Anand"/>
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(element2);



import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Counter from "../Componets/Counter";

const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>)