// const mongoose = require('mongoose');
// const env = require('dotenv');
// env.config({ path: './.env' });
// const app = require('./../../app');

// // db connection
// const db = process.env.DATABASE_URL.replace(
//   '<password>',
//   process.env.DATABASE_PASSWORD,
// );
// mongoose
//   .connect(db)
//   .then(() => console.log('DB Connection Successfully👌'))
//   .catch((err) => console.error('DB Connection Error ❌', err));
  
// // Server Start
// const port = process.env.PORT;
// app.listen(port, () => {
//   console.log(`server runs on port ${port} 👌`);
// });

// // import data to db
// const fs = require('fs');
// const Tour = require('./../../models/tourModel');
// const Review = require('../../models/reviewModel');
// const User = require('../../models/userModel');

// const tours = JSON.parse( fs.readFileSync(`${__dirname}/tours.json`, 'utf-8'))
// const reviews = JSON.parse( fs.readFileSync(`${__dirname}/reviews.json`, 'utf-8'))
// const users = JSON.parse( fs.readFileSync(`${__dirname}/users.json`, 'utf-8'))

// const importData = async ()=>{
//     try{
//         await Tour.create(tours)
//         await User.create(users,{validateBeforeSave:false})
//         await Review.create(reviews)
//         console.log('data is imported successfully')
//     }catch(err){
//         console.log('error while importing data',err)
//     }finally{
//         process.exit(
//         )
//         // mongoose.disconnect()
//     }
// }
// const deleteData = async ()=>{
//     try{
//         await Tour.deleteMany()
//         await Review.deleteMany()
//         await User.deleteMany()
//         console.log('data is deleted successfully')
//     }catch(err){
//         console.log('error while deleting data',err)
//     }finally{
//         process.exit(
//         )
//         // mongoose.disconnect()
//     }
// }

// if(process.argv[2] === '--import'){
//     importData()
// }else if(process.argv[2] === '--delete'){
//     deleteData()
// }
const mongoose = require('mongoose');
const env = require('dotenv');
env.config({ path: './.env' });

const db = process.env.DATABASE_URL.replace(
  '<password>',
  process.env.DATABASE_PASSWORD,
);

// import data to db
const fs = require('fs');
const Tour = require('./../../models/tourModel');
const Review = require('../../models/reviewModel');
const User = require('../../models/userModel');

const tours = JSON.parse(fs.readFileSync(`${__dirname}/tours.json`, 'utf-8'));
const reviews = JSON.parse(fs.readFileSync(`${__dirname}/reviews.json`, 'utf-8'));
const users = JSON.parse(fs.readFileSync(`${__dirname}/users.json`, 'utf-8'));

const importData = async () => {
  await Tour.create(tours);
  await User.create(users, { validateBeforeSave: false });
  await Review.create(reviews);
  console.log('data is imported successfully');
};

const deleteData = async () => {
  await Tour.deleteMany();
  await Review.deleteMany();
  await User.deleteMany();
  console.log('data is deleted successfully');
};

const run = async () => {
  try {
    await mongoose.connect(db, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('DB Connection Successfully👌');

    if (process.argv[2] === '--import') {
      await importData();
    } else if (process.argv[2] === '--delete') {
      await deleteData();
    } else {
      throw new Error('Use --import or --delete');
    }
  } catch (err) {
    console.error('Database operation failed ❌', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

run();