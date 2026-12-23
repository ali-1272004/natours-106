const { token } = require('morgan');
const jwt = require('jsonwebtoken');
const {promisify} = require('util')
const crypto = require('crypto')
const Email = require('./../utils/email')
const User = require('./../models/userModel');
const catchAsync = require('./../utils/catchAsync');
const AppError = require('./../utils/appError')

const generateToken = id =>{
   return jwt.sign({id:id},process.env.JWT_SECRET,{
        expiresIn: process.env.EXPIRES_IN
    })
}
const createSendToken = (user,statusCode,res)=>{
  const token = generateToken(user._id)
  const cookieOptions = {
    expires: new Date(Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000),
    httpOnly: true
  }
  res.cookie('jwt',token,cookieOptions)
  user.password = undefined
  res.status(statusCode).json({
    status: 'success',
    token,
    data: {
      user: user,
    },
  });
}
exports.signup = catchAsync(async (req, res, next) => {
  const newUser = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    passwordConfirm: req.body.passwordConfirm,
    role: 'user'
  });
    const url = `${req.protocol}://${req.get('host')}/me`;
    await new Email(newUser, url).sendWelcome()
  createSendToken(newUser,201,res)

});

exports.logout = (req, res) => {
  res.clearCookie('jwt', { httpOnly: true });
  res.redirect('/');
};

exports.login = catchAsync( async (req,res,next)=>{
    const {email,password} = req.body
    // 1) check if the email and the password exist
    if(!email || !password){
        return next(new AppError('please provide email and password',400))
    }
    // 2) check if the user exits and the password is correct
    const user = await User.findOne({email}).select('+password')
    if(!user||!await user.comparePasswords(password,user.password)){
        return next(new AppError('incorrect email or password',401))
    }
    createSendToken(user,200,res)
})
exports.protect = catchAsync(async (req,res,next)=>{
  // get token and check if it exists
  let token
  if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
    token = req.headers?.authorization?.split(' ')[1]
  }else if(req.cookies.jwt){
    token = req.cookies.jwt
  }
  if(!token){
    return next(new AppError('you are not logged in ,please login to get access',401))
  }
  // verify the token
  const decoded = await promisify(jwt.verify)(token,process.env.JWT_SECRET);

  // check if the user still exist
  const currentUser = await User.findById(decoded.id)
  if(!currentUser){
    return next(new AppError('this user is not longer exist',401))
  }
  if(currentUser.changedPasswordAfter(decoded.iat)){
    return next(new AppError('user recently changed password! please log in again',401))
  }
  req.user = currentUser
  res.locals.user = currentUser
  next()
})
exports.isLoggedIn = catchAsync(async (req,res,next)=>{
  // get token and check if it exists
  let token = req.cookies.jwt
if(req.cookies.jwt){
    // verify the token
    const decoded = await promisify(jwt.verify)(token,process.env.JWT_SECRET);
  
    // check if the user still exist
    const currentUser = await User.findById(decoded.id)
    if(!currentUser) return next()
    if(currentUser.changedPasswordAfter(decoded.iat)) return next()
    res.locals.user= currentUser
    return next()
  }
  next()
})
exports.restrictTo = (...roles)=>{
  return (req,res,next)=>{
    if(!roles.includes(req.user.role)){
      return next(new AppError('you do not have permission to perform this action',403))
    }
    next()
  }
}
exports.forgotPassword = catchAsync(async (req,res,next)=>{
  const email = req.body.email
  const user = await User.findOne({email})
  if(!user){
    return next(new AppError('there is no user with this email address',404))
  }
  const resetToken = user.createPasswordResetToken()
  await user.save({validateBeforeSave:false})

  const resetURL = `${req.protocol}://${req.get('host')}/api/v1/users/resetPassword/${resetToken}`

  await new Email(user,resetURL).sendPasswordReset()
  res.status(200).json({
    status:'success',
    message : 'token sent to email'
  })
  
})
exports.resetPassword = catchAsync(async (req,res,next)=>{
  // 1) get user based on the token
  const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex')
  const user = await User.findOne({passwordResetToken:hashedToken, passwordResetExpires:{$gt:Date.now()}})

  // 2) check if the token has expired and if the user exists, and set the new password
  if(!user){
    return next(new AppError('user does not exist or the token has expired',400))
  }
  user.password = req.body.password
  user.passwordConfirm = req.body.passwordConfirm
  user.passwordResetToken = undefined
  user.passwordResetExpires = undefined
  await user.save()

  //3) update the chengedPasswordAt 
  //4) log the user in 
  createSendToken(user,200,res)
})

exports.updatePassword = catchAsync(async (req,res,next)=>{
  // 1) Get User From Collection
  const user = await User.findById(req.user._id).select('+password')
  if(!user){
    return next(new AppError('your current password is wrong',401))
  }
  // 2) Check if Posted Current password is correct
  if(!await user.comparePasswords(req.body.currentPassword,user.password)){
    return next(new AppError('you entered invalid password , if you forgot the password you can create new one',400))
  }
  // 3) if so, update password
  user.password = req.body.password
  user.passwordConfirm = req.body.passwordConfirm
  await user.save()
  // 4) log user in , send jwt
  createSendToken(user,200,res)
})
