const pool = require('../database/connection')

const getAllUser = () =>
    new Promise((resolve, reject) => {
        const sql = 'SELECT user_id, fullname, email, gender, country, phone FROM users'
        pool.query(sql)
            .then(res => resolve(res.rows))
            .catch(err => reject(err))

    })

module.exports = {
    getAllUser
}