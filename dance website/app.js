const path = require('path');
const express = require('express');
const app = express();
const bodyparser = require('body-parser');
var mongoose = require('mongoose');
const { stringify } = require('querystring');

mongoose.connect('mongodb://localhost/contactDance', { useNewUrlParser: true, useUnifiedTopology: true }); // Added useUnifiedTopology

const port = 80;

// Define mongoose schema
const contactSchema = new mongoose.Schema({
    name: String,
    phone: String,
    address: String,
    email: String,
    desc: String
});

const Contact = mongoose.model('Contact', contactSchema); // Changed 'Kitten' to 'Contact'

// Express specific stuff
app.use('/static', express.static('static')); // For serving static files
app.use(express.urlencoded({ extended: true })); // Added extended option

// Pug specific stuff
app.set('view engine', 'pug'); // Set the template engine as pug
app.set('views', path.join(__dirname, 'views')); // Set the views directory

// Endpoints
app.get('/', (req, res) => {
    const params = { title: 'contact page' };
    res.status(200).render('home.pug', params);
});

app.get('/contact', (req, res) => {
    const params = {};
    res.status(200).render('contact.pug', params);
});

app.post('/contact', (req, res) => {
    var myData = new Contact(req.body);
    myData.save()
        .then(() => {
            res.send('This item has been saved to the database');
        })
        .catch((err) => {
            res.status(400).send('Item was not saved to the database');
            console.error(err); // Log the error for debugging
        });
});

// Start the server
app.listen(port, () => {
    console.log(`The application started successfully on port ${port}`);
});
