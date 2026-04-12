import React from 'react'
import styled from 'styled-components';

const Rules = () => {
  return (
	<RuleContainer>
		<h2>Rules to Play the game :</h2>
		<div className="text">
			<p>Select any number</p>
			<p>Click on any dice number</p>
			<p>Click on dice</p>
			<p>If dice number and selected number are same you get +(dice) point</p>
			<p>If wrong you get -2 points</p>
		</div>
	</RuleContainer>
  )
}

export default Rules;

const RuleContainer = styled.div`
	margin: 0 auto;
	margin-top: 20px;
	max-width: 800px;
	border-radius: 10px;
	border: 2px solid #ffd3d3;
	background-color: #fbf1f1;
	padding: 20px;
	h2 { font-size: 24px; }
	.text { 
		margin-top: 2px;
		padding: 0;
	}
`;