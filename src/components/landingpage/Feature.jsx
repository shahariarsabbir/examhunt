import React from 'react'

const Features = () => {
	return (
		<section
			style={{
				padding: '80px 20px',
				textAlign: 'center',
				padding: '80px',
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
				<span style={{ color: 'red' }}>আমাদের </span> বৈশিষ্ট্যসমূহ
			</h2>

			<p
				style={{
					color: '#000',
					marginBottom: '50px',
					fontSize: '1rem',
				}}
			>
				স্মার্টভাবে প্রস্তুতি নিতে এবং আরও ভালো ফলাফল অর্জনের জন্য যা যা
				প্রয়োজন।
			</p>

			<div
				style={{
					display: 'grid',
					gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
					gap: '25px',
					maxWidth: '1200px',
					margin: '0 auto',
				}}
			>
				{/* Feature Card */}
				<div
					style={{
						background: '#fff',
						padding: '30px',
						borderRadius: '12px',
						boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
						transition: '0.3s',
					}}
				>
					<div style={{ fontSize: '3rem' }}>📘</div>

					<h3
						style={{
							marginTop: '20px',
							fontSize: '1.4rem',
							color: '#222',
						}}
					>
						মক পরীক্ষা
					</h3>

					<p
						style={{
							color: '#666',
							marginTop: '10px',
							lineHeight: '1.6',
						}}
					>
						বাস্তব পরীক্ষার মতো প্রশ্ন অনুশীলন করুন এবং আত্মবিশ্বাস বৃদ্ধি করুন।
					</p>
				</div>

				{/* Feature Card */}
				<div
					style={{
						background: '#fff',
						padding: '30px',
						borderRadius: '12px',
						boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
					}}
				>
					<div style={{ fontSize: '3rem' }}>📊</div>

					<h3
						style={{
							marginTop: '20px',
							fontSize: '1.4rem',
							color: '#222',
						}}
					>
						পারফরম্যান্স বিশ্লেষণ
					</h3>

					<p
						style={{
							color: '#666',
							marginTop: '10px',
							lineHeight: '1.6',
						}}
					>
						আপনার অগ্রগতি পর্যবেক্ষণ করুন এবং কোন বিষয়ে উন্নতি প্রয়োজন তা
						চিহ্নিত করুন।
					</p>
				</div>

				{/* Feature Card */}
				<div
					style={{
						background: '#fff',
						padding: '30px',
						borderRadius: '12px',
						boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
					}}
				>
					<div style={{ fontSize: '3rem' }}>🎯</div>

					<h3
						style={{
							marginTop: '20px',
							fontSize: '1.4rem',
							color: '#222',
						}}
					>
						বিষয়ভিত্তিক অনুশীলন
					</h3>

					<p
						style={{
							color: '#666',
							marginTop: '10px',
							lineHeight: '1.6',
						}}
					>
						নির্দিষ্ট বিষয়ের উপর মনোযোগ দিন এবং দুর্বল অধ্যায়গুলো আরও
						শক্তিশালী করুন।
					</p>
				</div>

				{/* Feature Card */}
				<div
					style={{
						background: '#fff',
						padding: '30px',
						borderRadius: '12px',
						boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
					}}
				>
					<div style={{ fontSize: '3rem' }}>⏱</div>

					<h3
						style={{
							marginTop: '20px',
							fontSize: '1.4rem',
							color: '#222',
						}}
					>
						সময় নির্ধারিত পরীক্ষা
					</h3>

					<p
						style={{
							color: '#666',
							marginTop: '10px',
							lineHeight: '1.6',
						}}
					>
						বাস্তব পরীক্ষার পরিবেশে অনুশীলনের মাধ্যমে সময় ব্যবস্থাপনার দক্ষতা
						উন্নত করুন।
					</p>
				</div>
			</div>
		</section>
	)
}

export default Features
