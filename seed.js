require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/userModel');
const Trainer = require('./models/trainerModel');
const ScheduledWorkout = require('./models/scheduledWorkoutModel');
const Workout = require('./models/workoutModel');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MongoDB_URI);
        console.log('Connected to MongoDB for seeding');

        await User.deleteMany({});
        await Trainer.deleteMany({});
        await ScheduledWorkout.deleteMany({});
        await Workout.deleteMany({});

        const workouts = await Workout.insertMany([
            { title: 'Pushups', reps: 20, load: 0, difficulty: 'easy' },
            { title: 'Pullups', reps: 10, load: 0, difficulty: 'medium' },
            { title: 'Squats', reps: 30, load: 20, difficulty: 'medium' },
            { title: 'Deadlifts', reps: 5, load: 100, difficulty: 'hard' },
            { title: 'Bench Press', reps: 8, load: 60, difficulty: 'medium' }
        ]);
        console.log('Workouts seeded');


        const users = await User.insertMany([
            { name: 'John Doe', email: 'john@example.com', age: 25, membershipType: 'basic', active: true },
            { name: 'Jane Smith', email: 'jane@example.com', age: 30, membershipType: 'premium', active: true },
            { name: 'Alice Johnson', email: 'alice@example.com', age: 22, membershipType: 'elite', active: true },
            { name: 'Bob Brown', email: 'bob@example.com', age: 40, membershipType: 'basic', active: false },
            { name: 'Charlie Davis', email: 'charlie@example.com', age: 35, membershipType: 'premium', active: true }
        ]);
        console.log('Users seeded');

        const trainers = await Trainer.insertMany([
            { name: 'Mike Tyson', email: 'mike@gym.com', specialization: ['strength', 'cross fit'], experienceYears: 10, hourlyRate: 50, available: true, certifications: ['NASM'] },
            { name: 'Sarah Connor', email: 'sarah@gym.com', specialization: ['cardio', 'pilates'], experienceYears: 5, hourlyRate: 40, available: true, certifications: ['ACE'] },
            { name: 'Bruce Lee', email: 'bruce@gym.com', specialization: ['yoga', 'strength'], experienceYears: 15, hourlyRate: 100, available: false, certifications: ['Expert'] },
            { name: 'Rocky Balboa', email: 'rocky@gym.com', specialization: ['strength'], experienceYears: 20, hourlyRate: 60, available: true, certifications: ['Boxing Coach'] },
            { name: 'Lara Croft', email: 'lara@gym.com', specialization: ['cross fit', 'cardio'], experienceYears: 8, hourlyRate: 45, available: true, certifications: ['ISSA'] }
        ]);
        console.log('Trainers seeded');

        await ScheduledWorkout.insertMany([
            { userId: users[1]._id, trainerId: trainers[0]._id, date: new Date('2025-12-27T10:00:00'), workoutType: 'Strength Training', status: 'scheduled' }, // Premium user
            { userId: users[2]._id, trainerId: trainers[1]._id, date: new Date('2025-12-28T14:00:00'), workoutType: 'Pilates Class', status: 'scheduled' }, // Elite user
            { userId: users[4]._id, trainerId: trainers[3]._id, date: new Date('2025-12-29T09:00:00'), workoutType: 'Personal Training', status: 'completed' }, // Premium user
            { userId: users[2]._id, trainerId: trainers[4]._id, date: new Date('2025-12-30T18:00:00'), workoutType: 'CrossFit Session', status: 'cancelled' }, // Elite user
            { userId: users[1]._id, trainerId: trainers[1]._id, date: new Date('2025-12-31T11:00:00'), workoutType: 'Cardio Blast', status: 'scheduled' }
        ]);
        console.log('Scheduled Workouts seeded');

        mongoose.connection.close();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
}

seedData();
