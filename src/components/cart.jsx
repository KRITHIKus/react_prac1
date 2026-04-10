import React from 'react';
import Table from './Table';

export default function Cart({ courses }) {
  return (
    <div>
      

      <div className="table-responsive">
        <h1>Admin Dashboard</h1>
        <table className="table table-bordered align-middle text-center">
          <thead className="table-dark">
            <tr>
              <th>Image</th>
              <th>Description</th>
              <th>Quantity</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <Table key={course.id} course={course} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
