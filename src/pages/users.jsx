import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Userinfo from "../components/usersinfo";
import { ShimmerTable } from "react-shimmer-effects";
import Navbar from "../components/nav"
import Footer from "../components/footer";
import { ThemeContext } from "../components/context/ThemeContext";
export default function Users() {
  const [users, setusers] = useState([]);
  const [genderfil, setgenderfil] = useState("all");
  const [minage, setminage] = useState("");
  const [maxage, setmaxage] = useState("");
  const [loading, setloading] = useState(true);
  const[userName,setuserName]=useState("")
  const[editid,seteditid]=useState(null)
  const[editedData,seteditedData]=useState({})
const [d,setd,]=useState("")
const {dark,toggleTheme}=useContext(ThemeContext)

  useEffect(async () => {
  try{

  let res= await fetch("https://dummyjson.com/users?limit=15")
      let data=await res.json()
        const info = data.users.map((user) => ({
          usn: user.id,
          fname: user.firstName,
          gender: user.gender,
          age: user.age,
          updated:false
        }));
        setusers(info);
        setloading(false);
        console.log("re-rendering")
        
      
    }
      catch(err){  alert("Error in Fetching user Data , Error :" + err)};
    setloading(false);
  }, []);

  const filteruser = users.filter((user) => {
    const gendermatches = genderfil === "all" || user.gender === genderfil;

    const agematches =
      (minage === "" || user.age >= parseInt(minage)) &&
      (maxage === "" || user.age <= parseInt(maxage));

      const namematch= user.fname.toLowerCase().includes(userName.toLowerCase())

    return gendermatches && agematches && namematch;
  });

const onedit=(id)=>{
  const user= users.find((uid)=>uid.usn===id)
  seteditid(id);
  seteditedData({...user})

}
const changefield=((filed,value)=>{
  seteditedData((prev)=>({...prev,[filed]:value}))
  console.log(filed,value)
})
const onsave=()=>{
  setusers((prev)=>
  prev.map((user)=>
  user.usn === editid ? {...user,...editedData,updated:true}:user
  ));
  seteditid(null);
  seteditedData({});
}
const oncancel=()=>{
  seteditid(null)
  seteditedData({})
}
const ondelete=(id)=>{
setusers((prev)=>prev.filter((user)=>user.usn !== id))
}

function sele(val){
  setd(val)
 
}


  return (
    <>
    <Navbar />
    <div style={{
      backgroundColor: dark ? '#333' : '#f4f4f4',
     color: dark ? '#fff' : '#000',
      minHeight: '100vh',
      padding: '2rem'
    }}>
      <button className="btn rounded-2 "
      style={{background: dark ? '#f4f4f4' : '#333' ,
        color:dark ? '#333' : '#f4f4f4'
      }}
      onClick={toggleTheme}> 
        Toggle Theme
      </button>
      <div className="container mt-5">
        <div className="mb-3">
          <label htmlFor="genderfil" className="form-label fw-bold">
            filter by gender:
          </label>
          <select 
          className="mx-3 rounded "
            id="genderfil"
            value={genderfil}
            onChange={(e) => setgenderfil(e.target.value)}
          >
            <option value="all">All</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div className="mb-3 ">
          <label className="form-label fw-bold">filter by age: </label>
          <input
            type="number"
            placeholder="Min age"
            value={minage}
            onChange={(e) => setminage(e.target.value)}
            className="mx-3 rounded text-center"
          />
          <input
            type="number"
            placeholder="Max age"
            value={maxage}
            onChange={(e) => setmaxage(e.target.value)}
            className="rounded text-center "
          />
          <input
          type="text"
          placeholder="Enter Name"
          value={userName}
          onChange={(e)=>setuserName(e.target.value)}
           className="rounded text-center mx-3"
          ></input> 
        </div>
      </div>

      <h1>Selected Name:{d} </h1>
      <div className="table-responsive rounded shadow-sm p-3" 
      style={{
      backgroundColor: dark ? '#333' : '#f4f4f4',
     color: dark ? '#fff' : '#000',
      minHeight: '100vh',
      padding: '2rem'
    }}
      >
        {loading ? (
          <ShimmerTable row={5} col={4} />
        ) : filteruser.length === 0 ? (
          <div className="text-center text-danger fw-bold py-3">
            No users found.
          </div>
        ) : (
          <table className="table table-bordered table-striped align-middle text-center mb-0 w-75 mx-auto ">
            <thead>
              <tr>
                <th scope="col">Id</th>
                <th scope="col">Users</th>
                <th scope="col">Age</th>
                <th scope="col">Gender</th>
                <th scope="col">Edit Data</th>
              </tr>
            </thead>
            <tbody>
              {filteruser.map((user) => (
               
                <Userinfo key={user.usn} info={user} 

                isediting={editid === user.usn} 
                editedData={editedData}
                oncancel={oncancel}
                ondelete={ondelete}
                onsave={onsave}
                onedit={onedit}
                changefield={changefield}
sel={sele}

                
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
      </div>
      <Footer/>

    </>
  );
}
