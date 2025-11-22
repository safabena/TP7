const express = require('express');
const bodyParser = require('body-parser');
const Livre = require('./models/Livre');
require('./database');

const app = express();
const port = 3000;

app.use(bodyParser.json());

// ➤ Ajouter un livre
app.post('/livres', async (req, res) => {
    try {
        const livre = await Livre.create(req.body);
        res.status(201).json({ message: 'Livre ajouté avec succès', livre });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ➤ Récupérer tous les livres
app.get('/livres', async (req, res) => {
    try {
        const livres = await Livre.find();
        res.status(200).json(livres);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ➤ Mettre à jour un livre
app.put('/livres/:id', async (req, res) => {
    try {
        const livre = await Livre.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!livre) return res.status(404).json({ message: 'Livre non trouvé' });

        res.json({ message: 'Livre mis à jour', livre });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ➤ Supprimer un livre
app.delete('/livres/:id', async (req, res) => {
    try {
        const livre = await Livre.findByIdAndDelete(req.params.id);
        if (!livre) return res.status(404).json({ message: 'Livre non trouvé' });

        res.json({ message: 'Livre supprimé' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ➤ Lancer le serveur
app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});
