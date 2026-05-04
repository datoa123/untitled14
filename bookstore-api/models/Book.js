const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Author'
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    genre: {
        type: String,
        enum: ['fiction', 'non-fiction', 'science', 'history', 'biography']
    },
    inStock: {
        type: Boolean,
        default: true
    },
    rating: {
        type: Number,
        min: 1,
        max: 5
    },
    publishYear: {
        type: Number
    }
}, { timestamps: true } );

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;