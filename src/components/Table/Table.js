
import BadgeCell from "./Shared/BadgeCell";
import ChangeCell from "./Shared/ChangeCell";
import LinkCell from "./Shared/LinkCell";
import TagsCell from "./Shared/TagsCell";
import "./table.css";

const cellRenderers = {
  badge: BadgeCell,
  change: ChangeCell,
  link: LinkCell,
  tags: TagsCell,
};

const Table = ({
  columns = [],
  dataSource = [],
  onEdit,
  onDelete,
}) => {
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.title}</th>
            ))}
            {(onEdit || onDelete) && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {dataSource.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (onEdit || onDelete ? 1 : 0)}
                className="no-data"
              >
                No records found
              </td>
            </tr>
          ) : (
            dataSource.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((col) => {
                  const CellComponent = col.type
                    ? cellRenderers[col.type]
                    : null;

                  const value = row[col.dataIndex];

                  return (
                    <td key={col.key}>
                      {CellComponent ? (
                        <CellComponent value={value} row={row} />
                      ) : (
                        value ?? "-"
                      )}
                    </td>
                  );
                })}

                {(onEdit || onDelete) && (
                  <td className="actions">
                    {onEdit && (
                      <button
                        className="action-btn"
                        onClick={() => onEdit(row)}
                      >
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button
                        className="action-btn delete"
                        onClick={() => onDelete(row)}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
