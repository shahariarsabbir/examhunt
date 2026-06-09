import Logo from '../../assets/head.jpg'
import { Link, useNavigate } from 'react-router-dom'
import React, { useEffect, useState } from 'react'
import { useAuth } from '../../AuthContext'

const Header = () => {
	const navigate = useNavigate()
	const token = localStorage.getItem('token')
	const [show, setShow] = useState(true)

	// logout
	const logout = () => {
		localStorage.removeItem('token')
		navigate('/login')
	}

	useEffect(() => {
		let lastScrollY = window.scrollY

		const handleScroll = () => {
			if (window.scrollY > lastScrollY) {
				setShow(false) // scroll down → hide
			} else {
				setShow(true) // scroll up → show
			}
			lastScrollY = window.scrollY
		}

		window.addEventListener('scroll', handleScroll)

		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	return (
		<div>
			<div className="col-12 cols-row-sm-6">
				<header
					style={{
						backgroundImage: `url(${Logo})`,
						backgroundSize: 'cover',
						backgroundPosition: 'center',
						backgroundRepeat: 'no-repeat',
						position: 'relative',
						minHeight: '30vh',
						backgroundColor: 'rgba(145, 145, 145, 0.99)',
						backgroundBlendMode: 'multiply',
					}}
				>
					{/* DARK OVERLAY */}
					<div
						style={{
							position: 'absolute',
							top: 0,
							left: 0,
							width: '100%',
							height: '100%',
							background: 'rgba(0,0,0,0.4)',
						}}
					/>

					{/* CONTENT */}
					<div
						style={{
							position: 'relative',
							zIndex: 2,
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							flexDirection: 'column',
							padding: '20px',
						}}
					>
						<h1
							className="title"
							style={{
								fontSize: '4rem',
								color: '#bd1217',
								fontWeight: '900',
							}}
						>
							Hunt Exam Academy
						</h1>

						<p
							style={{
								fontSize: '15px',
								letterSpacing: '2px',
								color: '#E2FCEF',
							}}
						>
							আপনার আত্মবিশ্বাস বৃদ্ধি করুন
						</p>
					</div>

					{/* NAVBAR */}
					<nav
						className={`navbar navbar-expand-md ${
							show ? 'navbar-show' : 'navbar-hide'
						}`}
						style={{
							padding: '10px 20px',
							backgroundColor: '#959a9d31',
							color: 'white',
						}}
					>
						<button
							className="navbar-toggler"
							type="button"
							data-bs-toggle="collapse"
							data-bs-target="#navMenu"
							style={{
								position: 'absolute',
								top: '10px',
								right: '10px',
								background: 'transparent',
								border: 'none',
							}}
						>
							<span
								className="navbar-toggler-icon"
								style={{ filter: 'invert(1)' }}
							></span>
						</button>

						<div className="navbar-collapse show" id="navMenu">
							<ul
								className="navbar-nav w-100 d-flex align-items-center"
								style={{
									margin: 0,
									padding: 0,
									listStyle: 'none',
								}}
							>
								<li className="dib">
									<Link
										to="/"
										className="btn btn-outline-light white pa3 mx-2  "
									>
										হোম
									</Link>
								</li>

								<li className="dib">
									<Link
										to="/about"
										className="btn btn-outline-light    white pa3 mx-2 "
									>
										আমাদের সম্পর্কে
									</Link>
								</li>

								<li className="dib">
									<Link
										to="/contact"
										className="btn btn-outline-light   white pa3 mx-2  "
									>
										যোগাযোগ
									</Link>
								</li>

								<li className="dib">
									<Link
										to="/course"
										className="btn btn-outline-light   white pa3  mx-2  "
									>
										কোর্সসমূহ
									</Link>
								</li>

								<li className="dib">
									<Link
										to="/service"
										className="btn btn-outline-light   white pa3  mx-2"
									>
										সেবা
									</Link>
								</li>

								<li
									className="ms-md-auto d-flex gap-2"
									style={{ marginLeft: 'auto' }}
								>
									{!token ? (
										<>
											<Link
												to="/signup"
												className="link f5 ma1 br2 ph3 pv2 mb2 dib white grow"
												style={{ backgroundColor: '#bd1217' }}
											>
												সাইন আপ
											</Link>

											<Link
												to="/login"
												className="link f5 ma1 br2 ph3 pv2 mb2 dib white btn btn-light grow"
											>
												লগইন
											</Link>
										</>
									) : (
										<>
											<Link
												to="/dashboard"
												className="link white ph3 pv2 bg-blue br2"
											>
												ড্যাশবোর্ড
											</Link>

											<button
												onClick={logout}
												className="bg-red white ph3 pv2 br2"
											>
												লগআউট
											</button>
										</>
									)}
								</li>
							</ul>
						</div>
					</nav>
				</header>
			</div>
		</div>
	)
}

export default Header
