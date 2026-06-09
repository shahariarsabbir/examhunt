import React, { Component } from 'react'
import Cover from './Cover.jsx'
import Subject from './Subject.jsx'
import Footer from './Footer.jsx'
import Header from './ResHeader'
import { HashRouter } from 'react-router-dom'
import WhySection from './WhySection.jsx'
import AOS from 'aos'
import 'aos/dist/aos.css'

AOS.init()
class Home extends Component {
	render() {
		return (
			<>
				<div>
					<Cover />
					<Subject />
					<WhySection />
					<Footer />
				</div>
			</>
		)
	}
}

export default Home
