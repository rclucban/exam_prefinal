import React, { useState, useEffect } from 'react';

const Statistics = ({ students }) => {
  const [average, setAverage] = useState(0);

  useEffect(() => {
    if (students.length > 0) {
      const sum = students.reduce((acc, curr) => acc + Number(curr.grade), 0);
      setAverage(sum / students.length);
    } else {
      setAverage(0);
    }
  }, [students]);

  return (
    <div className="card">
      <div className="card-header stats-header">📊 Class Statistics</div>
      <div className="card-body">
        <div className="stats-number">{average.toFixed(2)}</div>
        <div className="stats-label">Average Class Grade</div>
      </div>
    </div>
  );
};

export default Statistics;
