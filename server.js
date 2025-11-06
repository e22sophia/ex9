require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard'); // Add this after declaring `app`

const app = express(); // 💡 Make sure this comes BEFORE any app.use(...)

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', authRoutes);
app.use('/api', dashboardRoutes); // Or app.use('/api/dashboard', dashboardRoutes)

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  })
  .catch(err => console.error(err));
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
  console.log(`Open http://localhost:${process.env.PORT}/register.html in your browser to register.`);
  console.log(`Open http://localhost:${process.env.PORT}/index.html in your browser to login.`);
  console.log(`Open http://localhost:${process.env.PORT}/dashboard.html for Dashboard.`);
});
