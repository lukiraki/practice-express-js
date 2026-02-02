const userModel = require('../models/user.model')

const getAllUser = async (req, res) => {
    try {
        const allUser = await userModel.getAllUser()
        if (!allUser || allUser.length === 0 ) {
            return res.json({
                status : 404,
                success : false,
                message : "Belum ada user terdaftar"
            })
        } 
        return res.json({
            status : 200,
            success : false,
            message : "Menampilkan semua user",
            data : allUser
        })
    } catch (error) {
        return res.json({
            status : 500,
            message : `Internal server error ${error.message}`
        })
    }
}

module.exports = {
    getAllUser
}