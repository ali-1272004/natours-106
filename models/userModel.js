const mongoose = require('mongoose')
const validator = require('validator')
const bcrypt = require('bcryptjs')
const crypto = require('crypto')
const userSchema = new mongoose.Schema({
    name : {
        type:String,
        required: [true,'please provide your name'],
        minlength: [3,'name length can not be less than 3 char'],
        unique: true
    },
    email :{
        type: String,
        required: [true,'please provide your email'],
        validate: [validator.isEmail,'please provide valid email format']
    },
    photo: {
        type:String,
        default: 'default.jpg'
    },
    password:{
        type: String,
        required: [true,'please provide a password'],
        minlength: 8,
        select:false // so it will never showed in any output
    },
    passwordConfirm: {
        type: String,
        required: [true,'please confirm your password'],
        // this only works on create and save so we can not use it on update (findByIdAndUpdate)
        validate:{
            validator: function(value){
                return value === this.password
            },
            message: 'passwords are not the same'
        }
    },
    role:{
        type:String,
        enum:['user','admin','guide','lead-guide']
    },
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
    active:{
        type:Boolean,
        default:true,
        select:false
    }
})
userSchema.pre('save',async function(next){
    if(!this.isModified('password')) return
    this.password = await bcrypt.hash(this.password,12)
    this.passwordConfirm = undefined
    next()
})
// userSchema.pre('save', function(next){
//     if(!this.isModified('password')|| this.isNew) return next()
//     this.passwordChangedAt = Date.now()-1000
//     next()
// })
// instance method => will run for all the docs with a certain collection
userSchema.methods.comparePasswords = async function(currentPassword,userPassword){
    return await bcrypt.compare(currentPassword,userPassword)
}
// check if the user changed his password after generating the token 
userSchema.methods.changedPasswordAfter = function(JWTTimestamp){
    if(this.passwordChangedAt){
        const changedTimestamp = parseInt(this.passwordChangedAt.getTime()/1000,10)
        return JWTTimestamp < changedTimestamp
    }
    return false
}
// create password reset token
userSchema.methods.createPasswordResetToken = function(){
    const resetToken = crypto.randomBytes(32).toString('hex')
    this.passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex')
    this.passwordResetExpires = Date.now()+10*60*1000
    return resetToken
}
userSchema.pre(/^find/,function(next){
    this.find({active:{$ne:false}})
    next()
})
const User = mongoose.model('User',userSchema)
module.exports = User