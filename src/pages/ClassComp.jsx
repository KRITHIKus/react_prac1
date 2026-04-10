import React, { Component } from "react";
import axios from "axios";

export default class ClassComp extends Component {
  state = {
    users: [],
    loading: false,
    error: null,
    clicked: false,
  };

  async componentDidMount(){
      try {
          let res= await axios.get("https://dummyjson.com/products/category/smartphones?limit=8")
          this.setState({
              users:res.data.products,
              loading:false,
              clicked:false,
          })
      } catch (error) {
          this.setState({
              error:"failed",
              loading:false
          })
      }
  }
  
//   btnclick = () => {
//     this.setState(
//         (prev)=>({
//       clicked: !prev.clicked,
//       loading: true
//     })
// )
//   };

//   fetchdata = async () => {
//     try {
//       let info = await axios.get(
//         "https://dummyjson.com/products/category/smartphones?limit=8"
//       );
//       this.setState({
//         users: info.data.products,
//         loading: false,
        
//         error: null,
//       });
//     } catch (error) {
//       this.setState({
//         error: "failed",
       
//         loading: false,
//       });
//     }
//   };

  // componentDidUpdate(prevProps,prevState) {
  //   if (
  //    this.state.clicked && prevState.clicked !== this.state.clicked
  //   ) {
  //     this.fetchdata();
  //   }
  //   if(!this.state.clicked && prevState.clicked !== this.state.clicked){
  //       this.setState({
  //           users:[],
  //           loading:false
  //       })
  //   }
  // }
componentWillUnmount (){
  alert("component un-mounted")
}
  render() {
    const { users, loading, error, clicked } = this.state;

    if (loading) {
      return <h1>Loading...</h1>;
    }

    if (error) {
      return <h1>{error}</h1>;
    }

    return (
      <>
        {/* <button onClick={this.btnclick}>{clicked ? "hide data":"click"}</button> */}
        {/* {clicked && users.length > 0 ? (
          <ul>
            {users.map((u) => (
              <li key={u.id}>{u.title}</li>
            ))}
          </ul>
        ) : (
          !clicked && <h1>click btn for Data fetch </h1>
        )} */}
<ul>
        {users.map((u)=>(
<li key={u.id}>{u.title}</li>
        )
      )
        }
        </ul>
      </>
    );
  }
}

// import axios from 'axios';
// import React, { useEffect, useState } from 'react'

// export default function ClassComp() {

// const [data,setdata]=useState([]);
// const[err,seterr]=useState(null)
// const [ndata,setndata]=useState("")
// const[editid,seteditid]=useState(null)
// useEffect(()=>{
// const fetchinfo=async ()=>{
// try {
//     let info=await axios.get("https://dummyjson.com/products/category/smartphones?limit=8")
//     setdata(info.data.products)
// } catch (error) {
//     seterr(error)
// }
// }
// fetchinfo()
// },[])

// const del=(id)=>{
// setdata(data.filter((p)=>p.id!==id))
// }

// const edit=(id)=>
// {
// const seldata= data.find((p)=>p.id === id)
// setndata(seldata.title)
// seteditid(id)
// }
// const update =()=>{
// setdata(data.map((p)=>
//     p.id === editid ? {...p,title:ndata}:p
// ))
// seteditid(null)
// setndata("")
// }
// const cancel=()=>{
//     seteditid(null)
// }
//   return (
//     <>
//     <h1>Data</h1>
// <ul>
//     {data.map((p)=>(
//         <div key={p.id}>
//             {editid === p.id ? (
// <>
// <input type='text' onChange={(e)=>setndata(e.target.value) } value={ndata}></input>
// <button onClick={update}>save</button>
// <button onClick={cancel}>cancel</button>
// </>
//             ):( <> <li >{p.title}</li>
//         <button onClick={()=>edit(p.id)}>update</button>
//         <button onClick={()=>del(p)}>delete</button>
//         </>)
//              } </div>
//     )
//     )}
// </ul>
//     </>
//   )
// }
