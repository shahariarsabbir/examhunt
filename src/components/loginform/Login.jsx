import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../../api'
import { useAuth } from '../../AuthContext'

const Login = () => {
	const navigate = useNavigate()

	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')

	const handleLogin = async (e) => {
		e.preventDefault()
		setError('')

		try {
			const res = await api.post('/login', {
				email,
				password,
			})

			// 🔥 টোকেন সংরক্ষণ করুন
			localStorage.setItem('token', res.data.token)

			navigate('/dashboard')
		} catch (err) {
			setError(err.response?.data?.error || 'লগইন ব্যর্থ হয়েছে')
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
					স্বাগতম
				</h1>

				<p
					style={{
						textAlign: 'center',
						color: '#666',
						marginBottom: '30px',
					}}
				>
					Hunt Exam-এ শেখা চালিয়ে যেতে লগইন করুন
				</p>

				{/* ❌ এরর দেখান */}
				{error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

				<form onSubmit={handleLogin}>
					{/* ইমেইল */}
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

					{/* পাসওয়ার্ড */}
					<div className="mb-4">
						<label className="form-label">পাসওয়ার্ড</label>
						<input
							type="password"
							className="form-control"
							placeholder="আপনার পাসওয়ার্ড লিখুন"
							onChange={(e) => setPassword(e.target.value)}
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
						লগইন
					</button>
				</form>

				<p
					style={{
						textAlign: 'center',
						marginTop: '20px',
						color: '#666',
					}}
				>
					আপনার অ্যাকাউন্ট নেই?{' '}
					<Link
						to="/signup"
						style={{
							color: '#bd1217',
							fontWeight: '600',
							textDecoration: 'none',
						}}
					>
						সাইন আপ করুন
					</Link>
				</p>
			</div>
		</div>
	)
}

export default Login
