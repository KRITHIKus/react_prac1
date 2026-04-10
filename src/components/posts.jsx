import React from 'react';

export default function Posts({ Pinfo }) {
   const { reactions} = Pinfo;
const {likes,dislikes}=reactions
  return (
    <div className="card shadow-lg border-1 w-100">
      <div className="card-body d-flex flex-column">
        
        <h5 className="card-title text-primary fw-bold">{Pinfo.title}</h5>
        <p className="card-text text-dark">{Pinfo.body}</p>
        <p className='text-success fw-bold'>Likes Count: {likes}</p>
        <p className='text-danger fw-bold'>Dislikes Count: {dislikes}</p>
        <button className="btn btn-outline-primary mt-auto">Read More</button>
      </div>
    </div>
  );
}
