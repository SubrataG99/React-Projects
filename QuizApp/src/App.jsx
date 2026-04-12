// import './App.css'
// import './index.css'
import { useState } from 'react'
import HomePage from './components/homepage/HomePage'
import Quiz from './components/QnA/Quiz'

function App() {

	const [change, setChange] = useState(false)
	const [Name, setName] = useState("")
	const [questions, setQuestions] = useState([])
	const [options, setOptions] = useState([])
	const [answer, setAnswer] = useState([])

	const repQ = (array) => {
		let newArr = array
		for (let i = 0 ; i < array.length ; i++) {
			// console.log(array[i])
			// &amp;
			newArr[i]["question"] = array[i]["question"].replaceAll("&quot;", "\"")
			newArr[i]["question"] = array[i]["question"].replaceAll("&amp;", "&")
			newArr[i]["question"] = array[i]["question"].replaceAll("&ldquo;", "\"")
			newArr[i]["question"] = array[i]["question"].replaceAll("&rdquo;", "\"")
			newArr[i]["question"] = array[i]["question"].replaceAll("&#039;", "'")
			newArr[i]["correct_answer"] = array[i]["correct_answer"].replaceAll("&quot;", "\"")
			newArr[i]["correct_answer"] = array[i]["correct_answer"].replaceAll("&amp;", "&")
			newArr[i]["correct_answer"] = array[i]["correct_answer"].replaceAll("&ldquo;", "\"")
			newArr[i]["correct_answer"] = array[i]["correct_answer"].replaceAll("&rdquo;", "\"")
			newArr[i]["correct_answer"] = array[i]["correct_answer"].replaceAll("&#039;", "'")
			for (let j = 0 ; j < newArr[i]["incorrect_answers"].length ; j++) {
				newArr[i]["incorrect_answers"][j] = array[i]["incorrect_answers"][j].replaceAll("&quot;", "\"")
				newArr[i]["incorrect_answers"][j] = array[i]["incorrect_answers"][j].replaceAll("&amp;", "&")
				newArr[i]["incorrect_answers"][j] = array[i]["incorrect_answers"][j].replaceAll("&ldquo;", "\"")
				newArr[i]["incorrect_answers"][j] = array[i]["incorrect_answers"][j].replaceAll("&rdquo;", "\"")
				newArr[i]["incorrect_answers"][j] = array[i]["incorrect_answers"][j].replaceAll("&#039;", "'")
			}
		}
		return newArr
	}

	// To shuffle correct and wrong answers to get the options
	const getShuffle = (op) => {
		// console.log(op)
		return op.sort(() => Math.random() - 0.5)
	}

	const getOptions = () => {
		for(let i = 0; i < questions.length ; i++)
		{
			let temp = getShuffle([questions[i]["correct_answer"], ...questions[i]["incorrect_answers"]])
			setOptions((prev) => [...prev, temp])
		}
	}
	// console.log(options)
	
	// To get indexes of correct answers
	const getAnswers = () => {
		for (let i=0 ; i < questions.length ; i++)
		{
			for (let j = 0; j < 4; j++)
			{
				// console.log(i, j, options[i][j])
				if (options[i][j] === questions[i]["correct_answer"])
				{
					let temp = j;
					// console.log('Correct answer and position :', j, options[i][j])
					setAnswer((prev) => [...prev, temp])
				}
			}
		}
		console.log(answer)
	}

	
	const startQuiz = (data, q) => {
		if (change === false)
		{
			setQuestions(repQ(q));
			if (data === '') {
				setName('Anonymous User')
				console.log('Setting username to Anonymous')
			} else {
				setName(data)
			}
			setChange((prev) => !prev);
		}
	}

	if (options.length === 0)
	{
		getOptions()
	}
	if ((answer.length === 0) && (options.length === 10))
	{
		getAnswers()	
	}
	
	return (
		<>
			{change ? <Quiz questionList={questions} optionList={options} answerList={answer} userName={Name}/> : <HomePage  toggle={startQuiz}/>}
			
			{/* <Quiz />
			<QuizByApi /> */}
		</>
	)
}
export default App