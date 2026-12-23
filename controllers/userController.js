const multer = require('multer')
const sharp = require('sharp')
const User = require('./../models/userModel')
const catchAsync = require('./../utils/catchAsync')
const AppError = require('./../utils/appError')
const {deleteOne,updateOne, getOne, getAll} = require('./handleFactory')

// const multerStorage = multer.diskStorage({
//   destination: (req,file,cb)=>{
//     cb(null,'public/images/users')
//   },
//   filename: (req,file,cb)=>{
//     const ext = file.mimetype.split('/')[1]
//     cb(null,`user-${req.user.id}-${Date.now()}.${ext}`)
//   }
// })
const multerStorage = multer.memoryStorage()
const multerFilter = (req,file,cb)=>{
  if(file.mimetype.startsWith('image')){
    cb(null,true)
  }else{
    cb(new AppError('Not an image! please upload only images',400),false)
  }
}
const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter
})

exports.uploadUserPhoto = upload.single('photo')
/* helper functions */
// filter object function
const filterObj = (obj,...allowedFields)=>{
  const newObj = {}
  Object.keys(obj).forEach(el=>{
    if(allowedFields.includes(el)){
      newObj[el] = obj[el]    }
  })
  return newObj
}
exports.resizeUserPhoto = catchAsync(async (req,res,next)=>{
  if(!req.file) return next()

  req.file.filename = `user-${req.user.id}-${Date.now()}.jpeg`
  await sharp(req.file.buffer)
    .resize(500,500)
    .toFormat('jpeg')
    .jpeg({quality:90})
    .toFile(`public/images/users/${req.file.filename}`)

  next()
})
/* Middlewares */
exports.getMe = (req,res,next)=>{
  req.params.id = req.user._id
  next()
}
/*users handlers*/
exports.getAllUsers = getAll(User)
exports.getUser = getOne(User)
exports.updateUser = updateOne(User)
exports.deleteUser = deleteOne(User)

exports.createUser = (req,res)=>{
  res.status(500).json({
    status:'fail',
    message: 'this route is not defined! please use /signup to create user'
  })
}


exports.updateMe = catchAsync(async (req,res,next)=>{
  // 1) create error if user posted password data
  if(req.body.password || req.body.passwordConfirm){
    return next(new AppError('this route is not for password updates, please use /updatePassword',400))
  }
  // 2) filtered out unwanted fields names that are not allowed to be updated
 const filteredBody = filterObj(req.body,'name','email')
 // add photo to filteredBody if there is a file
 if(req.file) filteredBody.photo = req.file.filename
  // 2) update user document
  const updatedUser = await User.findByIdAndUpdate(req.user.id,filteredBody,{
    runValidators:true,
    new:true
  })
  // 3) sending the response
  res.status(200).json({
      status: 'success',
      data: {
        user: updatedUser
      },
    });
})
exports.deleteMe = catchAsync( async (req,res,next)=>{
  await User.findByIdAndUpdate(req.user.id,{active:false})
  res.status(204).json({
    status: 'success',
    data: null
  })
})