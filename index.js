const express = require('express');
const app = express();

require('dotenv').config();
const PORT = process.env.PORT || 3000;

app.get('/check', (req, res) => {
    res.json({ message: "Hello from the router!" });
});

//middleware
app.use(express.json()); //allows your application to read and parse JSON data sent in the request body.
app.use((req, res, next) => {
    console.log(`${req.method} request for ${req.url}`);
    next();
});


//listen
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});



//routes
const workoutRoutes = require('./routes/workoutRoutes');
const userRoutes = require('./routes/userRoutes');
const trainerRoutes = require('./routes/trainerRoutes');
const scheduleRoutes = require('./routes/scheduleRoutes');

// app.use(router);
app.use('/api/workouts', workoutRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/schedule', scheduleRoutes);



//monngodb connection
const mongoose = require('mongoose');
mongoose.connect(process.env.MongoDB_URI).then(() => {
    console.log('Connected to MongoDB');
    //     app.listen(PORT, () => {
    //     console.log(`Server is running on http://localhost:${PORT}`);
    // });
}).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});
