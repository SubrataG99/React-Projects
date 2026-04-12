import styled from "styled-components"

export const Button = styled.button`
	font-size: 16px;
	display: flex;
	flex-direction : column;
	justify-content: center;
	align-items: center;
	margin: 10px auto;
	padding: 10px 18px;
	background: #000000;
	color: #ffffff;
	border-radius: 10px;
	border: none;
	min-width: 220px;
	border: 2px solid black;
	transition: 1s all ease-in;
	cursor: pointer;
	
	&:hover {
		background-color: #002427;
		color: #e2e2e2;
		border: 2px solid black;
		transition: 0.8s background ease-in;
	}
`;