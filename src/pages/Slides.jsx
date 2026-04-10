import React, { useState } from 'react'
import{ Slide1,Slide2,Slide3} from '../components/Slide'

export default function Slides() {
    const [index,setindex]=useState(0)
    const [valid,setvalid]=useState(false)
    const Slides=[
        <Slide1 />,
        <Slide2  valid={valid} setvalid={setvalid}/>,
        <Slide3  />
    ]

    const next = ()=>{
       // if(index === 1 && !valid) return
        if(index< Slides.length-1)setindex(index+1)
    }
const prev=()=>{
   // if(index ===1 && !valid) return
    if(index>0)setindex(index-1)
}

  return (
    <>
    <div>
        {Slides[index]}
    </div>
    <button disabled={(index===1 && !valid) || index===2 } onClick={next}>next</button>
    <button disabled = {index===0} onClick={prev}>back</button>


    </>
  )
}
