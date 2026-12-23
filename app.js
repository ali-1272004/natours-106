const path = require('path')
const morgan = require('morgan');
const express = require('express');
const rateLimit = require('express-rate-limit')
const helmet = require('helmet')
const mongoSanitize = require('express-mongo-sanitize')
const xss = require('xss-clean')
const hpp = require('hpp')
const cookieParser = require('cookie-parser')
const compression = require('compression')
const tourRouter = require('./routes/tourRoutes');
const userRouter = require('./routes/userRoutes');
const reviewRouter = require('./routes/reviewRoutes')
const bookingRouter = require('./routes/bookingRoutes')
const viewRouter = require('./routes/viewRoutes')
const AppError = require('./utils/appError')
const globalErrorHandler = require('./controllers/errorController')


const app = express();

// setting up pug template
app.set('view engine','pug')
app.set('views',path.join(__dirname,'views'))
/* Global MiddleWares */
// Middleware => stands between the req and the res in order to modify the req before making the res

// Enable helmet for security headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      scriptSrc: ["'self'", 'https://api.mapbox.com', 'https://cdnjs.cloudflare.com'],
      styleSrc: ["'self'", 'https:', "'unsafe-inline'", 'https://api.mapbox.com'],
      imgSrc: ["'self'", 'data:', 'blob:', 'https://*.mapbox.com'],
      connectSrc: ["'self'", 'https://*.mapbox.com', 'https://cdnjs.cloudflare.com'],
      fontSrc: ["'self'", 'https:', 'data:', 'https://*.mapbox.com'],
      workerSrc: ["'self'", 'blob:'],
    },
  },
}));

// parsing the body of the request 
app.use(express.json({limit:'10kb'}));
app.use(express.urlencoded({extended:true,limit:'10kb'}))
// cookie parser
app.use(cookieParser())
// Sanitize data against NoSQL query injection
app.use(mongoSanitize())
// Sanitize data against XSS
app.use(xss())
// prevent parameter pollution
app.use(hpp({
  whitelist:['duration','ratingsAverage','ratingsQuantity','maxGroupSize','difficulty','price']
}))
// Limit requests from same API
const limiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: 'Too many requests from this IP, please try again in an hour!'
})
app.use('/api',limiter);

// compression => compress all the text sent to the client
app.use(compression())

// Development Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// serving static files
app.use(express.static(path.join(__dirname,'public')));

// Test Middleware
app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});
// health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is healthy',
  });
});
// router middleware
app.use('/',viewRouter)
app.use('/api/v1/tours', tourRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/reviews',reviewRouter)
app.use('/api/v1/booking',bookingRouter)

app.all('*',(req,res,next)=>{
  next(new AppError(`Can not find ${req.originalUrl} on this server`,404))
})

// global error handling
app.use(globalErrorHandler)

module.exports = app;
