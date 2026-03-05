import Button from '../Button/Button'
import styles from './ContactForm.module.css'
import { IoCall } from "react-icons/io5";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { IoMail } from "react-icons/io5";
import { useState } from 'react'

const ContactForm = () => {
	const [name, setName] = useState("")
	const [mail, setMail] = useState("")
	const [tarea, setTarea] = useState("")

	const sub = (event) => {
		event.preventDefault();
		setName(event.target[0].value);
		setMail(event.target[1].value);
		setTarea(event.target[2].value);
	};
  return (
	<section className={`${styles.container}`}>
		<div className={styles.contactForm}>
			<div className={styles.topView}>
				<Button text='Via Call' icon={<IoCall fontSize='24px' />} />
				<Button text='Via Chat' icon={<IoChatbubbleEllipsesOutline fontSize='24px' />} />
			</div>
			<Button text='Via Mail' icon={<IoMail fontSize='24px' />} isOutline={true} />
			<form onSubmit={sub}>
				<div className={styles.formControl}>
					<label htmlFor="name">Name</label>
					<input type="text" name="name" placeholder='Enter name' />
				</div>
				<div className={styles.formControl}>
					<label htmlFor="name">E-Mail</label>
					<input type="text" name="mail" id="mail" placeholder='Enter mail' />
				</div>
				<div className={styles.formControl}>
					<label htmlFor="name">Text</label>
					<textarea type="text" name="text" id="text" placeholder='Enter Text' rows={8} />
				</div>
				<div style={{display: "flex", justifyContent: "end"}}>
					<Button text='Submit' />
				</div>
				<div>
					{/* {name + "" + email + "" + tarea}; */}
					{"Name : " + name}
					<br />
					{"E-mail : " + mail}
					<br />
					{"Text : " + tarea}
				</div>
			</form>
		</div>
		<div className={styles.contactImage}>
			<img src='../public/images/ccare.png' />
		</div>
	</section>
  )
}

export default ContactForm