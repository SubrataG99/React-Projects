// import { useState } from 'react';
import styled from 'styled-components'

const NumberSelector = ({ setError, error, selNum, setSelNum }) => {
	const arrNum = [1, 2, 3, 4, 5, 6];
	// const [selNum, setSelNum] = useState();
	// console.log(selNum);
	const NumberSelHandler = (value) => {
		setSelNum(value)
		setError("")
	}
	return (
		<NumSelector>
			<p className='error'>{error}</p>
			<div className='flex'>
				{arrNum.map((value, i) => (
					<Box isSelected={value===selNum} key={i} onClick={() => NumberSelHandler(value)}>{value}</Box>
				))}
			</div>
			<p>Select Number</p>
		</NumSelector>
	)
};

export default NumberSelector;

const NumSelector = styled.div`
	display: flex;
	flex-direction: columns;
	align-items: end;
	.flex {
		display: flex;
		gap: 12px;
	}
	p {
		font-size: 20px;
		font-weight: 700px;
	}
	.error {
		color: red;
		font-weight: bold;
	}
`;

const Box = styled.div`
	height:72px;
	width: 72px;
	border: 1px solid black;
	border-radius: 22px;
	display: grid;
	place-items: center;
	font-size: 24px;
	font-weight: 700;
	background-color: ${(props) => props.isSelected ? "black" : "white"};
	color: ${(props) => props.isSelected ? "white" : "black"};
	transition: 0.5s all ease-in;
	cursor: pointer;
`;