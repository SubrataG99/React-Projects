const Hero = () => {
	return (
		<main className="hero container">
			<div className="heroContent">
				<h1>
					YOUR FEET DESERVES THE BEST
				</h1>
				<p>
					Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores in alias magni nihil officiis nemo deserunt, ipsa architecto dolorum neque eos quaerat consequuntur saepe a ducimus, suscipit itaque? Quisquam, cupiditate!
				</p>
				<div className="heroButton">
					<button className="shop">Shop Now</button>
					<button className="category">Category</button>
				</div>
				<div className="shopping">
					<p>Also available on</p>
					<div className="brandIcons">
						<img src="/images/amazon.png" />
						<img src="/images/flipkart.png" />
					</div>
				</div>
			</div>
			<div className="heroImage">
				<img src="/images/shoe.png" />
			</div>
		</main>
	)
}
export default Hero