import React,{useState} from 'react'
function Theme() {
const[isdark,setIsdark]=useState(false);
const themestyle={
    backgroundColor:isdark?"black":"white",
    color:isdark?"white":"black",
    height:"100vh",
    padding:"20px",
    transition:"all 0.5s ease"
}
const buttonstyle={
    padding:"10px",
    fontSize:"16px",
    cursor:"pointer",
    backgroundColor:isdark?"grey":"lightgrey",
    borderRadius:"5px",
    border:"none"
}
  return (
    <div style={themestyle}>
        <h2>{isdark?"DARK":"LIGHT"}</h2>
        <button style={buttonstyle} onClick={()=>setIsdark(!isdark)}>Switch to {isdark?"Light Mode":"Dark Mode"}</button>
        <br/><br/>
        {/* <button style={buttonstyle} onClick={()=>{setCount(count+1)}}>Increment</button>
        <h2>Count: {count}</h2>
        <button style={buttonstyle} onClick={()=>{setCount(count-1)}}>Decrement</button> */}
    </div>
  )
}

export default Theme