import React from 'react';

const InfoCo = ({ items }) => {
  return (
    <ul className="list-group mb-2">
      {items.map((item, idx) => (
        <li key={idx} className="list-group-item">
          {item}
        </li>
      ))}
    </ul>
  );
};

export default InfoCo;
