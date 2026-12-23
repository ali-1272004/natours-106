const express = require('express')
const{getAllReviews,createReview,deleteReview,updateReview,setUserAndTourIds,getReview} = require('../controllers/reviewController')
const {protect,restrictTo} = require('../controllers/authController')

const router = express.Router({mergeParams:true})

router.route('/')
    .get(protect,getAllReviews)
    .post(protect,restrictTo('user'),setUserAndTourIds,createReview)
router.route('/:id')
    .get(getReview)
    .delete(protect,restrictTo('user','admin'),deleteReview)
    .patch(protect,restrictTo('user','admin'),updateReview)
module.exports = router
