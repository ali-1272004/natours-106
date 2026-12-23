const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
    tour:{
        type: mongoose.Schema.ObjectId,
        ref: 'Tour',
        required: [true,'Booking Must Belong To a Tour']
    },
    user:{
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required:[true,'Booking Must Belong To a User']
    },
    price:{
        type: Number,
        required:[true,'Booking Must have a Price']
    },
    createdAt:{
        type:Date,
        default: Date.now
    },
    paid:{
        type: Boolean,
        default: true
    }
})

// populate tour and user
bookingSchema.pre(/^find/,function(next){
    this.populate('user').populate({
        path: 'tour',
        select: 'name slug imageCover summary duration ratingsAverage startLocation'
    })
    next()
})

const Booking = mongoose.model('Booking',bookingSchema)
module.exports = Booking