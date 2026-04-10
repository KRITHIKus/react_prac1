import React from 'react'
import "../ui/prod.css"
export default function Productc({products,rating}) {
  return (
    <>
    
    <div className='card mt-5 h-100 product-card shadow-sm ' key={products.id}>
        
            <img
            src={products.img}
            alt={products.name}
            className='card-img-top'
            style={{height:"310px",objectFit:"cover"}}

           />
           
           
       
        <div className='card-body'>
            
            <h3 className='card-title'>{products.title}</h3>
                    <p className="card-text">{products.desc.slice(0, 100)}...</p>

<p className='card-text'> Price: ${products.price}</p>
<p className='card-text fw-bold'style={{color:"goldenrod"}}> Rating: {products.rating}</p>
        </div>

    </div>
    </>
  )
}
