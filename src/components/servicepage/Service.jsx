import React from 'react'
import Footer from '../landingpage/Footer'

const services = [
	{
		id: 1,
		icon: '📘',
		title: 'মক টেস্ট',
		desc: 'বাস্তব পরীক্ষার মতো প্রশ্নের মাধ্যমে অনুশীলন করুন এবং আত্মবিশ্বাস বৃদ্ধি করুন।',
	},
	{
		id: 2,
		icon: '📊',
		title: 'পারফরম্যান্স বিশ্লেষণ',
		desc: 'আপনার অগ্রগতি ট্র্যাক করুন এবং দুর্বল অংশগুলো সহজে চিহ্নিত করুন।',
	},
	{
		id: 3,
		icon: '🎯',
		title: 'টপিকভিত্তিক অনুশীলন',
		desc: 'গুরুত্বপূর্ণ টপিকের উপর মনোনিবেশ করুন এবং প্রস্তুতি মজবুত করুন।',
	},
	{
		id: 4,
		icon: '⏱',
		title: 'সময় নিয়ন্ত্রিত পরীক্ষা',
		desc: 'বোর্ড পরীক্ষার জন্য আপনার গতি ও সময় ব্যবস্থাপনা উন্নত করুন।',
	},
	{
		id: 5,
		icon: '👨‍🏫',
		title: 'বিশেষজ্ঞ পরামর্শ',
		desc: 'অভিজ্ঞ শিক্ষকদের কাছ থেকে সহায়তা এবং দিকনির্দেশনা পান।',
	},
	{
		id: 6,
		icon: '📱',
		title: 'অনলাইন লার্নিং',
		desc: 'যেকোনো ডিভাইস থেকে যেকোনো সময় কোর্স এবং পরীক্ষা অ্যাক্সেস করুন।',
	},
]

const Services = () => {
	return (
		<div style={{}}>
			{/* Hero Section */}
			<section
				style={{
					color: '#000',
					padding: '120px 20px',
					textAlign: 'center',
				}}
			>
				<h1
					style={{
						fontSize: '4rem',
						fontWeight: '700',
					}}
				>
					আমাদের সেবা
				</h1>

				<p
					style={{
						maxWidth: '700px',
						margin: '20px auto',
						fontSize: '1.1rem',
						lineHeight: '1.8',
					}}
				>
					আমরা শিক্ষার্থীদের ভালোভাবে প্রস্তুতি নেওয়া, কার্যকরভাবে অনুশীলন করা
					এবং একাডেমিক সফলতা অর্জনের জন্য স্মার্ট লার্নিং সলিউশন প্রদান করি।
				</p>
			</section>

			{/* Services Section */}
			<section className="container py-5">
				<div className="row">
					{services.map((service) => (
						<div className="col-12 col-sm-6 col-lg-4 mb-4" key={service.id}>
							<div
								className="card h-100 text-center"
								style={{
									border: 'none',
									borderRadius: '15px',
									padding: '30px 20px',
									boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
									transition: '0.3s',
								}}
							>
								<div
									style={{
										fontSize: '4rem',
										marginBottom: '20px',
									}}
								>
									{service.icon}
								</div>

								<h3
									style={{
										fontWeight: '600',
										marginBottom: '15px',
										color: '#222',
									}}
								>
									{service.title}
								</h3>

								<p
									style={{
										color: '#666',
										lineHeight: '1.7',
									}}
								>
									{service.desc}
								</p>

								<button
									className="btn btn-danger mt-3"
									style={{
										backgroundColor: '#bd1217',
										border: 'none',
									}}
								>
									আরও জানুন
								</button>
							</div>
						</div>
					))}
				</div>
			</section>
			<Footer />
		</div>
	)
}

export default Services
