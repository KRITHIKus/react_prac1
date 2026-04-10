import React, { useState } from "react";

export const Slide2 = ({ valid, setvalid}) => {
  const [pass, setpass] = useState("");
  const [error, seterror] = useState("");

  const passvalid = (p) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{8,}$/;
    return regex.test(p);
  };
  const Submit = (e) => {
    e.preventDefault();
    
    if (pass.trim() === "") {
      seterror("enter password");
      setvalid(false);
    } else if (!passvalid(pass)) {
      seterror("enter valid password");
      setvalid(false);
    } else {
      seterror("");
      setvalid(true);
    }
  };

  return (
    <div>
      <form onSubmit={Submit}>
        <input
          type="password"
          value={pass}
          onChange={(e) => setpass(e.target.value)}
        ></input>
        <button type="submit"></button>
      </form>
      {error && <p>{error}</p>}
    </div>
  );
};
export const Slide1 = () => {
  return <div>Slide1</div>;
};

export const Slide3 = () => {
  return <div>Slide3</div>;
};
