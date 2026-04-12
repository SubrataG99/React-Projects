import React, { useState } from 'react'
import './Quiz.css'

const Quiz = ({questionList, optionList, answerList, userName}) => {

	const questions = questionList;
	const options = optionList;
	const answers = answerList;
	// console.log('Question List : ', questions)
	// console.log('User : ', userName)
	// console.log('OPTIONS : ', options)
	// console.log(answers)

	const [Q, setQ] = useState(0);
	const [A, setA]= useState(null);
	const [Done, setDone] = useState(false);
	const [Score, setScore] = useState(0);
	const [Finish, setFinish] = useState(false);

	// // To shuffle correct and wrong answers to get the options
	// const getShuffle = (op) => {
	// 	// console.log(op)
	// 	return op.sort(() => Math.random() - 0.5)
	// }

	// For answer click
	const answerClick = (index) => {
		if (Done || Finish) return;
		setA(index);
		console.log('Selected Index = ', index)
		setDone(true);

		if (index === answers[Q]) {
			setScore(Score + 1);
		}
	}

	// For next question button
	const nextQuestion = () => {
		// console.log(A)
		if (!A) {
			alert("Can not move forward without selecting any option")
			return
		}
		if (Q < questions.length - 1) {
			setQ(Q + 1);
			setA(null);
			setDone(false);
		} else {
			setFinish(true);
		}
	}

	// To reset the option selection
	const resetSelection = () => {
		setQ(0);
		setA(null);
		setDone(false);
		setScore(0);
		setFinish(false);
	}

	// const getOptions = () => {
	// 	for(let i = 0; i < questions.length ; i++)
	// 	{
	// 		let temp = getShuffle([questions[i]["correct_answer"], ...questions[i]["incorrect_answers"]])
	// 		setOptions((prev) => [...prev, temp])
	// 	}
	// }
	// console.log(options)

	// if (options.length === 0)
	// {
	// 	getOptions()
	// }
	
	return (
		<>
		<div className="container">
			<div className="header">
				<h1>Quiz for {userName.toUpperCase()}</h1>
				{!Finish ?
					<p>Q{Q+1}. {questions[Q].question}</p>
					:
					<>
					<p style={{marginTop:30}}>Test Done !!!</p>
					<p style={{fontSize:30, justifyContent:'center'}}> You scored : {Score}/{questions.length} = {Score*10}%</p>
					</>
				}
			</div>
			{!Finish && (
				<ul className="questions">
					{options[Q].map((option, index) =>{
						let cName = "";
						if (Done) {
							if (index === answers[Q])
							{
								cName = "correct";
							}
							else if (index === A)
							{
								{console.log('A : ', A)}
								cName = "incorrect";
							}
						}
						{console.log(cName)}
						return <li key={index} className ={cName} onClick={() => answerClick(index)}>{option}</li>
					})}
				</ul>
			)}
			{!Finish ?
				(Q === questions.length - 1 ?
					<button onClick={nextQuestion}>Finish Quiz</button>
					:
					<button onClick={nextQuestion}>Next Question</button>
				)
				:
				<button onClick={resetSelection}>Restart Quiz</button>
			}
		</div>
		</>
	)
}

export default Quiz