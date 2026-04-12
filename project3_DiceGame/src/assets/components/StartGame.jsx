import styled from 'styled-components'
import { Button } from '../../styled/Button';

const StartGame = ({toggle}) => {
  return (
	<Container>
		<div>
		<img src='/images/dice.png' style={{height: 400}} />
		</div>
		<div className='content'>
			<h1>Dice Game</h1>
			<Button onClick={toggle}>Play Now</Button>
		</div>
	</Container>
  )
}

export default StartGame

const Container = styled.div`
	max-width: 1180px;
	display: flex;
	margin: 0 auto;
	height: 100vh;
	align-items: center;
	.content {
		h1 {
			font-size: 96px;
			white-space: nowrap;
		}
	}
`;

// const Button = styled.button`
// 	font-size: 16px;
// 	display: flex;
// 	flex-direction : column;
// 	justify-content: center;
// 	align-items: center;
// 	padding: 10px 18px;
// 	background: #000000;
// 	color: #deec9e;
// 	border-radius: 10px;
// 	border: none;
// 	min-width: 220px;
// 	border: 2px solid black;
// 	transition: 2s all ease-in;
// 	cursor: pointer;
	
// 	&:hover {
// 		background-color: #009aa5;
// 		color: #43ff53;
// 		border: 2px solid black;
// 		transition: 0.8s background ease-in;
// 	}
// `;