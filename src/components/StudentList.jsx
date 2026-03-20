import React from 'react';

const StudentList = ({ students }) => {
  return (
    <div className="card">
      <div className="card-header student-list-header">📘 Student List</div>
      <div className="card-body">
        {!students || students.length === 0 ? (
          <p className="empty-message">No students found.</p>
        ) : (
          <ul>
            {students.map((student, index) => (
              <li key={index}>
                <span className="student-name">{student.name}</span>
                <span className="student-grade">{student.grade}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default StudentList;