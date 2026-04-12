import React from 'react'
// import { useState } from 'react';
import styled from 'styled-components';

const RollDice = ({ currDie, rolldice }) => {

	// const genRandomNum = (min, max) => {
	// 	// console.log(Math.floor(Math.random() * (max - min) + min));
	// 	return Math.floor(Math.random() * (max - min) + min);
	// }

	// const rolldice = () => {
	// 	const randNum = genRandomNum(1, 7);
	// 	setCurrDie((prev) => randNum);
	// }

	return (
		<DiceContainer>
			<div className='dice' onClick={rolldice}>
				<img src={`/images/D${currDie}.png`} />
			</div>
			<p>Click on Dice to rolllll...</p>
		</DiceContainer>
	)
}

export default RollDice;

const DiceContainer = styled.div`
	margin-top: 48px;
	display: flex;
	flex-direction: column;
	align-items: center;
	img {
		height: 400px;
		// background-color: yellow;
	}
	p {
		font-size: 24px;
	}
	.dice { cursor: pointer; }
`;