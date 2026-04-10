import axios from "axios";
import React, { useEffect, useState } from "react";

export default function S() {
  const [val, setval] = useState(0);
  const [n, setn] = useState(0);
  const [c, setc] = useState("");
  const [c1, setc1] = useState("");
  const [email, setemail] = useState("");
  const [pass, setpass] = useState("");
  const [cpass, setcpass] = useState("");
  const [erro, seterror] = useState("");
  const [statment, setstatment] = useState("");
  const [err, seterr] = useState("");
  const [editid, seteditid] = useState(null);
  const [editext, setedittxt] = useState("");

  const [data, setdata] = useState([]);
  const random = () => {
    let color = "#" + Math.floor(Math.random() * 16777215).toString(16);
    return color;
  };

  const emailVa = (email) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  };
  const passvalid = (pass) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{8,}$/;
    return regex.test(pass);
  };

  const submit = (e) => {
    e.preventDefault();
    seterror("");
    if (email === "" || pass === "") {
      seterror("enter email and password ");
    } else if (!emailVa(email)) {
      seterror("incorrect");
    } else if (!passvalid(pass)) {
      seterror("enter valid password");
    } else if (pass !== cpass) {
      seterror("passwod did not match");
    } else {
      seterror("login sucessful");
    }
  };
  const counter = () => {
    setc(random);
    setval((prev) => prev + 3);
  };

  const isprime = (n) => {
    if (n <= 1) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;

    for (let i = 2; i * i <= n / 2; i++) {
      if (n % i === 0) {
        return false;
      }
    }
    return true;
  };

  const sub = () => {
    setstatment("");
    if (val === null) {
      setstatment("enter number");
      setval("");
      return;
    }
    if (!isprime(val)) {
      setstatment("number is not prime");

      setc("");
      setval("");
    } else {
      setc("#c41717");
      setstatment("number is prime");
    }
    setval("");
  };

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/posts?limit=5");
        setdata(res.data.posts);
      } catch (error) {
        seterr("error ");
      }
    };
    fetchdata();
  }, []);

  const handleDel = (id) => {
    const filtered = data.filter((u) => u.id !== id);
    setdata(filtered);
  };

  const update = (id, title) => {
    seteditid(id);
    setedittxt(title);
  };
  const cancel = () => {
    seteditid(null);
    setedittxt("");
  };
  const handleUpdate = () => {
    const updatedata = data.map((d) =>
      d.id === editid ? { ...d, title: editext } : d
    );
    setdata(updatedata);
    seteditid(null);
    setedittxt("");
  };
  return (
    <>
      <div>{val}</div>
      <button onClick={counter}>click</button>
      <div
        style={{
          background: c,
          height: "100vh",
        }}
      ></div>
      <input
        type="number"
        value={val}
        onChange={(e) => setval(e.target.value)}
      ></input>
      <button onClick={sub}>click</button>{" "}
      {statment && <p style={{ color: "red" }}>{statment}</p>}
      <form onSubmit={submit}>
        <input
          type="email"
          onChange={(e) => setemail(e.target.value)}
          value={email}
        ></input>
        <p>{email}</p>

        <input
          type="password"
          onChange={(e) => setpass(e.target.value)}
          value={pass}
        ></input>
        <p>{pass}</p>
        <input
          type="password"
          onChange={(e) => setcpass(e.target.value)}
          value={cpass}
        ></input>
        <p>{cpass}</p>
        {erro && <p color="red">{erro}</p>}
        <button type="submit">submit</button>
      </form>
      <table border="1" style={{ width: "100%", marginBottom: "200px" }}>
        <thead >
          <tr>
            <th>id</th>
            <th>Title</th>
            <th>edit</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>
                {editid === p.id ? (
                  <input
                    type="text"
                    value={editext}
                    onChange={(e) => setedittxt(e.target.value)}
                  ></input>
                ) : (
                  p.title
                )}
              </td>
              <td>
                {editid === p.id ? (
               <>
                  <button onClick={handleUpdate}>Save</button>
                  <button onClick={cancel}>Cancel</button>
               </>
                ) : (
                  <>
                    {" "}
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => update(p.id, p.title)}
                    >
                      update
                    </button>
                    <button
                      className="btn btn-sm btn-danger "
                      onClick={() => handleDel(p.id)}
                    >
                      delete
                    </button>
                  </>
                )}{" "}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
