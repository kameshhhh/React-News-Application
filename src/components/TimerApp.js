import React, { useEffect, useState } from 'react'

function TimerApp() {
//State to Store the Seconds value
const[seconds,setSeconds] = useState(0); 

// TO Check the time is runing or not!!
const [running,setRunning]=useState(false);

//useEffect runs when running is true!

useEffect(()=>{
let timer;
//if running is ture
if(running)
{
    timer = setInterval(()=>{
setSeconds(prev=> prev+1);
    },1000);  // Each one sec it will excecute
} return()=> clearInterval(timer);


},[running]//Dependicy Array - run effect once ther running values changed

);
  return (
    <div>
<h2>TImer Application</h2>
<p>{seconds} Seconds</p>
<button onClick={()=> setRunning(true)}>Start</button>
<button onClick={()=>setSeconds(0)}>Reset</button>
<button onClick={()=> setRunning(false)}>Stop</button>

    </div>
  )
}

//c0242d9b161d4210b656c8116adb6757

//GET https://newsapi.org/v2/top-headlines?country=us&apiKey=c0242d9b161d4210b656c8116adb6757
export default TimerApp