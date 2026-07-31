const mongoose = require("mongoose");


async function connectDB() {

    await mongoose.connect("mongodb+srv://nijushrivastavaa_db_user:fWqwIBB8vRN76YAE@ytcompletebackend.25il5da.mongodb.net/Samanghar")

    console.log("Connected to DB");

}

module.exports = connectDB;