const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    name: {
        name: String,
        email: String,
        message: String
    }
});

module.exports = mongoose.model('Contact', contactSchema);