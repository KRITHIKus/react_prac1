import { Link,useNavigate } from "react-router-dom";


const Nav = ({ setview }) => {

  const change=(e)=>{
    setview(e.target.value)
  }

  return (
    <nav className="navbar navbar-light bg-dark">
      <Link className="navbar-brand text-white fw-bold p-2 m-2" to="/">
        DIG Studio
      </Link>

     
      <button
        className="btn  text-white btn-success fw-bold p-2 m-2"
        onClick={() => setview("card")}
      >
        Card
      </button>

      <button
        className="btn btn-warning text-white fw-bold p-2 m-2"
        onClick={() => setview("table")}
      >
        Table
      </button>
       <button
        className="btn btn-warning text-white fw-bold p-2 m-2"
        onClick={() => setview("cart")}
      >
        Cart
        
      </button>
<select onChange={change}>
  <option value="">-- Select View --</option>
  <option value="table">Table</option>
  <option value="card">Card</option>
  <option value="cart">Cart</option>
</select>

      <Link className=" link-body-emphasis bg-warning rounded-3 text-white fw-bold p-2 m-2" style={{textDecoration:"none"}} to="/products">Products</Link>
      <Link className=" link-body-emphasis bg-warning rounded-3 text-white fw-bold p-2 m-2" style={{textDecoration:"none"}} to="/users">Users</Link>
      <Link className=" link-body-emphasis bg-warning rounded-3 text-white fw-bold p-2 m-2" style={{textDecoration:"none"}} to="/todop">TodoApp</Link>
    </nav>
  );
};

export default Nav;
