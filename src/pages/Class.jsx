import React, { Component } from "react";
import Tablec from "../components/TableClass";
import Footer from "../components/footer";
import Nav from "../components/nav";

class HomeC extends Component {
  constructor(props) {
    super(props);
    this.state = {
      courses: [],
      quantities: {},
      role: "",
      sortorder: "",
    };
  }

  componentDidMount() {
    fetch("https://dummyjson.com/products/category/smartphones?limit=8")
      .then((res) => res.json())
      .then((data) => {
        const info = data.products.map((item) => ({
          id: item.id,
          desc: item.title,
          img: item.images[0],
          price: item.price,
        }));

        const initialqty = {};
        info.forEach((item) => {
          initialqty[item.id] = 1;
        });

        this.setState({
          courses: info,
          quantities: initialqty,
        });
      })
      .catch((err) => console.log(err));
  }

  inc = (id) => {
    this.setState((prevState) => ({
      quantities: {
        ...prevState.quantities,
        [id]: prevState.quantities[id] + 1,
      },
    }));
  };

  dec = (id) => {
    this.setState((prevState) => ({
      quantities: {
        ...prevState.quantities,
        [id]: Math.max(prevState.quantities[id] - 1, 1),
      },
    }));
  };

  totalPrice = (id) => {
    const { courses, quantities } = this.state;
    const course = courses.find((c) => c.id === id);
    return quantities[id] * course.price;
  };

  sortedCourses = () => {
    const { courses, sortorder } = this.state;
    const sorted = [...courses];

    if (sortorder === "lowToHigh") return sorted.sort((a, b) => a.price - b.price);
    if (sortorder === "highToLow") return sorted.sort((a, b) => b.price - a.price);
    return sorted;
  };

  render() {
    const { quantities, role, sortorder } = this.state;
    const courses = this.sortedCourses();

    const grandtotal = courses.reduce(
      (acc, course) => acc + this.totalPrice(course.id),
      0
    );

    return (
        <>
        <Nav/>
         <div className="container mt-5">
        <div className="mb-4 text-center">
          <label className="form-label me-2" htmlFor="sort">
            Sort by Price:
          </label>
          <select
            id="sort"
            value={sortorder}
            onChange={(e) => this.setState({ sortorder: e.target.value })}
            className="form-select w-auto d-inline-block"
          >
            <option value="">Select</option>
            <option value="lowToHigh">Low to High</option>
            <option value="highToLow">High to Low</option>
          </select>
        </div>

        <h3 className="mb-4 text-center fw-bold">Our Products</h3>

        <div className="table-responsive">
          <table className="table table-bordered align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th>Product ID</th>
                <th>Image</th>
                <th>Description</th>
                <th>Quantity</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <Tablec
                  key={course.id}
                  course={course}
                  count={quantities[course.id]}
                  inc={() => this.inc(course.id)}
                  dec={() => this.dec(course.id)}
                  total={this.totalPrice(course.id)}
                  isAdmin={role === "admin"}
                />
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td></td>
                <td></td>
                <td className="fw-bold text-end">Grand Total:</td>
                <td colSpan="2" className="fw-bold text-start">
                  ${grandtotal.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
        <Footer/>
        </>
       
     
    );
  }
}

export default HomeC;
