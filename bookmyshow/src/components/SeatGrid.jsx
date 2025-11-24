import React from "react";
import SeatCell from "./SeatCell";

export default function SeatGrid({
  layout,
  setLayout,
  selectedSeatType,
  highlightSeat,
}) {
  // const toggleCell = (r, c) => {
  //   const newRows = layout.rows.map((row, i) => {
  //     if (i !== r) return row;
  //     const cells = row.cells.map((cell, j) => {
  //       if (j !== c) return cell;
  //       if (cell.type === "SEAT") return { type: "PATH" };
  //       if (cell.type === "PATH") return { type: "EMPTY" };
  //       return { type: "SEAT", seatTYPE: selectedSeatType };
  //     });
  //     return { ...row, cells };
  //   });
  //   setLayout({ ...layout, rows: newRows });
  // };

  // const toggleCell = (r, c) => {
  //   // ⛔ Safe check — if no rows, NO crash
  //   if (!layout.rows || layout.rows.length === 0) return;

  //   // ⛔ If row or cell does not exist, prevent error
  //   if (!layout.rows[r] || !layout.rows[r].cells[c]) return;

  //   const newRows = layout.rows.map((row, i) => {
  //     if (i !== r) return row;

  //     const cells = row.cells.map((cell, j) => {
  //       if (j !== c) return cell;

  //       if (cell.type === "SEAT") return { type: "PATH" };
  //       if (cell.type === "PATH") return { type: "EMPTY" };
  //       return { type: "SEAT", seatTYPE: selectedSeatType };
  //     });

  //     return { ...row, cells };
  //   });

  //   setLayout({ ...layout, rows: newRows });
  // };

  const toggleCell = (r, c) => {
  if (!layout.rows[r] || !layout.rows[r].cells[c]) return;

  const newRows = layout.rows.map((row, i) => {
    if (i !== r) return row;

    const cells = row.cells.map((cell, j) => {
      if (j !== c) return cell;

      // cycle through types:
      // SEAT → PATH → SPACE → SEAT
      if (cell.type === "SEAT") {
        return {
          id: cell.id,
          type: "PATH",
          row: row.rowLabels,
          label: cell.label,
        };
      }

      if (cell.type === "PATH") {
        return {
          id: cell.id,
          type: "SPACE",
          row: row.rowLabels,
          label: cell.label,
        };
      }

      return {
        id: cell.id,
        type: "SEAT",
        seatTYPE: selectedSeatType,
        row: row.rowLabels,
        label: cell.label,
      };
    });

    return { ...row, cells };
  });

  setLayout({ ...layout, rows: newRows });
};

  if (!layout.rows || layout.rows.length === 0) {
    return (
      <div className="seat-grid empty">
        <p>
          No seats available. Click <b>Add Row</b> to create seats.
        </p>
      </div>
    );
  }

  return (
    <div className="seat-grid">
      {layout.rows.map((row, rIndex) => (
        <div className="seat-row" key={rIndex}>
          <span className="row-label">{row.rowLabels}</span>
          {row.cells.map((cell, cIndex) => {
            const seatCode = `${row.rowLabels}${cIndex + 1}`;
            return (
              <SeatCell
                key={cIndex}
                cell={cell}
                seatCode={seatCode}
                seatTypes={layout.seatTypes}
                highlight={highlightSeat === seatCode}
                onClick={() => toggleCell(rIndex, cIndex)}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
