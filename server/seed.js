const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User.js');

dotenv.config();
const seedInitialEngineer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('\n[SEED] Connected to local MongoDB daemon safely...');
    const engineerExists = await User.findOne({ email: 'mphatsokenani0@gmail.com' });
    if (engineerExists) {
      console.log('[SEED] Verification note: Default Engineer account already exists within database.\n');
      process.exit(0);
    }
    const initialEngineer = new User({
      username: 'mkenani',
      email: 'mphatsokenani0@gmail.com',
      password: 'may2001..' 
    });
    await initialEngineer.save();
    console.log('=====================================================');
    console.log('[SEED] SUCCESS: Site Engineer Profile Provisioned!');
    console.log('=====================================================');
    console.log(`Username:  ${initialEngineer.username}`);
    console.log(`Email:     ${initialEngineer.email}`);
    console.log(`Password:  ${initialEngineer.password}`);
    console.log('=====================================================\n');
    process.exit(0);
  } catch (error) {
    console.error(`[SEED FAULT] Execution aborted: ${error.message}`);
    process.exit(1);
  }
};
seedInitialEngineer();