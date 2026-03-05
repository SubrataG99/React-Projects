import styles from './Button.module.css'

const Button = ({isOutline, icon, text, ...rest}) => {
	// console.log(props)
  return (
	  <button {...rest} className={isOutline ? styles.outline : styles.filled}>
		{icon}
		{text}
	</button>
  )
}

export default Button