import styles from "./Counter.module.css"
import { useState } from "react";
const Counter=()=>{

const[count,setCount]=useState(0);

function incrementNumber(){
    if(count<10){
        setCount(count+1);
    }
}
function decrementNumber(){
     if(count>0){
        setCount(count-1);
     }
}

return (
    <div className={styles.main}>
        <h1>{count}</h1>
        <button className={styles.button} onClick={incrementNumber}>Increment</button>
        <button className={styles.button} onClick={decrementNumber}>Decrement</button>
    </div>
)
}

export default Counter;