import React from 'react'
import '../../styles/whysection.css'

const WhySection = () => {
	return (
		<div>
			<section
				className=" mb-3"
				style={{
					color: '#fff',
				}}
			>
				<div className="tc mb-4 py5">
					<h1 className="">
						<span
							style={{
								color: 'white',
								fontWeight: '900',
							}}
						>
							কেন{' '}
						</span>
						আমাদের
						<span style={{ color: '#B2B09B', fontWeight: 'bold' }}>
							{' '}
							বেছে নেবেন
						</span>
					</h1>
				</div>

				<section className="center">
					<article className="bt bb b--black-10">
						<a className="db pv4 ph3 ph0-l no-underline white " href="#0">
							<div className="flex flex-row items-center">
								<div className="pr3-ns mb4 mb0-ns w-100 w-40-ns">
									<img
										src="https://images.unsplash.com/photo-1669144457395-0ea4b03edaac?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI1fHxzdWNjZXNzZnVsfGVufDB8fDB8fHww"
										className="db"
										alt="অভিজ্ঞ ইন্সট্রাক্টর"
									/>
								</div>
								<div className="w-100 w-60-ns pl3-ns">
									<h1 className="f3 fw1 baskerville mt0 lh-title">
										অভিজ্ঞ শিক্ষক
									</h1>
									<p className="f6 f5-l lh-copy">
										অভিজ্ঞ পেশাদারদের কাছ থেকে শিখুন, যারা আপনাকে ধাপে ধাপে
										প্রায়োগিক জ্ঞানের মাধ্যমে গাইড করবেন।
									</p>
								</div>
							</div>
						</a>
					</article>

					<article className="bb b--black-10">
						<a className="db pv4 ph3 ph0-l no-underline  white" href="#0">
							<div className="flex flex-row items-center">
								<div className="w-100 w-60-ns pl3-ns">
									<h1 className="f3 fw1 baskerville mt0 lh-title">
										সাশ্রয়ী শেখা
									</h1>
									<p className="f6 f5-l lh-copy">
										উচ্চ-মানের কোর্সগুলি এমন মূল্যে, যা আপনার বাজেট ভাঙবে না।
									</p>
								</div>
								<div className="pr3-ns mb4 mb0-ns w-100 w-40-ns">
									<img
										src="https://images.unsplash.com/photo-1605514449459-5a9cfa0b9955?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQ1fHxzdWNjZXNzZnVsfGVufDB8fDB8fHww"
										className="db"
										alt="সাশ্রয়ী শেখার ছবি"
									/>
								</div>
							</div>
						</a>
					</article>

					<article className="bb b--black-10">
						<a className="db pv4 ph3 ph0-l no-underline  white" href="#0">
							<div className="flex flex-row items-center">
								<div className="pr3-ns mb4 mb0-ns w-100 w-40-ns">
									<img
										src="https://images.unsplash.com/photo-1777902609361-a8b8b7a697fb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMDh8fHxlbnwwfHx8fHw%3D"
										className="db"
										alt="সার্টিফিকেট"
									/>
								</div>
								<div className="w-100 w-60-ns pl3-ns">
									<h1 className="f3 fw1 baskerville mt0 lh-title">
										সমাপ্তির পর সার্টিফিকেট
									</h1>
									<p className="f6 f5-l lh-copy">
										আপনার রেজুমে এবং ক্যারিয়ার সুযোগ বাড়াতে স্বীকৃত
										সার্টিফিকেট পান।
									</p>
								</div>
							</div>
						</a>
					</article>

					<article className="bb b--black-10">
						<a className="db pv4 ph3 ph0-l no-underline white" href="#0">
							<div className="flex flex-row items-center">
								<div className="w-100 w-60-ns pl3-ns">
									<h1 className="f3 fw1 baskerville mt0 lh-title">
										যেকোনো সময়, যেকোনো জায়গায় শিখুন
									</h1>
									<p className="f6 f5-l lh-copy">
										মোবাইল, ট্যাবলেট বা ডেস্কটপ থেকে আপনার সুবিধামতো শেখা
										চালিয়ে যান।
									</p>
								</div>
								<div className="pr3-ns mb4 mb0-ns w-100 w-40-ns">
									<img
										src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bGVhcm58ZW58MHx8MHx8fDA%3D"
										className="db"
										alt="যেকোনো সময় শেখা"
									/>
								</div>
							</div>
						</a>
					</article>
				</section>
			</section>
		</div>
	)
}

export default WhySection
