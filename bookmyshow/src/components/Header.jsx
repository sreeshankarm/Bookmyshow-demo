import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header({
  title = "AdminEditor BookMyShow — Demo",
  image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ0K9ZMCCspQkIk8IYuy0SIm-BHDtemrNYjw&s",
}) {
  const navigate = useNavigate();

  function handleBack() {
    localStorage.removeItem("headerTitle");
    localStorage.removeItem("headerImage");

    navigate("/");
    window.location.reload();
  }
  return (
    <header className="header">
      <div className="container header-inner">
        {title !== "AdminEditor BookMyShow — Demo" && (
          <button onClick={handleBack} className="btn">
            Back
          </button>
        )}
        {/* <img src={image} /> */}
               {/* <img
          src={image}
          alt="movie"
          style={{
            width: "60px",
            height: "60px",
            objectFit: "cover",
            borderRadius: "10px",
            marginRight: "10px",
          }}
        />
        <h1 className="brand">{title}</h1> */}
        <div className="header-title-wrap">
  <img
    src={image}
    alt="movie"
    style={{
      width: "60px",
      height: "60px",
      objectFit: "cover",
      borderRadius: "10px",
      marginRight: "10px",
    }}
  />
  <h1 className="brand">{title} Screen</h1>
</div>

        <nav className="nav">
          <button className="btn">Movies</button>
          <button className="btn">Events</button>
          <button className="btn">My Tickets</button>
        </nav>
      </div>
    </header>
  );
}
