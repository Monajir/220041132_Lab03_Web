const express = require('express');
const {
    scheduleWorkout,
    getScheduledWorkouts
} = require('../controllers/scheduleController');

const router = express.Router();

router.post('/', scheduleWorkout);
router.get('/', getScheduledWorkouts);

module.exports = router;
