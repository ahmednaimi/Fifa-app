// App.js
import React from "react";
import PlayersList from "./PlayerList";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Football Players</h1>
      <PlayersList />
    </div>
  );
}

export default App;
