import React from "react";

export default function Todo({ todo,save,cancel, del, update, edit,edittxt,setedittxt }) {
  return (
    <>
      <li className="fw-bold"  >
        {edit ? (
          <>
           
            <input type="text"
            className="rounded-3 text-start"
            value={edittxt}
            onChange={(e)=>setedittxt(e.target.value)}
            />
            <button className="btn mt-2 btn-warning mx-3" onClick={()=>save(todo.id)}>save</button>
            <button className="btn mt-2 btn-danger mx-3" onClick={()=>cancel(todo.id)}>cancel</button>
          </>
        ) : (
       <>
          {todo.text}
          <button className="btn mt-2 btn-warning " style={{marginLeft:"100px"}} onClick={() => update(todo.id, todo.text)}>update</button>
          <button className="btn mt-2 btn-danger mx-3" onClick={() => del(todo.id)}>delete</button>
        </>
        )}
     
      </li>
        
    </>
  );
}
