import React, { useEffect, useState } from "react";
import Productc from "../components/Productc";
import Nav from "../components/nav";
import { data } from "react-router-dom";
import Footer from "../components/footer";

export default function Products() {
  const [prod, setprod] = useState([]);
  const [minrating, setminRating] = useState(0);

  useEffect(() => {
    fetch("https://dummyjson.com/products/category/furniture?limit=10")
      .then((res) => res.json())
      .then((data) => {
        const Productsinfo = data.products.map((item) => ({
          id: item.id,
          title: item.title,
          desc: item.description,
          price: item.price,
          img: item.images[0],
          rating: item.rating,
        }));
        setprod(Productsinfo);
      })
      .catch((err) => alert(err));
  }, []);

  return (
    <>
      <Nav />
      <div className="container my-5 ">
        <h2 className="text-center mb-4">Furniture Collection</h2>
        <div className="mb-3 text-center">
          <p>Filter by Rating </p>
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="ratingFilter"
                id={`rating${rating}`}
                value={rating}
                checked={minrating === rating}
                onChange={() => setminRating(rating)}
              />
              <label className="form-check-label" htmlFor={`rating${rating}`}>
                {rating} Stars & Up
              </label>
            </div>
          ))}
           <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="ratingFilter"
              id="allRatings"
              value={0}
              checked={minrating === 0}
              onChange={() => setminRating(0)}
            />
            <label className="form-check-label" htmlFor="allRatings">
              All Ratings
            </label>
          </div>
        </div>
     
        <div className="row g-4 justify-content-center ">
          {prod
          .filter((p)=> p.rating >= minrating)
          .map((p) => (
            <div className="col-lg-4  col-md-6 col-sm-12 mb-4" key={p.id}>
              <Productc products={p}
              rating={minrating}
               />
            </div>
          ))}
        </div>
      </div>
      <Footer  />
    </>
  );
}
