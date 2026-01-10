import React from "react";

const UserCell = ({ value }) => {
  return (
    <div className="user-cell">
      <span className="user-icon">👤</span>
      <span>{value}</span>
    </div>
  );
};

export default UserCell;
