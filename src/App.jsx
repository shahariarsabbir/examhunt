import React from 'react'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import { HashRouter } from 'react-router-dom'
import AppRoutes from '../src/routes/AppRoutes'
import Header from './components/landingpage/ResHeader'
import Home from './components/landingpage/Home'

// import Contact from './components/Contact'
// import Courses from './components/Courses'
// import Services from './components/Services'
// import Login from './components/Login'
// import Signup from './components/Signup'

const App = () => {
	return (
		<HashRouter
			future={{
				v7_startTransition: true,
				v7_relativeSplatPath: true,
			}}
		>
			<div className="" style={{}}>
				<Header />

				<AppRoutes />
			</div>
		</HashRouter>
	)
}

export default App
