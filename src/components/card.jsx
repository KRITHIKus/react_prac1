import React, { useState } from "react";
import Buttons from "./Buttons";

const Card = ( {course }) => {

  const [count,setcount]=useState(1);

  const inc = ()=>{
    setcount(prev=> prev+1)
  }
  const dec = ()=>{
    if(count>1)setcount((prev)=> prev-1)
  }
  return (
    
     
        <div className="card mt-5 mb-5" style={{width:"14rem",marginLeft:"22px"}} key={course.id}>
          <div className="card-header">
            <img 
            className="img-fluid object-fit-cover" 
            style={{height:"100px",objectFit:"cover"}}
            src={course.img} />
          </div>
          <div className="card-body">
            <h1>{course.desc}</h1>

            <div>
              <h3>{count}</h3>
              <Buttons fun={inc} >inc</Buttons>
              <Buttons fun={dec}>dec</Buttons>
            </div>
          </div>
        </div>
     
    
  );
};

export default Card;
