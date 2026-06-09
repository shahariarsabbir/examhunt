import React from 'react'
import Footer from '../landingpage/Footer'

const Contact = () => {
	return (
		<div>
			<section
				style={{
					padding: '80px 20px',
				}}
			>
				<div
					style={{
						maxWidth: '1100px',
						margin: '0 auto',
						textAlign: 'center',
					}}
				>
					<h2
						style={{
							fontSize: '2.5rem',
							fontWeight: '700',
							marginBottom: '10px',
							color: '#000',
						}}
					>
						<span
							style={{
								color: 'red',
							}}
						>
							যোগাযোগ
						</span>{' '}
						করুন
					</h2>

					<p
						style={{
							color: 'gray',
							marginBottom: '50px',
							fontSize: '1rem',
						}}
					>
						কোনো প্রশ্ন আছে? আমরা আপনার কথা শুনতে আগ্রহী।
					</p>

					<div
						style={{
							display: 'grid',
							gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
							gap: '40px',
							alignItems: 'center',
						}}
					>
						{/* Contact Info */}
						<div
							style={{
								textAlign: 'left',
								background: '#fff',
								padding: '30px',
								borderRadius: '12px',
								boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
							}}
						>
							<h3
								style={{
									marginBottom: '20px',
									color: '#222',
								}}
							>
								যোগাযোগের তথ্য
							</h3>

							<p style={{ marginBottom: '15px', color: '#555' }}>
								📍 রাজশাহী, বাংলাদেশ
							</p>

							<p style={{ marginBottom: '15px', color: '#555' }}>
								📞 +880 1234-567890
							</p>

							<p style={{ marginBottom: '15px', color: '#555' }}>
								✉️ huntexam@gmail.com
							</p>

							<p style={{ color: '#555', lineHeight: '1.7' }}>
								আমরা সবসময় শিক্ষার্থীদের সহায়তা করতে এবং আপনার প্রশ্নের উত্তর
								দিতে প্রস্তুত।
							</p>
						</div>

						{/* Contact Form */}
						<div
							style={{
								background: '#fff',
								padding: '30px',
								borderRadius: '12px',
								boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
							}}
						>
							<form>
								<input
									type="text"
									placeholder="আপনার নাম"
									style={{
										width: '100%',
										padding: '12px',
										marginBottom: '15px',
										border: '1px solid #ddd',
										borderRadius: '5px',
										fontSize: '1rem',
									}}
								/>

								<input
									type="email"
									placeholder="আপনার ইমেইল"
									style={{
										width: '100%',
										padding: '12px',
										marginBottom: '15px',
										border: '1px solid #ddd',
										borderRadius: '5px',
										fontSize: '1rem',
									}}
								/>

								<textarea
									placeholder="আপনার বার্তা"
									rows="5"
									style={{
										width: '100%',
										padding: '12px',
										marginBottom: '15px',
										border: '1px solid #ddd',
										borderRadius: '5px',
										fontSize: '1rem',
										resize: 'none',
									}}
								></textarea>

								<button
									type="submit"
									style={{
										width: '100%',
										padding: '12px',
										backgroundColor: '#bd1217',
										color: '#fff',
										border: 'none',
										borderRadius: '5px',
										fontSize: '1rem',
										cursor: 'pointer',
										fontWeight: '600',
									}}
								>
									বার্তা পাঠান
								</button>
							</form>
						</div>
					</div>
				</div>
			</section>
			<Footer />
		</div>
	)
}

export default Contact
