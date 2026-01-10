import React from "react";

const LinkCell = ({ value }) => {
  if (!value) return "-";

  return (
    <a
      href={value}
      target="_blank"
      rel="noreferrer"
      className="table-link"
    >
      {value}
    </a>
  );
};

export default LinkCell;
