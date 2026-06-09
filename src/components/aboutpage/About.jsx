import React from 'react'
import Footer from '../landingpage/Footer'

const About = () => {
	return (
		<div>
			{/* Hero Section */}
			<section
				style={{
					padding: '80px 20px',
				}}
			>
				<div
					style={{
						maxWidth: '1200px',
						margin: '0 auto',
						display: 'grid',
						gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
						gap: '40px',
						alignItems: 'center',
					}}
				>
					{/* Left Side */}
					<div>
						<h2
							style={{
								fontSize: '2.5rem',
								fontWeight: '700',
								color: 'black',
								marginBottom: '20px',
							}}
						>
							হান্ট এক্সাম <span style={{ color: 'white' }}>সম্পর্কে</span>
						</h2>

						<p
							style={{
								fontSize: '1rem',
								color: '#000',
								lineHeight: '1.9',
								marginBottom: '20px',
							}}
						>
							হান্ট এক্সাম একটি আধুনিক অনলাইন শিক্ষা প্ল্যাটফর্ম, যা
							শিক্ষার্থীদের SSC ও সমমানের পরীক্ষার প্রস্তুতিকে সহজ, কার্যকর এবং
							ফলপ্রসূ করতে তৈরি।
						</p>

						<p
							style={{
								fontSize: '1rem',
								color: '#000',
								lineHeight: '1.9',
								marginBottom: '20px',
							}}
						>
							আমাদের লক্ষ্য শিক্ষার্থীদের সঠিক নির্দেশনা, নিয়মিত অনুশীলন এবং
							পরীক্ষার মতো অভিজ্ঞতা প্রদান করা, যাতে তারা আত্মবিশ্বাসের সাথে
							পরীক্ষায় ভালো ফলাফল করতে পারে।
						</p>

						<button
							style={{
								marginTop: '30px',
								padding: '12px 25px',
								backgroundColor: '#fff',
								color: '#000',
								border: 'none',
								borderRadius: '5px',
								fontSize: '1rem',
								cursor: 'pointer',
								fontWeight: '600',
							}}
						>
							আরও জানুন
						</button>
					</div>

					{/* Right Side */}
					<div>
						<img
							src="https://images.unsplash.com/photo-1779905676205-890beb59463d?w=500&auto=format&fit=crop&q=60"
							alt="শিক্ষার্থীরা পড়াশোনা করছে"
							style={{
								width: '100%',
								borderRadius: '15px',
								boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
							}}
						/>
					</div>
				</div>
			</section>

			{/* Mission Section */}
			<section
				style={{
					padding: '60px 20px',

					textAlign: 'center',
				}}
			>
				<h2
					style={{
						fontSize: '2rem',
						fontWeight: '700',
						marginBottom: '20px',
						color: '#000',
					}}
				>
					আমাদের মিশন
				</h2>
				<p
					style={{
						fontSize: '1.1rem',
						color: '#000',
						maxWidth: '800px',
						margin: '0 auto',
						lineHeight: '1.8',
					}}
				>
					আমরা চাই প্রতিটি শিক্ষার্থী আত্মবিশ্বাসের সাথে তার পরীক্ষা দিতে পারে।
					হান্ট এক্সাম শিক্ষার্থীদের জন্য একটি শক্তিশালী সহায়ক প্ল্যাটফর্ম
					যেখানে তারা মক টেস্ট, বিষয়ভিত্তিক অনুশীলন, এবং পারফরম্যান্স বিশ্লেষণের
					মাধ্যমে নিজেকে উন্নত করতে পারে।
				</p>
			</section>

			{/* Vision Section */}
			<section
				style={{
					padding: '60px 20px',

					textAlign: 'center',
				}}
			>
				<h2
					style={{
						fontSize: '2rem',
						fontWeight: '700',
						marginBottom: '20px',
						color: '#000',
					}}
				>
					আমাদের ভিশন
				</h2>
				<p
					style={{
						fontSize: '1.1rem',
						color: '#000',
						maxWidth: '800px',
						margin: '0 auto',
						lineHeight: '1.8',
					}}
				>
					আমাদের লক্ষ্য হলো বাংলাদেশের প্রতিটি শিক্ষার্থীকে সমান সুযোগে পরীক্ষার
					প্রস্তুতি দেওয়া। আমরা চাই যে শিক্ষার্থীরা আমাদের প্ল্যাটফর্ম ব্যবহার
					করে সহজেই জ্ঞান অর্জন করতে পারে, দক্ষতা বৃদ্ধি করতে পারে এবং পরীক্ষা
					সফলভাবে উত্তীর্ণ হতে পারে।
				</p>
			</section>

			{/* Why Choose Us Section */}
			<section
				style={{
					padding: '60px 20px',

					textAlign: 'center',
				}}
			>
				<h2
					style={{
						fontSize: '2rem',
						fontWeight: '700',
						marginBottom: '40px',
						color: '#000',
					}}
				>
					কেন আমাদের বেছে নেবেন?
				</h2>
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
						gap: '30px',
						maxWidth: '1000px',
						margin: '0 auto',
					}}
				>
					<div
						style={{
							backgroundColor: '#fff',
							padding: '25px',
							borderRadius: '10px',
							boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
						}}
					>
						<p style={{ color: '#555', lineHeight: '1.6' }}>
							বাস্তব পরীক্ষার মতো টেস্টে অংশ নিয়ে আপনার প্রস্তুতি যাচাই করুন।
						</p>
					</div>
					<div
						style={{
							backgroundColor: '#fff',
							padding: '25px',
							borderRadius: '10px',
							boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
						}}
					>
						<h3
							style={{
								fontWeight: '600',
								marginBottom: '15px',
								color: '#bd1217',
							}}
						>
							পারফরম্যান্স বিশ্লেষণ
						</h3>
						<p style={{ color: '#555', lineHeight: '1.6' }}>
							আপনার দুর্বল বিষয় চিহ্নিত করুন এবং আরও উন্নতি করুন।
						</p>
					</div>
					<div
						style={{
							backgroundColor: '#fff',
							padding: '25px',
							borderRadius: '10px',
							boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
						}}
					>
						<h3
							style={{
								fontWeight: '600',
								marginBottom: '15px',
								color: '#bd1217',
							}}
						>
							বিশেষজ্ঞ শিক্ষক
						</h3>
						<p style={{ color: '#555', lineHeight: '1.6' }}>
							অভিজ্ঞ শিক্ষক এবং কোচিং সহায়তায় নিজেকে আরও দক্ষ করুন।
						</p>
					</div>
				</div>
			</section>

			<Footer />
		</div>
	)
}

export default About
