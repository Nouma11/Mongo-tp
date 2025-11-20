const mongoose = require('mongoose');

mongoose.connect(
    'mongodb://admin:admin123@localhost:27017/bibliotheque?authSource=admin',
    { useNewUrlParser: true, useUnifiedTopology: true }
)
    .then(() => console.log('Connexion à MongoDB réussie !'))
    .catch(err => console.error('Erreur de connexion :', err));
