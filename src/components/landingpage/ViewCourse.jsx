import React, { useState } from 'react'
import EnrollForm from './EnrollForm.jsx'

const ViewCourse = ({ title }) => {
	const [open, setOpen] = useState(false)
	const [showEnroll, setShowEnroll] = useState(false)

	return (
		<div>
			{/* OPEN BUTTON */}
			<button className="button is-primary" onClick={() => setOpen(true)}>
				কোর্স দেখুন
			</button>

			{/* MODAL */}
			<div className={`modal ${open ? 'is-active' : ''}`}>
				<div className="modal-background" onClick={() => setOpen(false)}></div>

				<div className="modal-card">
					<header className="modal-card-head">
						<p className="modal-card-title">{title}</p>

						<button
							className="delete"
							aria-label="close"
							onClick={() => setOpen(false)}
						></button>
					</header>

					<section className="modal-card-body">
						<p>
							কোর্সের বিস্তারিত... এখানে আপনি এই কোর্স সম্পর্কে সম্পূর্ণ তথ্য
							পাবেন। এই কোর্সটি শিক্ষার্থীদের জন্য ধাপে ধাপে শেখার সুযোগ তৈরি
							করে এবং পরীক্ষার প্রস্তুতিকে আরও সহজ ও কার্যকর করে তোলে।
						</p>
					</section>

					<section className="modal-card-body">
						{showEnroll && <EnrollForm />}
					</section>

					<footer className="modal-card-foot">
						<div>
							<button
								className="button is-success"
								onClick={() => setShowEnroll(true)}
							>
								এনরোল করুন
							</button>

							<span
								style={{
									border: '1px solid gray',
									padding: '7px',
									borderRadius: '3px',
									marginLeft: '5px',
									display: 'inline-block',
								}}
							>
								কোর্স ফি: ৩০০ টাকা
							</span>
						</div>
					</footer>
				</div>
			</div>
		</div>
	)
}

export default ViewCourse
