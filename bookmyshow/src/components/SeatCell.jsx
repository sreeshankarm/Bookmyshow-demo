import React from "react";

export default function SeatCell({
  cell,
  seatCode,
  seatTypes,
  onClick,
  highlight,
}) {
  const seatColor =
    seatTypes.find((s) => s.id === cell.seatTYPE)?.color || "#ccc";
  const readableColor = ["#24d39a", "#ffd166", "#ff6b6b"].includes(seatColor)
    ? "#000"
    : "#fff";

  // const style =
  //   cell.type === "SEAT"
  //     ? {
  //         backgroundColor: seatColor,
  //         color: readableColor,
  //         border: highlight ? "3px solid red" : "1px solid #222",
  //         transition: "border 0.3s ease",
  //       }
  //     : cell.type === "PATH"
  //     ? { backgroundColor: "#555" }
  //     : { backgroundColor: "#eee" };


  let style;

if (cell.type === "SEAT") {
  style = {
    backgroundColor: seatColor,
    color: readableColor,
    border: highlight ? "3px solid red" : "1px solid #222",
    transition: "border 0.3s ease",
  };
} else if (cell.type === "PATH") {
  style = { backgroundColor: "#555" };
} else if (cell.type === "SPACE") {
  style = { backgroundColor: "#999" };   // <-- ADD THIS
} else {
  style = { backgroundColor: "#eee" };
}


  return (
    <div
      className="seat-cell"
      role="button"
      aria-label={`Seat ${seatCode}, ${
        cell.type === "SEAT" ? "available" : "not available"
      }`}
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick()}
      style={style}
    >
      {cell.type === "SEAT" && seatCode}
    </div>
  );
}
