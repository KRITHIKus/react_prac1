import React, { useState } from "react";

export default function userComp() {
  let [pass, setpass] = useState("");
  let [pass2, setpass2] = useState("");

  const Pass1 = (e) => {
    setpass(e.target.value);
    console.log(pass);
  };
  const Pass2 = (e) => {
    setpass2(e.target.value);
    console.log(pass2);
  };

  return (
    <>
      <input
        type="password"
        value={pass}
        onChange={Pass1}
        placeholder="enter Password"
      ></input>
      
      <input type="Password"  placeholder="enter Password" value={pass2} onChange={Pass2}></input>

   
    </>
  );
}

export function second (){
    return(<>
         <div className=''>
<input type=' text' placeholder='Enter Name'  >

</input>
<input type=' number' placeholder='Enter Age'></input>
 </div>
    </>)

}