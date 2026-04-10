import React, { Component } from "react";
import Buttons from "./Buttons";

class Tablec extends Component {
  render() {
    const { course, count, inc, dec, total, isAdmin } = this.props;

    return (
      <tr>
        <td>
            {course.id}
        </td>
        <td>
          <img
            src={course.img}
            alt={course.desc}
            style={{
              width: "100px",
              height: "150px",
              objectFit: "cover",
              borderRadius: "5px",
            }}
          />
        </td>
        <td>{course.desc}</td>
        <td>
          <div className="d-flex justify-content-center align-items-center gap-2">
            {(isAdmin || dec) && <Buttons fun={dec}>-</Buttons>}
            <span>{count}</span>
            {(isAdmin || inc) && <Buttons fun={inc}>+</Buttons>}
          </div>
        </td>
        {total !== undefined && <td>${total.toFixed(2)}</td>}
      </tr>
    );
  }
}

export default Tablec;
