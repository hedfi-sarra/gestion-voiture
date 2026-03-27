const Voiture = require("../models/voiture");

// 1. Ajouter
async function add(req, res) {
  try {
    const voiture = new Voiture(req.body);
    await voiture.save();
    const io = req.app.get('io');
    if (io) io.emit('notification', `Nouvelle voiture ajoutée : ${voiture.marque}`);
    res.send("good added!!!!");
  } catch (err) {
    res.send(err);
  }
}

// 2. Show All
async function showvoiture(req, res) {
  try {
    const voitures = await Voiture.find();
    res.json(voitures);
  } catch (err) {
    res.send(err);
  }
}

// 3. Search
async function searchbymarque(req, res) {
  try {
    const voitures = await Voiture.find({ marque: req.params.marque });
    res.json(voitures);
  } catch (err) {
    res.send(err);
  }
}

// 4. Show by ID
async function showvoiturebyid(req, res) {
  try {
    const voiture = await Voiture.findById(req.params.id);
    res.json(voiture);
  } catch (err) {
    res.send(err);
  }
}

// 5. Delete
async function deletevoiture(req, res) {
  try {
    await Voiture.findByIdAndDelete(req.params.id);
    res.send("voiture deleted");
  } catch (err) {
    res.send(err);
  }
}

// 6. Update
async function updatevoiture(req, res) {
  try {
    const voiture = await Voiture.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(voiture);
  } catch (err) {
    res.send(err);
  }
}

// 7. Twig
async function showtwig(req, res) {
    try {
        const list = await Voiture.find();
        console.log("----- DEBUG START -----");
        console.log("Nombre de voitures trouvées:", list.length);
        console.log("Contenu de la liste:", list);
        console.log("----- DEBUG END -----");
        res.render('voiture', { voitures: list });
    } catch (err) {
        res.send(err);
    }
}

// EXPORT (لازم يكون هكا بالضبط)
module.exports = {
  add,
  showvoiture,
  searchbymarque,
  showvoiturebyid,
  deletevoiture,
  updatevoiture,
  showtwig
};