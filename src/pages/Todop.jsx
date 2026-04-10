import React from "react";
import { useState } from "react";
import Nav from "../components/nav";
import Footer from "../components/footer";
import Todo from "../components/Todo";

export default function Todop() { 
  const [todo, settodo] = useState([]);
  const [input, setinput] = useState("");
  const [editid, seteditid] = useState(null);
  const [edittxt, setedittxt] = useState("");


  const handleAdd = () => {
    if (!input.trim()) return;
    const newtodo = {
      id: Date.now(),
      text: input.trim(),
      completed:false
    };
    setinput("");
    settodo([...todo, newtodo]);
  };
  const handleDel = (id) => {
    const uptodo = todo.filter((item) => item.id !== id);
    settodo(uptodo);
  };

  const update = (id, text) => {
    seteditid(id);
    setedittxt(text);
  };
  const hanleSave = (id) => {
    const updateedtodo = todo.map((item) =>
      item.id === id ? { ...item, text: edittxt } : item
    );
    settodo(updateedtodo);
    seteditid(null);
    setedittxt("");
  };
  const handlecancel = () => {
    seteditid(null);
  };
  
  const handletogg=(id)=>{
    const updatetodo= todo.map((item)=>
      item.id === id ? {...item,completed:!item.completed}:item
    )
    settodo(updatetodo)
  }

  
  const completedCount= todo.filter((item)=>
    item.completed
  ).length
  const totalCount = todo.length;
  return (
    <>
      <Nav />
      <h2 className="text-center mt-4 mb-4">TodoApp</h2>
      <div className="container ms-auto w-50">
        <div className="card">
          <div className="card-header text-center">
            <label className="form-label mx-2" style={{ fontSize: "20px" }}>
              Add Things to Complete ➡️
            </label>
            <input
              className="rounded"
              value={input}
              onChange={(e) => setinput(e.target.value)}
            />
            <button className="btn btn-dark mx-3" onClick={handleAdd}>
              Add
            </button>
          </div>
          <div className="card-body">
  <ul style={{ fontSize: "25px" }}>
    {todo.map((todoItem) => (
      <Todo
        key={todoItem.id}
        todo={todoItem}
        del={handleDel}
        update={update}
        edit={editid === todoItem.id}
        save={hanleSave}
        edittxt={edittxt}
        setedittxt={setedittxt}
        cancel={handlecancel}
      />
    ))}
  </ul>
</div>

        </div>

        <div className="container mt-5 mb-5 w-50">
          <div className="card shadow-sm">
            <div className="card-header">
              <h5 className="mb-0">All Todos (Display Only)</h5>
            </div>
            <div className="card-body">
              <ul className="list-group list-group-flush">
  {todo.map((item) => (
    <React.Fragment key={item.id}>
      <p
        className="list-group-item fw-bolder text-light rounded-3"
        style={{
          background: item.completed ? "green" : "gray",
          textDecoration: item.completed ? "line-through" : "none",
        }}
      >
        <input
          className="form-check-input mx-2 g-3"
          type="checkbox"
          checked={item.completed}
          onChange={() => handletogg(item.id)}
        />
        {item.text}
      </p>
    </React.Fragment>
  ))}
</ul>

<div className="text-center mt-3">
  <p>
    Completed Tasks: <strong>{completedCount}</strong> / {totalCount}
  </p>
  {totalCount > 0 && completedCount === totalCount && (
    <div className="alert alert-success mt-3">
      🎉 All tasks completed!
    </div>
  )}
</div>

            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
