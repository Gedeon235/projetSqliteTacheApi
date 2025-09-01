const express = require('express');
const sequelize = require('./config/database');
const Task = require('./models/Task');

const app = express();
app.use(express.json());

// Synchroniser la base
sequelize.sync()
  .then(() => {
    console.log('Base de données synchronisée.');
  })
  .catch((err) => console.error('Erreur de synchronisation:', err));


  // Créer une tâche
app.post('/tasks', async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Lire toutes les tâches
app.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.findAll();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mettre à jour une tâche
app.put('/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (task) {
      await task.update(req.body);
      res.json(task);
    } else {
      res.status(404).json({ error: 'Tâche non trouvée' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Supprimer une tâche
app.delete('/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (task) {
      await task.destroy();
      res.json({ message: 'Tâche supprimée' });
    } else {
      res.status(404).json({ error: 'Tâche non trouvée' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});




