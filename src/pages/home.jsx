import React, { useEffect, useState } from "react";
import Card from "../components/card";
import s1 from "../assets/s.jpg";
import Nav from "../components/nav";
import Table from "../components/Table";
import Sbar from "../components/sbar";
import Cart from "../components/cart";
import Footer from "../components/footer";




const Home = () => {
  const [courses, setcourses] = useState([]);
  const [view, setview] = useState("card");
  const [quantities,setquantities]=useState({})
  const [role, setrole] = useState("");
  const [sortorder,setsortorder]=useState("")
  useEffect(() => {
    fetch("https://dummyjson.com/products/category/smartphones?limit=8")
      .then((res) => res.json())
      .then((data) => {
        const info = data.products.map((item) => ({
          id: item.id,
          desc: item.title,
          img: item.images[0],
          price:item.price
        }));   
        const initialqty={};
        info.forEach((item)=>{
          initialqty[item.id]=1
        })
        setcourses(info);
        setquantities(initialqty)
      })
      .catch((err) => console.log(err));
  }, []);

  const handlerole = (userRole) => {
  const normalizedRole = userRole.toLowerCase();
  setrole(normalizedRole);

  if (normalizedRole === "admin") {
    setview("table");
};
  }
  const inc=(id)=>{
    setquantities((prev)=>({
      ...prev,
      [id]:prev[id]+1,
    }))
    
  }
  const dec=(id)=>{
    setquantities((prev)=>({
      ...prev,
      [id]:Math.max(prev[id]-1,1),
    }))

  }
  const totalPrice=(id)=>{
    const course=courses.find((c)=>c.id===id)
    return quantities[id]* course.price
  }
  const grandtotal = courses.reduce((acc,course)=>{
    return acc +totalPrice(course.id)
  },0)
const sortedPrice= [...courses].sort((a,b)=>{
  if(sortorder==="lowToHigh") return a.price - b.price;
  if(sortorder==="highToLow") return b.price - a.price;
  return 0 
})
  let content;
   if (view ==="table" ) {
    
     content = (
      <div className="table-responsive">
        <table className="table table-bordered align-middle text-center">
          <thead className="table-dark">
            <tr>
              <th>Image</th>
              <th>Description</th>
              <th>Quantity</th>
              <th>Price</th>
              
              
            </tr>
            
          </thead>
          <tbody>
            {sortedPrice.map((course) => (
              <Table key={course.id} course={course}
              count={quantities[course.id]}
              inc={() => inc(course.id)}
        dec={() => dec(course.id)}
        total={totalPrice(course.id)}
        isAdmin={role === "admin"}
        />
            ))}
           
          </tbody>
          <tfoot>
  <tr>
    <td></td>
    <td></td>
    <td className="fw-bold text-end">Grand Total:</td> 
    <td colSpan="2" className="fw-bold text-start">${grandtotal.toFixed(2)}</td>
  </tr>
</tfoot>
        </table>
      </div>
    );
   }
   else if (view === "cart") {
    content = <Cart courses={courses} />;
  }  else{
    content = (
      <div className="row g-4 justify-content-center">
        {sortedPrice.map((course) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={course.id}>
            <Card course={course} />
          </div>
        ))}
      </div>
    );}
  
  return (
    <>
      <Nav setview={setview} setrole={setrole} />

      <div className="container mt-5">
        <Sbar rolesub={handlerole} />
        <div className="text-center mb-3">
  <p>Current Role: <strong>{role || 'guest'}</strong></p>
  <p>Current View: <strong>{view}</strong></p>
</div>
<div className="mb-4 text-center">
  <label className="form-label me-2" htmlFor="sort">Sort by Price:</label>
  <select
  id="sort"
  value={sortorder}
  onChange={(e)=>setsortorder(e.target.value)}
  className="form-select w-auto d-inline-block"
  >
    <option value="">Select</option>
    <option value="lowToHigh">low To high</option>
    <option value="highToLow">high To low</option>

  </select>
</div>
        <h3 className="mb-4 text-center fw-bold">Our Products</h3>
        {content}
      </div>
      <Footer/>
    </>
  );
};

export default Home;
