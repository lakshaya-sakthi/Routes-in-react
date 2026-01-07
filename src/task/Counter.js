import React,{useState} from 'react'

function Counter() {
    const[count,setCount]=useState(0);
    const buttonstyle={
    padding:"10px",
    fontSize:"16px",
    cursor:"pointer",
    backgroundColor:"blue",
    color:"white",
    borderRadius:"5px",
    border:"none",
    Textcolor:"white"
    }
    const backgroundcolor={
        backgroundColor:"black",
        height:"100vh"
    }
    const h2style={
        color:"white"
    }
  return (
    <div style={backgroundcolor}>
        <button style={buttonstyle} onClick={()=>{setCount(count+1)}}>Increment</button>
        <h2 style={h2style}>Count: {count}</h2>
        <button style={buttonstyle} onClick={()=>{setCount(count-1)}}>Decrement</button>
    </div>
    
  )
}

export default Counter