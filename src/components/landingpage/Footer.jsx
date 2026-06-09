import React from 'react'

const Footer = () => {
	return (
		<div>
			<footer
				className="d-flex justify-content-center p-5"
				style={{ backgroundColor: '#D6D5C9', color: '#1b1d1c' }}
			>
				<div className="row mt-5" style={{ maxWidth: '1200px', width: '100%' }}>
					{/* About Section */}
					<div className="col-12 col-md-3 mb-4">
						<h2
							className="fw-bolder"
							style={{ color: '#ee1f26', marginBottom: '15px' }}
						>
							হান্ট এক্সাম একাডেমি
						</h2>
						<p
							style={{
								fontSize: '12px',
								letterSpacing: '1px',
								color: '#0A100D',
							}}
						>
							আপনার আত্মবিশ্বাস বৃদ্ধি করুন
						</p>
						<p>
							হান্ট এক্সাম শিক্ষার্থীদের শক্ত ভিত্তি গড়ে তুলতে সাহায্য করে
							অনুশীলন পরীক্ষা, মক পরীক্ষা এবং ব্যক্তিগত শিক্ষার সহায়তার
							মাধ্যমে।
						</p>
					</div>

					{/* কোর্স Section */}
					<div className="col-12 col-md-3 mb-4 p-4">
						<h3>কোর্স</h3>
						<ul style={{ paddingLeft: '0', listStyle: 'none' }}>
							<li>প্রাথমিক কোর্স</li>
							<li>উন্নত কোর্স</li>

							<li>বিষয়ভিত্তিক অনুশীলন</li>
							<li>কোর্স রূপরেখা</li>
						</ul>
					</div>

					{/* রূপরেখা Section */}
					<div className="col-12 col-md-3 mb-4 p-4">
						<h3>কোর্স রূপরেখা</h3>
						<ul style={{ paddingLeft: '0', listStyle: 'none' }}>
							<li>গণিত</li>
							<li>বিজ্ঞান</li>
							<li>ইংরেজি</li>
							<li>সামাজিক বিজ্ঞান</li>
							<li>প্রযুক্তি শিক্ষা</li>
						</ul>
					</div>

					{/* সময়কাল Section */}
					<div className="col-12 col-md-3 mb-4 p-4">
						<h3>সময়কাল</h3>
						<ul
							style={{ paddingLeft: '0', listStyle: 'none', padding: '12px' }}
						>
							<li>১ মাস</li>
							<li>৩ মাস</li>
							<li>৬ মাস</li>
							<li>১ বছর</li>
							<li>অনলাইন ও অফলাইন কোর্স</li>
						</ul>
					</div>

					{/* Footer Note */}
					<div className="col-12 mt-4 p-3">
						<p className="text-center" style={{ color: '#1b1d1c' }}>
							© ২০২৬ <span style={{ color: 'red' }}>হান্ট এক্সাম একাডেমি </span>{' '}
							সমস্ত অধিকার সংরক্ষিত।
						</p>
					</div>
				</div>
			</footer>
		</div>
	)
}

export default Footer
