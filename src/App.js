import React, { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer); // cleanup on unmount
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#282c34",
        color: "white",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>🕒 Digital Clock App</h1>
      <h2>{time}</h2>
      <p>Created by: <strong>OLADOKUN OLUWATIMILEHIN</strong></p>
    </div>
  );
}

export default App;
