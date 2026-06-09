import React, { useState } from 'react'

const EnrollForm = () => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		course: '',
		number: '',
	})

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		})
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		console.log('Enrollment Data:', formData)
		alert('ফর্ম সফলভাবে জমা হয়েছে!')
	}

	return (
		<div>
			<div className="fl w-100 w-100-ns pa2">
				<form onSubmit={handleSubmit} className="measure center">
					<p>
						কোর্সে অ্যাক্সেস পেতে একটি ExamHunt অ্যাকাউন্ট প্রয়োজন। অনুগ্রহ করে
						আপনার ইমেইল ঠিকানা সঠিক আছে কিনা যাচাই করুন, কারণ আমরা আপনার অর্ডার
						নিশ্চিতকরণ এখানে পাঠাব। সাইন আপ করার মাধ্যমে আপনি আমাদের ব্যবহার
						নীতিমালা এবং গোপনীয়তা নীতি মেনে চলতে সম্মত হন।
					</p>

					<label htmlFor="name" className="db fw6 lh-copy f6">
						নাম:
					</label>
					<input
						type="text"
						id="name"
						name="name"
						value={formData.name}
						onChange={handleChange}
						className="pa2 input-reset ba bg-transparent hover-bg-black hover-white w-100"
						required
					/>

					<label htmlFor="email" className="db fw6 lh-copy f6">
						ইমেইল:
					</label>
					<input
						type="email"
						id="email"
						name="email"
						value={formData.email}
						onChange={handleChange}
						className="pa2 input-reset ba bg-transparent hover-bg-black hover-white w-100"
						required
					/>

					<label htmlFor="course" className="db fw6 lh-copy f6">
						কোর্স:
					</label>
					<select
						id="course"
						name="course"
						value={formData.course}
						onChange={handleChange}
						className="pa2 input-reset ba bg-transparent hover-bg-black hover-white w-100"
						required
					>
						<option value="">কোর্স নির্বাচন করুন</option>
						<option value="science">বিজ্ঞান</option>
						<option value="math">গণিত</option>
						<option value="islam">ইসলাম</option>
						<option value="social-science">সমাজবিজ্ঞান</option>
						<option value="english">ইংরেজি</option>
						<option value="bangla">বাংলা</option>
					</select>

					<label htmlFor="number" className="db fw6 lh-copy f6">
						ফোন নম্বর:
					</label>
					<input
						type="tel"
						id="number"
						name="number"
						value={formData.number}
						onChange={handleChange}
						className="pa2 input-reset ba bg-transparent hover-bg-black hover-white w-100"
						required
					/>

					<button type="submit" className="button is-primary mt3">
						জমা দিন
					</button>
				</form>
			</div>
		</div>
	)
}

export default EnrollForm
