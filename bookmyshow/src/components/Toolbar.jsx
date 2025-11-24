import React, { useRef, useState } from "react";

export default function Toolbar({
  layout,
  setLayout,
  selectedSeatType,
  setSelectedSeatType,
  setHighlightSeat,
  setMessage,
}) {
  const fileInputRef = useRef(null);
  const [searchValue, setSearchValue] = useState("");

  const nextLabel = () => String.fromCharCode(65 + layout.rows.length);

  // const addRow = (blank = false) => {
  //   const newRow = {
  //     rowLabels: nextLabel(),
  //     width: 10,
  //     cells: blank
  //       ? Array(10).fill({ type: "EMPTY" })
  //       : Array(10).fill({ type: "SEAT", seatTYPE: selectedSeatType }),
  //   };
  //   setLayout({
  //     ...layout,
  //     rows: [...layout.rows, newRow],
  //     updatedAt: new Date().toISOString(),
  //   });
  // };

  const addRow = (blank = false) => {
  const rowLabel = nextLabel();

  const newRow = {
    rowLabels: rowLabel,
    width: 10,
    cells: Array(10)
      .fill(null)
      .map((_, index) =>
        blank
          ? {
              id: crypto.randomUUID(),
              type: "SPACE",
              row: rowLabel,
              label: String(index + 1),
            }
          : {
              id: crypto.randomUUID(),
              type: "SEAT",
              seatTYPE: selectedSeatType,
              row: rowLabel,
              label: String(index + 1),
            }
      ),
  };

  setLayout({
    ...layout,
    rows: [...layout.rows, newRow],
    updatedAt: new Date().toISOString(),
  });
};


  // const addSeatToRow = (rowIndex) => {
  //   const updatedRows = layout.rows.map((row, i) => {
  //     if (i !== rowIndex) return row;

  //     return {
  //       ...row,
  //       cells: [
  //         ...row.cells,
  //         { type: "SEAT", seatTYPE: selectedSeatType }, // add new seat
  //       ],
  //     };
  //   });

  //   setLayout({
  //     ...layout,
  //     rows: updatedRows,
  //     updatedAt: new Date().toISOString(),
  //   });
  // };


  const addSeatToRow = (rowIndex) => {
  const updatedRows = layout.rows.map((row, i) => {
    if (i !== rowIndex) return row;

    const newCell = {
      id: crypto.randomUUID(),
      type: "SEAT",
      seatTYPE: selectedSeatType,
      row: row.rowLabels,
      label: String(row.cells.length + 1),
    };

    return {
      ...row,
      cells: [...row.cells, newCell],
    };
  });

  setLayout({
    ...layout,
    rows: updatedRows,
    updatedAt: new Date().toISOString(),
  });
};

  const exportLayout = () => {
    const json = JSON.stringify(layout, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "layout.json";
    a.click();
  };

  const importLayout = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        setLayout(data);
        setMessage("✅ Layout imported successfully!");
      } catch {
        setMessage("❌ Invalid JSON layout.");
      }
    };
    reader.readAsText(file);
  };

  const handleSearch = () => {
    const code = searchValue.trim().toUpperCase();
    if (!code) return;

    const found = layout.rows.some((row) =>
      row.cells.some(
        (_, idx) => `${row.rowLabels}${idx + 1}`.toUpperCase() === code
      )
    );

    if (found) {
      setHighlightSeat(code);
      setMessage(`🎯 Found seat ${code}`);
    } else {
      setHighlightSeat("");
      setMessage(`❌ Seat ${code} not found`);
    }
  };

  const deleteRowByLabel = (label) => {
    const updated = layout.rows.filter((row) => row.rowLabels !== label);
    setLayout({
      ...layout,
      rows: updated,
      updatedAt: new Date().toISOString(),
    });
  };

  const deleteSeatFromRow = (rowIndex) => {
    const updatedRows = layout.rows.map((row, i) => {
      if (i !== rowIndex) return row;

      // ❌ If no seats, do nothing
      if (row.cells.length === 0) return row;

      return {
        ...row,
        cells: row.cells.slice(0, -1), // delete last seat
      };
    });

    setLayout({
      ...layout,
      rows: updatedRows,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="toolbar" role="region" aria-label="Toolbar controls">
      <button onClick={() => addRow(false)}>➕ Add Row</button>
      <select
        value={selectedSeatType}
        onChange={(e) => setSelectedSeatType(e.target.value)}
      >
        {layout.seatTypes.map((t) => (
          <option key={t.id} value={t.id}>
            {t.label}
          </option>
        ))}
      </select>
      <button onClick={() => addRow(true)}>🆕 Blank Row</button>
      <select id="add-seat-row">
        <option value="">Add seat to row</option>
        {layout.rows.map((row, index) => (
          <option key={row.rowLabels} value={index}>
            {row.rowLabels}
          </option>
        ))}
      </select>
      <button
        onClick={() => {
          const select = document.getElementById("add-seat-row");
          if (select.value !== "") addSeatToRow(Number(select.value));
        }}
      >
        ➕ Add Seat
      </button>

      <select onChange={(e) => deleteRowByLabel(e.target.value)}>
        <option value="">Delete Row</option>
        {layout.rows.map((row) => (
          <option key={row.rowLabels} value={row.rowLabels}>
            {row.rowLabels}
          </option>
        ))}
      </select>

      <select id="delete-seat-row">
        <option value="">Delete seat from row</option>
        {layout.rows.map((row, index) => (
          <option key={row.rowLabels} value={index}>
            {row.rowLabels}
          </option>
        ))}
      </select>

      <button
        onClick={() => {
          const select = document.getElementById("delete-seat-row");
          if (select.value !== "") deleteSeatFromRow(Number(select.value));
        }}
      >
        ➖ Delete Seat
      </button>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search Seat (e.g. B12)"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        aria-label="Search for seat code"
      />
      {/* <button onClick={handleSearch}>🔍</button> */}

      <button onClick={exportLayout}>💾 Export JSON</button>
      <button onClick={() => fileInputRef.current.click()}>
        📁 Import JSON
      </button>
      <input
        type="file"
        accept=".json"
        ref={fileInputRef}
        onChange={(e) => importLayout(e.target.files[0])}
        style={{ display: "none" }}
      />
    </div>
  );
}
