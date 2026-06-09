import React from 'react'
import { Link } from 'react-router-dom'
import Footer from '../landingpage/Footer'

const courses = [
	{
		id: 1,
		title: 'বাংলা',
		desc: 'মডেল টেস্ট ও সমাধানসহ সম্পূর্ণ এসএসসি বাংলা প্রস্তুতি।',
	},
	{
		id: 2,
		title: 'ইংরেজি',
		desc: 'সহজভাবে ব্যাকরণ, লেখা এবং বোঝাপড়ার দক্ষতা উন্নত করুন।',
	},
	{
		id: 3,
		title: 'গণিত',
		desc: 'গাণিতিক সমস্যা অনুশীলন করুন এবং সমস্যা সমাধানের গতি বৃদ্ধি করুন।',
	},
	{
		id: 4,
		title: 'পদার্থবিজ্ঞান',
		desc: 'পরীক্ষা কেন্দ্রিক অনুশীলন প্রশ্নের মাধ্যমে ধারণা বোঝুন।',
	},
	{
		id: 5,
		title: 'রসায়ন',
		desc: 'সূত্র, বিক্রিয়া এবং গুরুত্বপূর্ণ বোর্ড প্রশ্ন শিখুন।',
	},
	{
		id: 6,
		title: 'জীববিজ্ঞান',
		desc: 'ডায়াগ্রাম, এমসিকিউ এবং গুরুত্বপূর্ণ এসএসসি অধ্যায় প্রস্তুত করুন।',
	},
]

const CoursePage = () => {
	return (
		<div style={{}}>
			{/* Hero Section */}
			<section
				style={{
					backgroundSize: 'cover',
					backgroundPosition: 'center',

					color: 'white',
					padding: '120px 20px',
					textAlign: 'center',
				}}
			>
				<h1
					style={{
						fontSize: '4rem',
						fontWeight: '700',
						color: '#DEDBD2',
					}}
				>
					আমাদের কোর্সসমূহ
				</h1>

				<p
					style={{
						maxWidth: '700px',
						margin: '20px auto',
						fontSize: '1.1rem',
						lineHeight: '1.8',
					}}
				>
					আমাদের এসএসসি প্রস্তুতি কোর্সগুলি অন্বেষণ করুন, যা শিক্ষার্থীদের
					স্মার্ট অনুশীলন এবং উন্নত ফলাফল অর্জনে সহায়তা করে।
				</p>
			</section>

			{/* Courses */}
			<section className="container py-5">
				<div className="row">
					{courses.map((course) => (
						<div className="col-12 col-sm-6 col-lg-4 mb-4" key={course.id}>
							<div
								className="card h-100"
								style={{
									border: 'none',
									borderRadius: '15px',
									overflow: 'hidden',
									// boxShadow: 'rgba(255, 255, 255, 0.56) 0px 22px 70px 4px',
									transition: '0.3s',
								}}
							>
								<div
									style={{
										height: '200px',
										background: 'linear-gradient(135deg, #860a0e, #df151c)',
										display: 'flex',
										justifyContent: 'center',
										alignItems: 'center',
										color: 'white',
										fontSize: '2rem',
										fontWeight: '700',
									}}
								>
									{course.title}
								</div>

								<div className="card-body">
									<h4 className="card-title">{course.title}</h4>

									<p
										className="card-text"
										style={{
											color: '#555',
											lineHeight: '1.7',
										}}
									>
										{course.desc}
									</p>

									<div className="mt-4 d-flex gap-2">
										<Link
											to={`/course/${course.id}`}
											className="btn btn-danger"
										>
											কোর্স দেখুন
										</Link>

										<button className="btn btn-outline-dark">আরও পড়ুন</button>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</section>
			<Footer />
		</div>
	)
}

export default CoursePage
