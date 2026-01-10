import React from "react";

const TagsCell = ({ value = [] }) => {
  return (
    <div className="tag-wrapper">
      {value.length === 0
        ? "-"
        : value.map((tag, index) => (
            <span key={index} className="tag">
              {tag}
            </span>
          ))}
    </div>
  );
};

export default TagsCell;
