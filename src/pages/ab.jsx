import React, { useState } from 'react'

export default function AB() {
const [res,setres]=useState(false)
const [val,setval]=useState(0)
    const arm =(n)=>{
let  temp=n
let  count=0
while(temp>0){
    temp=Math.floor(temp/10)
    count++
}
temp=n;
let sum=0

while(temp>0){
    let power=1;
    let digit=temp%10
    for(let i =0;i<count;i++){
        power*=digit
    }
    sum+=power
    temp=Math.floor(temp/10)
}
return sum===n
    }

    let sub=(n)=>{
      
setres(arm(Number(val)))

    }
  return (
    <>
    {res === true ? ( <p style={{color:"green",background:"black",width:"250px"}}>{val} is armstrong number</p>):(<p style={{color:"red",background:"black",width:"250px"}}>{val} is not a armstrong number </p>)}
    <input type='number' onChange={(e)=>setval(e.target.value)} ></input>
    <button onClick={sub}>Click</button>
    </>
  )
}
