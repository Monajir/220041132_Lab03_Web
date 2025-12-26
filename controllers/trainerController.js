const Trainer = require('../models/trainerModel');
const mongoose = require('mongoose');


const getTrainers = async (req, res) => {
    try {
        const { specialization, available } = req.query;
        let query = {};
        if (specialization) query.specialization = specialization;
        if (available) query.available = available === 'true';

        const trainers = await Trainer.find(query).sort({ createdAt: -1 });
        res.status(200).json(trainers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


const getTrainer = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such trainer' });
    }
    const trainer = await Trainer.findById(id);
    if (!trainer) {
        return res.status(404).json({ error: 'No such trainer' });
    }
    res.status(200).json(trainer);
}


const createTrainer = async (req, res) => {
    const { name, email, specialization, experienceYears, hourlyRate, certifications } = req.body;
    try {
        const trainer = await Trainer.create({ name, email, specialization, experienceYears, hourlyRate, certifications });
        res.status(200).json(trainer);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

const updateTrainer = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such trainer' });
    }
    const trainer = await Trainer.findOneAndUpdate({ _id: id }, {
        ...req.body
    }, { new: true });

    if (!trainer) {
        return res.status(404).json({ error: 'No such trainer' });
    }
    res.status(200).json(trainer);
}


const deleteTrainer = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such trainer' });
    }
    const trainer = await Trainer.findOneAndDelete({ _id: id });
    if (!trainer) {
        return res.status(404).json({ error: 'No such trainer' });
    }
    res.status(200).json(trainer);
}

module.exports = {
    getTrainers,
    getTrainer,
    createTrainer,
    updateTrainer,
    deleteTrainer
}
