import React from 'react';

const TaskCard = ({ title, value, description, icon: Icon, color }) => {
  return (
    <div className="task-card">

      <div
        className="task-card-icon"
        style={{ background: color }}
      >
        <Icon size={25} />
      </div>

      <h2>{value}</h2>

      <h3>{title}</h3>

      <p>{description}</p>

    </div>
  );
};

export default TaskCard;