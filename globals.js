//globals.js
module.exports = {
    PORT: process.env.PORT || 3000,
    MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/finalExamDB',
    BASIC_AUTH_USER: process.env.BASIC_AUTH_USER || 'admin',
    BASIC_AUTH_PASS: process.env.BASIC_AUTH_PASS || 'exam2021'
};  