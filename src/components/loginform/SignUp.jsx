import React, { useState } from 'react'
import api from '../../api'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
	const navigate = useNavigate()

	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')

	const handleSignUp = async (e) => {
		e.preventDefault()

		if (password !== confirmPassword) {
			alert('পাসওয়ার্ড মিলছে না')
			return
		}

		try {
			await api.post('/signup', { name, email, password })

			alert('সাইনআপ সফল হয়েছে')

			navigate('/login')
		} catch (err) {
			alert(err.response?.data?.error || 'সাইনআপ ব্যর্থ হয়েছে')
		}
	}

	return (
		<div
			style={{
				minHeight: '100vh',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				background: '#f8f9fa',
				padding: '40px 20px',
			}}
		>
			<div
				style={{
					width: '100%',
					maxWidth: '450px',
					background: '#fff',
					padding: '40px',
					borderRadius: '15px',
					boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
				}}
			>
				<h1
					style={{
						textAlign: 'center',
						marginBottom: '10px',
						fontWeight: '700',
						color: '#222',
					}}
				>
					অ্যাকাউন্ট তৈরি করুন
				</h1>

				<p
					style={{
						textAlign: 'center',
						color: '#666',
						marginBottom: '30px',
					}}
				>
					Hunt Exam-এ যোগ দিন এবং আজই শেখা শুরু করুন।
				</p>

				<form onSubmit={handleSignUp}>
					{/* Name */}
					<div className="mb-3">
						<label className="form-label">পূর্ণ নাম</label>
						<input
							type="text"
							className="form-control"
							placeholder="আপনার নাম লিখুন"
							onChange={(e) => setName(e.target.value)}
							required
						/>
					</div>

					{/* Email */}
					<div className="mb-3">
						<label className="form-label">ইমেইল ঠিকানা</label>
						<input
							type="email"
							className="form-control"
							placeholder="আপনার ইমেইল লিখুন"
							onChange={(e) => setEmail(e.target.value)}
							required
						/>
					</div>

					{/* Password */}
					<div className="mb-3">
						<label className="form-label">পাসওয়ার্ড</label>
						<input
							type="password"
							className="form-control"
							placeholder="পাসওয়ার্ড তৈরি করুন"
							onChange={(e) => setPassword(e.target.value)}
							required
						/>
					</div>

					{/* Confirm Password */}
					<div className="mb-4">
						<label className="form-label">পাসওয়ার্ড নিশ্চিত করুন</label>
						<input
							type="password"
							className="form-control"
							placeholder="পাসওয়ার্ড পুনরায় লিখুন"
							onChange={(e) => setConfirmPassword(e.target.value)}
							required
						/>
					</div>

					<button
						type="submit"
						className="btn w-100"
						style={{
							backgroundColor: '#bd1217',
							color: '#fff',
							padding: '12px',
							fontWeight: '600',
							borderRadius: '8px',
						}}
					>
						সাইন আপ
					</button>
				</form>

				<p
					style={{
						textAlign: 'center',
						marginTop: '20px',
						color: '#666',
					}}
				>
					ইতিমধ্যে একটি অ্যাকাউন্ট আছে?{' '}
					<span
						style={{
							color: '#bd1217',
							cursor: 'pointer',
							fontWeight: '600',
						}}
						onClick={() => navigate('/login')}
					>
						লগইন করুন
					</span>
				</p>
			</div>
		</div>
	)
}

export default Signup
