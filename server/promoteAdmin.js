
import dns from 'node:dns';
dns.setServers(['8.8.8.8']);

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/userModel.js';

dotenv.config();

const promoteAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = 'sabhasrics@gmail.com';

    const user = await User.findOneAndUpdate(
      { email: email.toLowerCase() },
      { role: 'admin' },
      { new: true }
    );

    if (!user) {
      console.log('User not found. Check your email.');
    } else {
      console.log('Admin access granted successfully!');
      console.log('Name:', user.name);
      console.log('Role:', user.role);
    }
  } catch (error) {
    console.log('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

promoteAdmin();
