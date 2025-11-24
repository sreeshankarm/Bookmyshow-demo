import React from "react";

export default function PreviewPanel({ layout }) {
  const totalRows = layout.rows.length;
  const totalSeats = layout.rows.reduce(
    (sum, row) => sum + row.cells.filter((c) => c.type === "SEAT").length,
    0
  );

  return (
    <div className="preview-panel">
      <h3>Live Stats</h3>
      <p>Rows: {totalRows}</p>
      <p>Total Seats: {totalSeats}</p>

      <div className="legend">
        {layout.seatTypes.map((t) => (
          <span
            key={t.id}
            className="legend-item"
            style={{ background: t.color }}
          >
            {t.label}
          </span>
        ))}
      </div>
    </div>
  );
}
