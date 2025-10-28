import React from "react";
import Player from "./Player";  // Import the Player component
import players from "./players"; // Import the players data

function PlayersList() {
  return (
    <div className="d-flex flex-wrap justify-content-center">
      {players.map((player, index) => (
        <Player key={index} {...player} />  // Spread operator 
      ))}
    </div>
  );
}

export default PlayersList;
