import React from 'react'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import About from '../components/aboutpage/About'
import Contact from '../components/contactpage/Contact'
import Home from '../components/landingpage/Home'
import Course from '../components/coursepage/Course'
import Service from '../components/servicepage/Service'
import Login from '../components//loginform/Login'
import Signup from '../components/loginform/SignUp'
import Dashboard from '../components/dashboardpage/Dashboard'
import PrivateRoute from './PrivateRoute'

const AppRoutes = () => {
	return (
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/about" element={<About />} />
			<Route path="/contact" element={<Contact />} />
			<Route path="/course" element={<Course />} />
			<Route path="/service" element={<Service />} />
			<Route path="/login" element={<Login />} />
			<Route path="/signup" element={<Signup />} />
			<Route path="/dasboard" element={<Dashboard />} />
			<Route
				path="/dashboard"
				element={
					<PrivateRoute>
						<Dashboard />
					</PrivateRoute>
				}
			/>
		</Routes>
	)
}

export default AppRoutes
