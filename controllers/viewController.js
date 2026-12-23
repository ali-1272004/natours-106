const Tour = require('./../models/tourModel');
const User = require('./../models/userModel')
const Booking = require('../models/bookingModel')
const catchAsync = require('./../utils/catchAsync');
const AppError = require('./../utils/appError');

exports.getHome = catchAsync(async (req, res) => {
  const tours = await Tour.find();

  res.status(200).render('home', {
    title: 'Discover the world',
    tours,
    showBreadcrumb: false,
  });
});

exports.getLogin = (req, res) => {
  res.status(200).render('login', {
    title: 'Log in to your account',
    showBreadcrumb: false,
  });
};

exports.getSignup = (req, res) => {
  res.status(200).render('signup', {
    title: 'Create your account',
    showBreadcrumb: false,
  });
};

exports.getAccount = (req, res) => {
  res.status(200).render('account', {
    title: 'Your account',
    activeAccountSection: 'settings',
    showBreadcrumb: false,
  });
};

exports.getMyTours = catchAsync(async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id }).sort('-createdAt');

  res.status(200).render('bookings', {
    title: 'My bookings',
    bookings: bookings.filter(booking => booking.tour),
    activeAccountSection: 'bookings',
    showBreadcrumb: false,
  });
});

exports.getOverview = catchAsync(async (req, res) => {
  const tours = await Tour.find();

  res.status(200).render('overview', {
    title: 'All Tours',
    tours,
    showBreadcrumb: true,
  });
});

exports.getTour = catchAsync(async (req, res, next) => {
  const tour = await Tour.findOne({ slug: req.params.slug }).populate({
    path: 'reviews',
    select: 'review rating createdAt reply',
  });

  if (!tour) {
    return next(new AppError('There is no tour with that name.', 404));
  }

  const relatedTours = await Tour.find({
    _id: { $ne: tour._id },
    difficulty: tour.difficulty,
  })
    .sort('-ratingsAverage')
    .limit(3);

  const alreadyBooked = res.locals.user
    ? await Booking.countDocuments({ user: res.locals.user._id, tour: tour._id }) > 0
    : false;

  res.status(200).render('tour', {
    title: tour.name,
    tour,
    reviews: tour.reviews,
    relatedTours,
    alreadyBooked,
  });
});

// exports.updateUserData = catchAsync(async (req,res,next)=>{
//   const updatedUser = await User.findByIdAndUpdate(req.user.id,{
//     name: req.body.name,
//     email: req.body.email
//   },{
//     new:true,
//     runValidators:true
//   })

//   res.status(200).render('account',{
//     title:'Your account',
//     user:updatedUser
//   })
// })