import React, { useState } from 'react';

const AddStudentForm = ({ onAddStudent }) => {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // FIX: Create a student object and pass it to the parent component.
    if (name.trim() && grade) {
      onAddStudent({ name, grade: parseFloat(grade) });
      setName('');
      setGrade('');
    }
  };

  return (
    <div className="card">
      <div className="card-header add-header">➕ Add New Student</div>
      <div className="card-body">
        <form onSubmit={handleSubmit} className="form-group-row">
          <input 
            type="text" 
            placeholder="Name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input 
            type="number" 
            placeholder="Grade" 
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          />
          <button type="submit" className="add-btn">Add Student</button>
        </form>
      </div>
    </div>
  );
};

export default AddStudentForm;
