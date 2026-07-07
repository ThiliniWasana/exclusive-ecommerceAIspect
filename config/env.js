require('dotenv').config()

const required = ['DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME', 'JWT_SECRET']

function validateEnv() {
    const missing = required.filter((key) => !process.env[key])
    if (missing.length > 0) {
        throw new Error(`Missing required environment variables: ${missing.join(', ')}`)
    }

    if (process.env.JWT_SECRET.length < 32) {
        console.warn('Warning: JWT_SECRET should be at least 32 characters for production use.')
    }
}

module.exports = { validateEnv }
