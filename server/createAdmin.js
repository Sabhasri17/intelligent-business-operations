import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/userModel.js';
import connectDB from './config/db.js';

dotenv.config();

const createAdmin = async () => {
    try {
        await connectDB();

        const existingAdmin = await User.findOne({
            email: 'admin@example.com'
        });

        if (existingAdmin) {
            console.log('Admin already exists!');
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash('Admin@12345', 10);

        await User.create({
            name: 'System Admin',
            email: 'admin@example.com',
            password: hashedPassword,
            role: 'admin'
        });

        console.log('Admin account created successfully!');

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await mongoose.connection.close();
    }
};

createAdmin();