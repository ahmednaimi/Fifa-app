// Player.js
import React from "react";
import Card from "react-bootstrap/Card";

function Player({ name, team, nationality, jerseyNumber, age, image }) {
  // Inline styles object
  const cardStyle = {
    width: "18rem",
    margin: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    borderRadius: "10px",
    textAlign: "center",
  };

  const imageStyle = {
    height: "200px",
    objectFit: "cover",
    borderTopLeftRadius: "10px",
    borderTopRightRadius: "10px",
  };

  const titleStyle = {
    fontSize: "1.25rem",
    fontWeight: "bold",
    marginBottom: "10px",
  };

  const textStyle = {
    fontSize: "0.95rem",
    lineHeight: "1.4",
  };

  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={image} alt={name} style={imageStyle} />
      <Card.Body>
        <Card.Title style={titleStyle}>{name}</Card.Title>
        <Card.Text style={textStyle}>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

// Default props
Player.defaultProps = {
  name: "Unknown Player",
  team: "No Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/200x200?text=No+Image",
};

export default Player;
