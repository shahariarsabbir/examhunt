const { Pool } = require('pg')

const pool = new Pool({
	user: 'sm',
	host: 'localhost',
	database: 'examhunt',
	password: '123',
	port: 5432,
})

module.exports = pool
