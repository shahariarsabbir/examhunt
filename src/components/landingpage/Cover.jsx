import React from 'react'
import Feature from './Feature'

const Cover = () => {
	return (
		<div className="">
			<article className="mb-5" style={{ fontFamily: 'Montserrat' }}>
				<header className="vh-100 dt w-100">
					<div
						style={{
							height: '30vh',
							backgroundSize: 'cover',
							backgroundPosition: 'center',
						}}
						className="dtc v-mid cover ph3 ph4-m ph5-l"
					>
						<h1
							className="fw-bolder titlel"
							data-aos="flip-right"
							style={{
								color: '#000',
							}}
						>
							হান্ট এক্সাম একাডেমি দিয়ে পরীক্ষায় সফল হোন{' '}
							<span style={{ display: 'inline-block' }}>
								<button
									className="mb-5 btn-hire-me mt-2"
									style={{
										fontSize: '1.3rem',
										fontFamily: 'ubuntu',
										color: 'black',
										borderRadius: '7px',
										border: '1px solid white',
										padding: '5px 6px',
										transition: '0.3s all ease-in-out',
										backgroundColor: '#A49E8D',
									}}
								>
									কোর্সসমূহ দেখুন
								</button>
							</span>
						</h1>

						<h2
							className="f2 fw6 black animate__animated animate__backInLeft mb-4"
							data-aos="fade-right"
							style={{ fontStyle: 'italic', color: '#000' }}
						>
							আপনার সফলতা পূর্বাভাস করুন
						</h2>

						<div>
							<div
								className="tl fs-4"
								data-aos="fade-left"
								style={{ letterSpacing: '1px', color: '#000' }}
							>
								<p>
									আজই আমাদের সাথে আপনার যাত্রা শুরু করুন। সেরা শিক্ষকদের কাছ
									থেকে শিখুন এবং আপনার লক্ষ্য অর্জন করুন
									<br />
									<div className="mt-4">
										<b
											className="fs-4"
											style={{ fontFamily: 'Sans serif', color: '#000' }}
										>
											হাজারো শিক্ষার্থীর সাথে অনলাইনে শেখা শুরু করুন{' '}
											<a className="btn-hire btn btn-info" href="#">
												ব্লগ পড়ুন
											</a>
										</b>
									</div>
								</p>
							</div>

							<div className="d-flex mb-3 mt5">
								<p className="fs-3" style={{ color: '#000' }}>
									আপনার স্কোর উন্নত করতে প্রস্তুত?{' '}
								</p>

								<button
									className="link f5 ma1 br2 ph3 pv2 mb2 dib white grow"
									style={{
										background: '#bd1217',
										cursor: 'pointer',
										marginLeft: '20px',
									}}
								>
									এখনই শুরু করুন
								</button>
							</div>
						</div>
					</div>
				</header>
			</article>

			{/* card-section */}
			<Feature className="mt-5 mb-5" />
		</div>
	)
}

export default Cover
