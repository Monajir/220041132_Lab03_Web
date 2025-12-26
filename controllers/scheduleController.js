const ScheduledWorkout = require('../models/scheduledWorkoutModel');
const User = require('../models/userModel');
const Trainer = require('../models/trainerModel');
const mongoose = require('mongoose');

// Schedule a workout
const scheduleWorkout = async (req, res) => {
    const { userId, trainerId, date, workoutType, notes } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(trainerId)) {
        return res.status(400).json({ error: 'Invalid User or Trainer ID' });
    }

    try {

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ error: 'User not found' });

        if (user.membershipType !== 'premium' && user.membershipType !== 'elite') {
            return res.status(403).json({ error: 'Only premium or elite members can schedule workouts' });
        }


        const trainer = await Trainer.findById(trainerId);
        if (!trainer) return res.status(404).json({ error: 'Trainer not found' });

        if (!trainer.available) {
            return res.status(400).json({ error: 'Trainer is not available' });
        }


        const requestDate = new Date(date);
        const startHour = requestDate.setMinutes(0, 0, 0);
        const endHour = new Date(startHour).setHours(requestDate.getHours() + 1);

        const trainerConflicts = await ScheduledWorkout.find({
            trainerId,
            date: { $gte: new Date(startHour), $lt: new Date(endHour) },
            status: { $ne: 'cancelled' }
        });

        if (trainerConflicts.length > 0) {
            return res.status(400).json({ error: 'Trainer is already booked for this time slot' });
        }


        const userConflicts = await ScheduledWorkout.find({
            userId,
            date: { $gte: new Date(startHour), $lt: new Date(endHour) },
            status: { $ne: 'cancelled' }
        });

        if (userConflicts.length > 0) {
            return res.status(400).json({ error: 'You already have a workout scheduled for this time slot' });
        }



        const workout = await ScheduledWorkout.create({
            userId,
            trainerId,
            date,
            workoutType,
            notes
        });

        res.status(201).json(workout);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

const getScheduledWorkouts = async (req, res) => {
    try {
        const workouts = await ScheduledWorkout.find({})
            .populate('userId', 'name email membershipType')
            .populate('trainerId', 'name specialization')
            .sort({ date: 1 });
        res.status(200).json(workouts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = {
    scheduleWorkout,
    getScheduledWorkouts
}
