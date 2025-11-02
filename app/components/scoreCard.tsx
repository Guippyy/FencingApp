"use client";
import React from "react";
import ScoreCardBox from "./scoreCardBox";
import "./styles/scoreCard.css";

const ScoreCard: React.FC = ({num}) => {
  const rows = [];
  for (let row = 0; row < 6; row++) {
    const cols = [];

    for (let col = 0; col < 6; col++) {
      cols.push(<ScoreCardBox key={`${row}-${col}`} value={[row, col]} numberPoule={num} />);
    }

    rows.push(
      <div key={`row-${row}`} className="row">
        {cols}
      </div>
    );
  }

  return (
      <div className="card">{rows}</div>
  );
};

export default ScoreCard;

