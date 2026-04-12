import { useState } from "react";
import "./Homepage.css"
// import {useNavigate, Router} from "react-router-dom"
// import Quiz from '../../components/QnA/Quiz'

const HomePage = ({toggle}) => {

	const [formData, setFormData] = useState({
		userName: ''
		// selectedOption: '',
	});
	
	const handleChange = (event) => {
		const { name, value } = event.target; // Destructure name and value
		setFormData(prevData => ({
			...prevData, // Keep other form data properties
			[name]: value// Update the specific property using the input's name
		}));
	};

	const [questions, setQuestions] = useState([])
	const fetchData = async () => {
		const jsonData = await fetch('https://opentdb.com/api.php?amount=10&difficulty=medium&type=multiple');
		if (jsonData.ok) {
			console.log('Fetched Questions')
			const jd = await jsonData.json();
			// console.log(jd.results)
			setQuestions(jd.results)
		} else {
			console.error("Internal server error : Reload page to start quiz");
		}
	}

	if (questions.length === 0)
	{
		console.log('Fetching Questions...')
		fetchData()
	}

// 	// Take a Demo question JSON format to check if the script is working
// 	const questions = [
// 	{
// 	  "type": "multiple",
// 	  "difficulty": "medium",
// 	  "category": "Geography",
// 	  "question": "Which of these Japanese islands is the largest by area?",
// 	  "correct_answer": "Shikoku",
// 	  "incorrect_answers": [
// 		"Iki",
// 		"Odaiba",
// 		"Okinawa"
// 	  ]
// 	},
// 	{
// 	  "type": "multiple",
// 	  "difficulty": "medium",
// 	  "category": "Entertainment: Video Games",
// 	  "question": "Which company developed and published Game Dev Tycoon?",
// 	  "correct_answer": "Greenheart Games",
// 	  "incorrect_answers": [
// 		"Greenland Games",
// 		"The Tycoonists",
// 		"MomCorp"
// 	  ]
// 	},
// 	{
// 	  "type": "multiple",
// 	  "difficulty": "medium",
// 	  "category": "General Knowledge",
// 	  "question": "Which famed architect, who died in 2019 aged 102, designed the glass pyramid at the Louvre museum in Paris?",
// 	  "correct_answer": "I. M. Pei",
// 	  "incorrect_answers": [
// 		"Pascale Gu&eacute;dot",
// 		"Frank Gehry",
// 		"Wang Shu"
// 	  ]
// 	},
// 	{
// 	  "type": "multiple",
// 	  "difficulty": "medium",
// 	  "category": "Geography",
// 	  "question": "What is the state capital of South Dakota?",
// 	  "correct_answer": "Pierre",
// 	  "incorrect_answers": [
// 		"Sioux Falls",
// 		"Rapid City",
// 		"Watertown"
// 	  ]
// 	},
// 	{
// 	  "type": "multiple",
// 	  "difficulty": "medium",
// 	  "category": "Entertainment: Television",
// 	  "question": "Who plays the character of Dennis Reynolds on It&#039;s Always Sunny in Philadelphia?",
// 	  "correct_answer": "Glenn Howerton",
// 	  "incorrect_answers": [
// 		"Rob McElhenney",
// 		"Charlie Day",
// 		"Danny DeVito"
// 	  ]
// 	},
// 	{
// 	  "type": "multiple",
// 	  "difficulty": "medium",
// 	  "category": "Vehicles",
// 	  "question": "What manufacturer made the car used in Back to the Future?",
// 	  "correct_answer": "DeLorean",
// 	  "incorrect_answers": [
// 		"Ford",
// 		"Toyota",
// 		"Daihatsu"
// 	  ]
// 	},
// 	{
// 	  "type": "multiple",
// 	  "difficulty": "medium",
// 	  "category": "Science: Computers",
// 	  "question": "All of the following programs are classified as raster graphics editors EXCEPT:",
// 	  "correct_answer": "Inkscape",
// 	  "incorrect_answers": [
// 		"Paint.NET",
// 		"GIMP",
// 		"Adobe Photoshop"
// 	  ]
// 	},
// 	{
// 	  "type": "multiple",
// 	  "difficulty": "medium",
// 	  "category": "Entertainment: Board Games",
// 	  "question": "In poker, &quot;EV&quot; means what?",
// 	  "correct_answer": "Expected Value",
// 	  "incorrect_answers": [
// 		"Equity Value",
// 		"Equivalent Variation",
// 		"Equity Variation"
// 	  ]
// 	},
// 	{
// 	  "type": "multiple",
// 	  "difficulty": "medium",
// 	  "category": "Entertainment: Video Games",
// 	  "question": "Which of these songs does NOT play during the Ruins segments of the 2015 game &quot;Undertale&quot;?",
// 	  "correct_answer": "Another Medium",
// 	  "incorrect_answers": [
// 		"Anticipation",
// 		"Unnecessary Tension",
// 		"Ruins"
// 	  ]
// 	},
// 	{
// 	  "type": "multiple",
// 	  "difficulty": "medium",
// 	  "category": "Vehicles",
// 	  "question": "What nickname was given to Air Canada Flight 143 after it ran out of fuel and glided to safety in 1983?",
// 	  "correct_answer": "Gimli Glider",
// 	  "incorrect_answers": [
// 		"Gimli Microlight",
// 		"Gimli Chaser",
// 		"Gimli Superb"
// 	  ]
// 	}
//   ]
	
	const handleSubmit = (event) => {
		event.preventDefault(); // Prevent default browser form submission
		toggle(formData.userName, questions)
		// if (formData.userName === "") {
		// 	const { name } = event.target; // Destructure name and value
		// 	setFormData({
		// 		[name]: "Anonymous"// Update the specific property using the input's name
		// 	});
		// }
		console.log('Form Data Submitted:', formData);
	};

	return (
		<form onSubmit={handleSubmit}>
			<div className="homeContainer">
				<h1>Welcome</h1>
				<input type="text" name="userName" id="userName" placeholder="What's your name ?" value={formData.userName} onChange={handleChange} />
				<button>Start Quiz</button>
			</div>
		</form>
	)
}

export default HomePage