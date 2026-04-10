import React, { useState } from 'react';

export default function Sbar({ rolesub }) {
  const [input, setinput] = useState("");

  const role = () => {
    if (rolesub) {
      rolesub(input);
    }
  };

  return (
    <>
      <div className="mb-3">
        <select
          value={input}
          onChange={(e) => setinput(e.target.value)}
          className="form-select w-auto d-inline"
        >
          <option value="">Select Role</option>
          <option value="guest">Guest</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn btn-danger ms-3" onClick={role}>
          Enter
        </button>
      </div>
    </>
  );
}
