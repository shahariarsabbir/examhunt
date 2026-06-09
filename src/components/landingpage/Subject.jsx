import React from 'react'
import { Link } from 'react-router-dom'

const courses = [
	{
		id: 1,
		title: 'বাংলা',
		desc: 'মডেল টেস্ট এবং সমাধান সহ সম্পূর্ণ এসএসসি বাংলা প্রস্তুতি।',
	},
	{
		id: 2,
		title: 'ইংরেজি',
		desc: 'ব্যাকরণ, লেখা এবং বোঝাপড়ার দক্ষতা সহজভাবে উন্নত করুন।',
	},
	{
		id: 3,
		title: 'গণিত',
		desc: 'গণিত সমস্যা অনুশীলন করুন এবং সমস্যা সমাধানের গতি উন্নত করুন।',
	},
	{
		id: 4,
		title: 'পদার্থবিজ্ঞান',
		desc: 'পরীক্ষা-কেন্দ্রিক অনুশীলন প্রশ্নের মাধ্যমে ধারণা বোঝুন।',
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

const Subject = () => {
	return (
		<>
			{/* Hero / Intro Section */}
			<div
				className="row"
				style={{
					backgroundImage:
						'url(https://images.unsplash.com/photo-1586930040263-3febcb42d2b7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjEwfHxyZWR8ZW58MHx8MHx8fDA%3D)',
					backgroundRepeat: 'no-repeat',
					backgroundPosition: 'center',
					backgroundSize: 'cover',
					color: 'white',
					backgroundAttachment: 'fixed',
					backgroundColor: 'rgba(56, 65, 73, 0.589)',
					backgroundBlendMode: 'multiply',
					padding: '150px 0',
					marginTop: '100px',
				}}
			>
				<p className="tc fs-5 fw-lighter gap-3">
					Hunt Exam শিক্ষার্থীদের অনুশীলন পরীক্ষা, মক এক্সাম এবং ব্যক্তিগত
					শিক্ষণ সমর্থনের মাধ্যমে দৃঢ় ভিত্তি গড়ে তুলতে সহায়তা করে। বাংলাদেশে
					এসএসসি শিক্ষার্থীদের জন্য চূড়ান্ত বোর্ড পরীক্ষার প্রস্তুতি
					শিক্ষাজীবনের অন্যতম গুরুত্বপূর্ণ ধাপ। পাঠ্যপুস্তক অধ্যয়ন এবং অনুশীলন
					সমাধান করা অত্যাবশ্যক হলেও অনেক শিক্ষার্থী একটি শক্তিশালী সরঞ্জামকে
					উপেক্ষা করে যা তাদের কর্মক্ষমতা উল্লেখযোগ্যভাবে উন্নত করতে পারে—মডেল
					টেস্ট পরীক্ষা। এই পরীক্ষাগুলি প্রকৃত এসএসসি বোর্ড পরীক্ষার অনুকরণ করার
					জন্য ডিজাইন করা হয়েছে এবং শিক্ষার্থীদের একটি কাঠামোবদ্ধ এবং কার্যকর
					উপায়ে প্রস্তুতি নিতে সহায়তা করে। মডেল টেস্ট শুধুই অনুশীলন পত্র নয়।
					এগুলি পরীক্ষার প্রস্তুতি, আত্মবিশ্বাস বৃদ্ধি এবং কর্মক্ষমতা উন্নয়নে
					গুরুত্বপূর্ণ ভূমিকা রাখে।
				</p>
			</div>

			{/* Courses Section */}
			<div
				className="p-3"
				style={{
					marginTop: '50px',
					marginBottom: '50px',
				}}
			>
				<div className="text-center mb-5">
					<div className="border border-danger p-2 d-inline-block">
						<h1 style={{ fontWeight: 600, marginBottom: '11px' }}>
							আমাদের <span style={{ color: 'red' }}>কোর্সসমূহ</span>
						</h1>
					</div>
				</div>

				<section
					className="container py-5"
					style={{
						backgroundColor: 'A49E8D',
					}}
				>
					<div className="row">
						{courses.map((course) => (
							<div className="col-12 col-sm-6 col-lg-4 mb-4" key={course.id}>
								<div
									className="card h-100"
									style={{
										border: 'none',
										borderRadius: '15px',
										overflow: 'hidden',
										boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
										transition: '0.3s',
									}}
								>
									{/* Card Header */}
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

									{/* Card Body */}
									<div className="card-body">
										<h4 className="card-title">{course.title}</h4>
										<p
											className="card-text"
											style={{ color: '#555', lineHeight: '1.7' }}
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
											<button className="btn btn-outline-dark">
												আরও পড়ুন
											</button>
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
				</section>
			</div>
		</>
	)
}

export default Subject
