const mysql = require('mysql2/promise')
require('dotenv').config()
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
})
pool.withTransaction = async(callback) => {
    const connection = await pool.getConnection()
    try {
        await connection.beginTransaction()
        const result = await callback(connection)
        await connection.commit()
        return result
    } catch (err) {
        await connection.rollback()
        throw err
    } finally {
        connection.release()
    }
}
pool.testConnection = async() => {
    const connection = await pool.getConnection()
    connection.release()
}
module.exports = pool