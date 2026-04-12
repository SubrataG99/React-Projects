import styled from "styled-components";
import StartGame from "./assets/components/StartGame";
import { useState } from "react";
import GamePlay from "./assets/components/GamePlay";
// import './App.css'

const Button = styled.button`
	background-color: black;
	color: white;
	padding: 10px;
` ;

function App() {

	const [gameStarted, setGameStarted] = useState(false);

	const toggleGamePlay = () => {
		setGameStarted((prev) => !prev);
	};

	return (
		<>
			{gameStarted ? <GamePlay /> : <StartGame toggle={toggleGamePlay} />}
		</>
  );
}

export default App