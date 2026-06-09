import React from 'react'
import Logo from '../assets/head.jpg'
import { Link } from 'react-router-dom'

const Header = () => {
	return (
		<div className="container">
			<div className="col-12 cols-row-sm-6 ">
				<header
					style={{
						background: 'white',
						backgroundImage: `url(${Logo})`,
						backgroundAttachment: 'fixed',
						backgroundRepeat: 'no-repeat',
						backgroundColor: 'rgba(37, 37, 31, 0.98)',
						backgroundBlendMode: 'multiply',
						position: 'fixed',
						width: '100%',
						zIndex: 1000,
					}}
					className="hd"
				>
					<div
						style={{
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							flexDirection: 'column',
						}}
					>
						<h1
							style={{
								fontSize: '4rem',
								fontWeight: '900',
							}}
						>
							Hunt Exam
						</h1>

						<p
							style={{
								fontSize: '10px',
								letterSpacing: '5px',
								color: '#E2FCEF',
							}}
						>
							আপনার আত্মবিশ্বাস বৃদ্ধি করুন
						</p>

						<nav className="">
							<ul className="list" style={{ display: 'flex', margin: '0' }}>
								<li className="dib">
									<Link to="/" className="link dim white pa3">
										হোম
									</Link>
								</li>
								<li className="dib">
									<Link to="/about" className="link dim white pa3">
										আমাদের সম্পর্কে
									</Link>
								</li>
								<li className="dib">
									<Link to="/contact" className="link dim white pa3">
										যোগাযোগ
									</Link>
								</li>
								<li className="dib">
									<Link to="/courses" className="link dim white pa3">
										কোর্সসমূহ
									</Link>
								</li>
								<li className="dib">
									<Link to="/services" className="link dim white pa3">
										সেবা
									</Link>
								</li>

								<li className="dib" style={{ marginLeft: 'auto' }}>
									<Link
										to="/signup"
										className="link f5 ma1 br2 ph3 pv2 mb2 dib white grow"
										style={{ backgroundColor: '#bd1217' }}
									>
										সাইন আপ
									</Link>
									<Link
										to="/login"
										className="link f5 ma1 br2 ph3 pv2 mb2 dib white bg-navy grow"
										style={{ marginLeft: '0' }}
									>
										লগইন
									</Link>
								</li>
							</ul>
						</nav>
					</div>
				</header>
			</div>
		</div>
	)
}

export default Header
