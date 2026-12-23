const AppError = require('./../utils/appError')
const devErrors = (err,req, res) => {
  // A) Api Error
  if (req.originalUrl.startsWith('/api')){
   return  res.status(err.statusCode).json({
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack,
    })
  }
  // B) Rendered Website Error
  return res.status(err.statusCode).render('error',{
    title: 'Something Went Wrong!',
    statusCode: err.statusCode,
    msg: err.message
  })
}
const prodErrors = (err,req, res) => {
  // A) Api Error
  if (req.originalUrl.startsWith('/api')){
    if (err.isOperational) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    })
  } else {
    console.error('ERROR :', err)
    return res.status(err.statusCode).json({
      status: 'error',
      message: 'something went wrong with the server',
    })
  }
  }
  // B) Rendered Website Error
  return res.status(err.statusCode).render('error',{
    title: 'Something Went Wrong!',
    statusCode: err.statusCode,
    msg: err.isOperational ? err.message : 'something went wrong with the server'
  })
}
// handle Cast Error
const handleCastError = (err) => {
  const message = `invalid ${err.path} : ${err.value}`
  return new AppError(message, 400)
}
// handle duplicate fields
const handleDuplicateFields = (err) => {
  const field = Object.keys(err.keyValue)[0]
  const value = err.keyValue[field]
  const message = `Duplicate Field value : ${value} please use another value`
  return new AppError(message, 400)
}
// handle validation errors
const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map((el) => el.message)
  const message = `invalid input data: ${errors.join('. ')}`
  return new AppError(message, 400)
}
// handle expired token
const handleExpiredToken = ()=>{
  return new AppError('the token has been expired! please login again',401)
}
// handle token error
const handleTokenError = ()=>{
  return new AppError('invalid token , please log in again',401)
}
module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500
  err.status = err.status || 'error'
  if (process.env.NODE_ENV === 'development') {
    return devErrors(err,req, res)
  }

  let error = err
  if (error.name === 'CastError') error = handleCastError(error)
  if (error.code === 11000) error = handleDuplicateFields(error)
  if (error.name === 'ValidationError') error = handleValidationError(error)
  if (err.name === 'TokenExpiredError') error = handleExpiredToken()
  if (err.name === 'JsonWebTokenError') error = handleTokenError()
  return prodErrors(error,req, res)
}