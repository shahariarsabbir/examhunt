const auth = require('./middlewares/auth')
const express = require('express')
const cors = require('cors')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const pool = require('./db')

const app = express()

app.use(cors())
app.use(express.json())

/* =====================
   TEST ROUTE
===================== */
app.get('/', (req, res) => {
	res.send('Backend is running 🚀')
})

/* =====================
   DB TEST
===================== */
pool.query('SELECT NOW()', (err, res) => {
	if (err) {
		console.error('DB connection failed ❌', err)
	} else {
		console.log('DB connected successfully ✅', res.rows)
	}
})

/* =====================
   SIGNUP
===================== */
app.post('/signup', async (req, res) => {
	const { email, password } = req.body

	try {
		// check duplicate email first
		const existingUser = await pool.query(
			'SELECT * FROM users WHERE email=$1',
			[email],
		)

		if (existingUser.rows.length > 0) {
			return res.status(400).json({
				error: 'Email already exists',
			})
		}

		const hashedPassword = await bcrypt.hash(password, 10)

		const result = await pool.query(
			'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING *',
			[email, hashedPassword],
		)

		res.json({
			message: 'User created successfully',
			user: result.rows[0],
		})
	} catch (err) {
		console.log('SIGNUP ERROR:', err.message)

		res.status(500).json({
			error: err.message,
		})
	}
})
/* =====================
   LOGIN
===================== */
const SECRET = 'huntexam_secret'

app.post('/login', async (req, res) => {
	const { email, password } = req.body

	const user = await pool.query('SELECT * FROM users WHERE email=$1', [email])

	if (user.rows.length === 0) {
		return res.status(400).json({ error: 'User not found' })
	}

	const valid = await bcrypt.compare(password, user.rows[0].password)

	if (!valid) {
		return res.status(400).json({ error: 'Wrong password' })
	}

	const token = jwt.sign({ id: user.rows[0].id }, SECRET, { expiresIn: '1h' })

	res.json({ token })
})

app.get('/me', auth, async (req, res) => {
	try {
		const user = await pool.query(
			'SELECT id, email, created_at FROM users WHERE id=$1',
			[req.user.id],
		)

		res.json(user.rows[0])
	} catch (err) {
		res.status(500).json({ error: 'Server error' })
	}
})

/* =====================
   START SERVER
===================== */
app.listen(5000, () => {
	console.log('Server running on port 5000')
})
