//require de mongoose
const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URI);
        console.log("Base de donnée connectée....")
    } catch (error) {
        console.log("Connection de la BD impossible", error)
        process.exit(1)//sortie sii on arrive pas à se connecter à la BD
    }
}

module.exports = connectDB