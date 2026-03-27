const mongoose = require("mongoose"); // <--- Hedi na9setek!
const { number } = require("yup");


// Nasn3ou el kalleb mte3 el karhba
const voitureSchema = new mongoose.Schema({
    marque: String,
    modele: String,
    prix: Number,
    annee:Number,
});

// Nkharjouh bech nesta3mlouh f blasa okhra
module.exports = mongoose.model("Voiture", voitureSchema);