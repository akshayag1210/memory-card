import ImageCard from "./ImageCard";
import "../styles/style.css";
import { useState } from "react";

function MemoryCard() {
  const [scoreData, setScoreData] = useState({ currentScore: 0, bestScore: 0 });
  const getScore = function (obj) {
    setScoreData({ currentScore: obj.currentScore, bestScore: obj.bestScore });
    //console.log("Child to parent", scoreData);
  };
  return (
    <>
      <div className="container">
        <div className="heading-container">
          <h2>Memory Game</h2>
          <p className="info">
            Get points by clicking on an image but don't click on any more than
            once!
          </p>
        </div>
        <div className="score-container">
          <p>Score: {scoreData.currentScore}</p>
          <p>Best Score: {scoreData.bestScore}</p>
        </div>
      </div>
      <ImageCard getScore={getScore} />
    </>
  );
}

export default MemoryCard;
