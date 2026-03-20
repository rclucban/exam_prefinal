import React, { useState, useEffect } from 'react';
import StudentList from './components/StudentList';
import Statistics from './components/Statistics';
import AddStudentForm from './components/AddStudentForm';
import AssessmentTasks from './components/AssessmentTasks';

const App = () => {
  // Initialize students from localStorage if available
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('students');
    return saved ? JSON.parse(saved) : [
      { name: 'Alice Smith', grade: 92 },
      { name: 'Bob Johnson', grade: 85 }
    ];
  });

  // Save to localStorage whenever students change
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  const addStudent = (newStudent) => {
    // FIX: Use the spread operator to create a new array and trigger a re-render.
    setStudents([...students, newStudent]);
    alert("Student added!");
  };

  return (
    <div className="container">
      <AssessmentTasks />
      
      <div className="grid-layout">
        <div className="left-column">
          {/* FIX: Change students to data to match StudentList's prop expected name */}
          <StudentList students={students} />
        </div>
        
        <div className="right-column">
          <Statistics students={students} />
          
          <AddStudentForm onAddStudent={addStudent} />
        </div>
      </div>
    </div>
  );
};

export default App;
