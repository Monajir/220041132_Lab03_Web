const express = require('express');
const {
    getTrainers,
    getTrainer,
    createTrainer,
    updateTrainer,
    deleteTrainer
} = require('../controllers/trainerController');

const router = express.Router();

router.get('/', getTrainers);
router.get('/:id', getTrainer);
router.post('/', createTrainer);
router.patch('/:id', updateTrainer);
router.delete('/:id', deleteTrainer);

module.exports = router;
