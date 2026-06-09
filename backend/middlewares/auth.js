const jwt = require('jsonwebtoken')

const SECRET = 'huntexam_secret'

const auth = (req, res, next) => {
	const header = req.headers.authorization

	if (!header) {
		return res.status(401).json({ error: 'No token' })
	}

	try {
		// format: Bearer token
		const token = header.split(' ')[1]

		const decoded = jwt.verify(token, SECRET)

		req.user = decoded

		next()
	} catch (err) {
		return res.status(401).json({ error: 'Invalid token' })
	}
}

module.exports = auth
