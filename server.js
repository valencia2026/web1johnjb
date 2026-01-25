const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs-extra');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

// Data paths
const usersPath = path.join(__dirname, 'data', 'users.json');
const appointmentsPath = path.join(__dirname, 'data', 'appointments.json');

let users = fs.existsSync(usersPath) ? fs.readJsonSync(usersPath) : [];
let appointments = fs.existsSync(appointmentsPath) ? fs.readJsonSync(appointmentsPath) : [];

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'admin.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

app.post('/appointment', (req, res) => {
  const { name, email, service, date, time } = req.body;
  const newAppointment = { id: Date.now(), name, email, service, date, time };
  appointments.push(newAppointment);
  fs.writeJsonSync(appointmentsPath, appointments);
  res.json({ success: true, message: 'Appointment booked!' });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if(username === 'admin' && password === 'admin123'){
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

app.get('/appointments', (req, res) => {
  res.json(appointments);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));