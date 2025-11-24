export const loadLayout = () => {
  const saved = localStorage.getItem("theatreLayout");
  if (saved) return JSON.parse(saved);
  return {
    screen: "SCREEN-1",
    rows: [],
    seatTypes: [
      { id: "STD", label: "Standard", color: "#24d39a" },
      { id: "PRM", label: "Premium", color: "#ffd166" },
    ],
    updatedAt: new Date().toISOString(),
  };
};

export const saveLayout = (layout) => {
  localStorage.setItem("theatreLayout", JSON.stringify(layout));
};
