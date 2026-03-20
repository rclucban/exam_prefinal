import React from 'react';

const AssessmentTasks = () => {
  const tasks = [
    {
      id: 1,
      title: 'Task 1: Prop Mismatch',
      status: 'Broken',
      desc: 'The StudentList is not showing data. Fix the prop naming mismatch between App.jsx and StudentList.jsx.',
      statusClass: 'status-broken'
    },
    {
      id: 2,
      title: 'Task 2: State Mutation',
      status: 'Buggy',
      desc: "The 'add' function mutates the state array directly. Fix it using the spread operator to trigger a re-render.",
      statusClass: 'status-buggy'
    },
    {
      id: 3,
      title: 'Task 3: Missing Logic',
      status: 'Incomplete',
      desc: 'The AddStudentForm is just a shell. Implement the handleSubmit logic to create and add a new student.',
      statusClass: 'status-incomplete'
    },
    {
      id: 4,
      title: 'Task 4: Hook Dependency',
      status: 'Static',
      desc: "The Statistics average doesn't update. Add the missing dependency to the useEffect hook.",
      statusClass: 'status-static'
    }
  ];

  return (
    <div className="card">
      <div className="header-section" style={{background: 'var(--header-bg)'}}>
        <span>📋 Assessment Tasks</span>
        <span style={{background: 'var(--primary)', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.75rem'}}>4 Challenges</span>
      </div>
      <div className="tasks-container">
        {tasks.map(task => (
          <div key={task.id} className="task-card">
            <div className="task-header">
              <span className="task-title">{task.title}</span>
              <span className={`status-tag ${task.statusClass}`}>
                {task.status === 'Broken' && '⚠️ '}
                {task.status === 'Buggy' && '⚠️ '}
                {task.status === 'Incomplete' && '⚠️ '}
                {task.status === 'Static' && '⚠️ '}
                {task.status}
              </span>
            </div>
            <p className="task-desc">{task.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssessmentTasks;
