import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'

const Dashboard = () => {
	const navigate = useNavigate()
	const [user, setUser] = useState(null)

	useEffect(() => {
		const token = localStorage.getItem('token')

		if (!token) {
			navigate('/login')
			return
		}

		try {
			const decoded = jwtDecode(token)
			setUser(decoded)
		} catch (err) {
			localStorage.removeItem('token')
			navigate('/login')
		}
	}, [navigate])

	const logout = () => {
		localStorage.removeItem('token')
		navigate('/login')
	}

	return (
		<div
			style={{
				padding: 40,
				minHeight: '100vh',
				background: '#f8f9fa',
			}}
		>
			<h1>ড্যাশবোর্ড</h1>

			{user && (
				<div
					style={{
						background: '#fff',
						padding: 20,
						borderRadius: 10,
						marginTop: 20,
						boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
					}}
				>
					<p>
						<b>ইউজার আইডি:</b> {user.id}
					</p>
					<p>
						<b>ইমেইল:</b> {user.email}
					</p>
				</div>
			)}

			<button
				onClick={logout}
				style={{
					marginTop: 20,
					padding: '10px 20px',
					background: '#bd1217',
					color: '#fff',
					border: 'none',
					borderRadius: 6,
				}}
			>
				লগআউট
			</button>
		</div>
	)
}

export default Dashboard
