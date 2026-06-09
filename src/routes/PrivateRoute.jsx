import React from 'react'
import { Navigate } from 'react-router-dom'

const PrivateRoute = ({ children }) => {
	const token = localStorage.getItem('token')

	// ❌ not logged in → go login page
	if (!token) {
		return <Navigate to="/login" />
	}

	// ✅ logged in → allow access
	return children
}

export default PrivateRoute
