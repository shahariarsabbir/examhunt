import React from 'react'
import { AuthProvider } from './AuthContext'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import 'tachyons/css/tachyons.min.css'
import 'animate.css'
import { BrowserRouter, Routes } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './styles/responsive.css'
import '../index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<AuthProvider>
			<App />
		</AuthProvider>
	</React.StrictMode>,
)
