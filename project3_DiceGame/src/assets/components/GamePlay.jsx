import React from 'react'
import styled from 'styled-components'
import TotalScore from './TotalScore'
import NumberSelector from './NumberSelector'
import RollDice from './RollDice'
import { useState } from 'react'
import { Button } from '../../styled/Button'
import Rules from './Rules'

const GamePlay = () => {
	const [score, setScore] = useState(0)
	const [selNum, setSelNum] = useState();
	const [currDie, setCurrDie] = useState(0);
	const [error, setError] = useState("");
	const [visRules, setVisRules] = useState(false);

	const genRandomNum = (min, max) => {
		// console.log(Math.floor(Math.random() * (max - min) + min));
		return Math.floor(Math.random() * (max - min) + min);
	}

	const rolldice = () => {
		if(!selNum)
		{
			setError("Select a number first !");
			return;
		}
		setError("")
		const randNum = genRandomNum(1, 7);
		setCurrDie((prev) => randNum);


		if(selNum === randNum)
		{
			setScore((prev) => prev + randNum);
		}
		else
		{
			setScore((prev) => prev - randNum);
		}
		setSelNum(undefined);
	}

	const resetScore = () => {
		setScore(0);
		setCurrDie(0);
	}

	// const showRules = () => {
	// 	setVisRules(!setVisRules);
	// }

	return (
		<MainContainer>
			<div className='topSection'>
				<TotalScore score={score} />
				<NumberSelector error={error} setError={setError} selNum={selNum} setSelNum={setSelNum} />
			</div>
			<RollDice currDie={currDie} rolldice={rolldice} />
			<div className="btn">
				<Button onClick={resetScore}>Reset</Button>
				<Button onClick={() => setVisRules(prev => !prev)}>{visRules ? "Hide" : "Show"} Rules</Button>
			</div>
			{visRules && <Rules />}
		</MainContainer>
	)
}

export default GamePlay;

const MainContainer = styled.main`
	.topSection {
		display: flex;
		justify-content: space-around;
		align-items: end;
	}
	.btn {
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
`;