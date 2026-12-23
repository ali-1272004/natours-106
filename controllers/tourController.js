const multer = require('multer')
const sharp = require('sharp')
const Tour = require('./../models/tourModel');
const catchAsync = require('./../utils/catchAsync');
const AppError = require('./../utils/appError');
const {
  deleteOne,
  updateOne,
  createOne,
  getOne,
  getAll,
} = require('./handleFactory');

// handle image upload
const multerStorage = multer.memoryStorage()
const multerFilter = (req,file,cb)=>{
  if(file.mimetype.startsWith('image')){
    cb(null,true)
  }else{
    cb(new AppError('Not an image! Please upload only images',400),false)
  }
}
const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter
})

exports.uploadTourImages = upload.fields([
  {name:'imageCover',maxCount:1},
  {name:'images',maxCount:3}
])

exports.resizeTourImages = catchAsync(async (req,res,next)=>{
  if(!req.files.imageCover || !req.files.images) return next()
  if(req.files.imageCover){
    req.body.imageCover = `tour-${req.params.id}-${Date.now()}-cover.jpeg`
    await sharp(req.files.imageCover[0].buffer)
      .resize(2000,1333)
      .toFormat('jpeg')
      .jpeg({quality:90})
      .toFile(`public/images/tours/${req.body.imageCover}`)
  }
  if(req.files.images){
    req.body.images = []
    await Promise.all(req.files.images.map(async (file,i)=>{
      req.body.images.push(`tour-${req.params.id}-${Date.now()}-${i+1}.jpeg`)
      await sharp(req.files.images[i].buffer)
        .resize(2000,1333)
        .toFormat('jpeg')
        .jpeg({quality:90})
        .toFile(`public/images/tours/${req.body.images[i]}`)
    }))
  }
  next()
})

/* tours handlers */
exports.aliasTopTours = (req, res, next) => {
  req.query.limit = '5';
  req.query.sort = '-ratingsAverage,price';
  req.query.fields = 'name,price,ratingsAverage,summary,difficulty';
  next();
};
exports.getAllTours = getAll(Tour);
exports.getTour = getOne(Tour, { path: 'reviews' });
exports.createTour = createOne(Tour);
exports.updateTour = updateOne(Tour);
exports.deleteTour = deleteOne(Tour);

exports.getTourStats = catchAsync(async (req, res, next) => {
  const tours = await Tour.aggregate([
    { $match: { ratingsAverage: { $gte: 4.5 } } },
    {
      $group: {
        _id: { $toUpper: '$difficulty' },
        toursNum: { $sum: 1 },
        ratingsNum: { $sum: '$ratingsQuantity' },
        avgRating: { $avg: '$ratingsAverage' },
        avgPrice: { $avg: '$price' },
        minPrice: { $min: '$price' },
        maxPrice: { $max: '$price' },
      },
    },
    { $sort: { avgPrice: 1 } },
  ]);
  res.status(200).json({
    status: 'success',
    data: {
      tours,
    },
  });
});
exports.getMonthlyPlan = catchAsync(async (req, res, next) => {
  const year = req.param.year;
  const plan = await Tour.aggregate([
    { $unwind: '$startDates' },
    {
      $match: {
        startDates: {
          $gte: `${year}-01-01`,
          $lte: `${year}-12-31`,
        },
      },
    },
    {
      $group: {
        id: { $month: 'startDates' },
        toursNum: { $sum: 1 },
        tours: { $push: '$name' },
      },
    },
    { $addFields: { $month: '$_id' } },
    { $limit: 12 },
    {
      $project: {
        _id: 0,
      },
    },
    { $sort: { toursNum: -1 } },
  ]);
  res.status(200).json({
    status: 'success',
    data: {
      plan,
    },
  });
});

exports.getToursWithin = catchAsync(async (req, res, next) => {
  let { distance, latlng, unit } = req.params;
  const raduis = unit === 'mi'? distance/3963.2:distance/6378.1
  const [lat, lng] = latlng.split(',')
  if (!lat || !lng)
    return next(
      new AppError(
        'please provide latitute and longtute ant the format of lat,lng',
        400,
      ),
    );
  const tours = await Tour.find({
    startLocation : {$geoWithin:{$centerSphere:[[lng,lat],raduis]}}
  })
  res.status(200).json({
    status:'success',
    results:tours.length,
    data:{
      data: tours
    }
  })
});

exports.getDistances = catchAsync(async (req, res, next) => {
  let { latlng, unit } = req.params;
  const [lat, lng] = latlng.split(',')
  const multiplier = unit === 'mi'? 0.000621371:0.001
  if (!lat || !lng)
    return next(
      new AppError(
        'please provide latitute and longtute ant the format of lat,lng',
        400,
      ),
    );
  const distances = await Tour.aggregate([
    {$geoNear:{
      near: {
        type: 'Point',
        coordinates: [lng*1,lat*1]
      },
      distanceField: 'distance', 
      distanceMultiplier: multiplier
    }},
    {
      $project: {
        name:1,
        distance:1
      }
    }
  ])
  res.status(200).json({
    status:'success',
    data:{
      data: distances
    }
  })
});