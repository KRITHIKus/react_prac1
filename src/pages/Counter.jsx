
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { inc,dec,res, incby } from '../Redux/Slice';

function Counter() {
  const[info,setinfo]=useState("")
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);

  const sendata=(e)=>{
    setinfo(e.target.value)

  }


  return (
    <div className="App">
      <h1> Counter</h1>
      <div>
        <button onClick={() => dispatch(dec())}>Decrement</button>
        <span> {count} </span>
        <button onClick={() => dispatch(inc())}>Increment</button>
      </div>
      <div>
        <button onClick={() => dispatch(res())}>reset </button>
      </div>
      <div> 
        <input type='number' onChange={sendata} value={info}></input>

        <button onClick={() => dispatch(incby(Number(info)))}>incby </button>
      </div>
    </div>
  );
}

export default Counter;
