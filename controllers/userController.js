const User = require('../models/userModel');
const mongoose = require('mongoose');


const getUsers = async (req, res) => {
    try {
        const { active, membershipType } = req.query;
        let query = {};
        if (active) query.active = active === 'true';
        if (membershipType) query.membershipType = membershipType;

        const users = await User.find(query).sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const getUser = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such user' });
    }
    const user = await User.findById(id);
    if (!user) {
        return res.status(404).json({ error: 'No such user' });
    }
    res.status(200).json(user);
}


const createUser = async (req, res) => {
    const { name, email, age, membershipType } = req.body;
    try {
        const user = await User.create({ name, email, age, membershipType });
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

const updateUser = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such user' });
    }
    const user = await User.findOneAndUpdate({ _id: id }, {
        ...req.body
    }, { new: true });

    if (!user) {
        return res.status(404).json({ error: 'No such user' });
    }
    res.status(200).json(user);
}

const deleteUser = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such user' });
    }
    const user = await User.findOneAndDelete({ _id: id });
    if (!user) {
        return res.status(404).json({ error: 'No such user' });
    }
    res.status(200).json(user);
}

module.exports = {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
}
