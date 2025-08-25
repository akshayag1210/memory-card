import { useEffect, useState } from "react";
import Modal from "./Modal";

let url = "https://api.disneyapi.dev/character";

function ImageCard({ getScore }) {
  const [disneyArray, setDisneyArray] = useState([]);
  const [validId, setValidId] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const shuffleList = () => {
    const shuffled = [...disneyArray];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setDisneyArray(shuffled);
  };

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((dataApi) => {
        // getting 10 items from api -> slice
        console.log(dataApi);
        setDisneyArray(dataApi.data.slice(0, 10));
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    getScore({ currentScore, bestScore });
  }, [currentScore, bestScore]);

  const handleCard = function (id) {
    if (id === validId) {
      //alert("You lost");
      setIsModalOpen(true);
      currentScore > bestScore ? setBestScore(currentScore) : bestScore;
      setCurrentScore(0);
    } else {
      setCurrentScore(currentScore + 1);
    }
    setValidId(id);
    shuffleList();
  };

  const onClose = function () {
    setIsModalOpen(false);
  };

  const listItems = disneyArray.map((disneyCharacter) => (
    <li key={disneyCharacter._id}>
      <div className="card" onClick={() => handleCard(disneyCharacter._id)}>
        <img src={disneyCharacter.imageUrl} alt={disneyCharacter.name} />
        <p>{disneyCharacter.name}</p>
      </div>
    </li>
  ));

  return (
    <>
      {/* <div className="score-container">
        <p>Score: {currentScore}</p>
        <p>Best Score: {bestScore}</p>
      </div> */}
      {!isModalOpen ? (
        <div>
          <ul>{listItems}</ul>
        </div>
      ) : (
        <Modal onClose={onClose} />
      )}
    </>
  );
}

export default ImageCard;

/* async function fetchData() {
      const res = await fetch(url);
      const data = await res.json();
      console.log(data);
    } 

    fetchData();*/
