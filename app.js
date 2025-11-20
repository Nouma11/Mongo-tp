const express = require('express');
const bodyParser = require('body-parser');
const Livre = require('./models/Livre');
require('./database');

const app = express();
app.use(bodyParser.json());
const port = 3000;

// Route racine
app.get('/', (req, res) => {
    res.send('Bienvenue dans l\'API de la bibliothèque !');
});


app.post('/livres', async (req, res) => {
    const livre = new Livre(req.body);
    await livre.save();
    res.status(201).json(livre);
});

app.get('/livres', async (req, res) => {
    const livres = await Livre.find();
    res.json(livres);
});

app.put('/livres/:id', async (req, res) => {
    const livre = await Livre.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(livre);
});

app.delete('/livres/:id', async (req, res) => {
    await Livre.findByIdAndDelete(req.params.id);
    res.json({ message: 'Livre supprimé' });
});

app.listen(port, () => console.log(`Serveur sur http://localhost:${port}`));
