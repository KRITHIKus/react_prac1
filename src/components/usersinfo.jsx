import React, { useState } from "react";

export default function userInfo({
  info,
  isediting,
  oncancel,
  ondelete,
  onsave,
  onedit,
  changefield,
  editedData,
  sel
 
}) {
  const[name,setname]=useState("")
function selectedData(){
  setname(info.fname)
sel(name)
}
  return (
    <>

      <tr onClick={selectedData}>
        <td>{info.usn}</td>
        <td>
          {isediting ? (
            <input
              type="text"
              value={editedData.fname}
              onChange={(e) => changefield("fname", e.target.value)}
              className="form-control"
            ></input>
          ) : (
            <>
            {info.fname}{" "}
            {info.updated && (
              <span className="badge bg-success ms-2 p-2 rounded-2">Updated</span>
            )}
            </>
          )}
        </td>
        <td>
          {isediting ? (
            <select
              value={editedData.gender}
              onChange={(e) => changefield("gender", e.target.value)}
              className="form-select"
            >
              <option value="male">male</option>
              <option value="female">female</option>
            </select>
          ) : (
             <>
            {info.gender}{" "}
            {info.updated && (
              <span className="badge bg-success ms-2 p-2 rounded-2">Updated</span>
            )}
            </>
          )}
        </td>

        <td>
          {isediting ? (
            <input
              type="number"
              value={editedData.age}
              onChange={(e) => changefield("age", e.target.value)}
              className="form-control"
            ></input>
          ) : (
             <>
            {info.age}{" "}
            {info.updated && (
              <span className="badge bg-success ms-2 p-2 rounded-2">Updated</span>
            )}
            </>
          )}
        </td>
        <td>
          {isediting ? (
            <>
              <button className="btn btn-success btn-sm mx-1" onClick={onsave}>
                Save
              </button>
              <button
                className="btn btn-secondary btn-sm mx-1"
                onClick={oncancel}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                className="btn btn-warning btn-sm mx-1"
                onClick={() => onedit(info.usn)}
              >
                Update
              </button>
              <button
                className="btn btn-danger btn-sm mx-1"
                onClick={() => ondelete(info.usn)}
              >
                Delete
              </button>
            </>
          )}
        </td>
      </tr>
    </>
  );
}
