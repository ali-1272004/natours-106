const express = require('express')
const { getHome, getOverview, getTour, getLogin, getSignup, getAccount ,updateUserData,getMyTours} = require('./../controllers/viewController')
const {createBookingCheckout} = require('../controllers/bookingController')
const { isLoggedIn, logout,protect } = require('./../controllers/authController')
const router = express.Router()

router.post('/logout', logout)


router.get('/',createBookingCheckout,isLoggedIn, getHome)
router.get(['/overview', '/tours'], isLoggedIn,getOverview)
router.get('/tour/:slug', isLoggedIn,getTour)
router.get('/login', isLoggedIn,getLogin)
router.get('/signup',isLoggedIn, getSignup)
router.get('/me', protect,getAccount)
router.get('/my-tours',protect,getMyTours)
// router.post('/update-user-data', protect,updateUserData)

module.exports = router