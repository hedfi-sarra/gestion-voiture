const express = require("express");
const router = express.Router();
// 1. Import mte3 el Controller (el logic) wel Middleware (el validation)
const voitureController = require("../controllers/voitureController");
const Voiture=require("../models/voiture");
const ValidateVoiture = require('../middlewares/validate'); // Ken 3andek validation Yup mte3 el karhba
/*
 * --- ROUTES POST (AJOUTER) ---
 */
// On utilise .post khater bech nab3thou data mkhobya f el body
// ValidateVoiture.validateuser: houwa el middleware elli ythabet f el marque/prix 9bal ma n-ajoutiw
router.post("/addvoiture", ValidateVoiture.validateVoiture, voitureController.add);

/**
 * --- ROUTES GET (AFFICHAGE & RECHERCHE) ---
 */
// Njibou el list el kamla mte3 el krahb
router.get("/showvoiture", voitureController.showvoiture);

// N-laoujou 3la karhba b el MARQUE mte3ha (ex: /showbyname/BMW)
router.get("/showbyname/:marque", voitureController.searchbymarque);

// Njibou karhba we7da barka b el ID mte3ha
router.get("/showbyid/:id", voitureController.showvoiturebyid);

/**
 * --- ROUTE DELETE (SUPPRIMER) ---
 */
// N-fasskhou karhba mel base b el ID mte3ha
router.delete("/deletevoiture/:id", voitureController.deletevoiture);

/**
 * --- ROUTE PUT (MODIFIER) ---
 */
// N-baddlou el data mte3 karhba (prix, modele...) b el ID mte3ha
router.put("/updatevoiture/:id", voitureController.updatevoiture);

/**
 * --- ROUTE TWIG (INTERFACE) ---
 */
// Hathi el route elli t-affichilek el page .twig f el navigateur

router.get("/showtwig", async (req, res) => {
    try {
        // 1. نجيبو القائمة من المونغو
        const list = await Voiture.find(); 
        
        // 2. نبعثو القائمة للـ Twig تحت اسم 'voitures'
        res.render('voiture', { voitures: list }); 
        
        console.log("Liste envoyée au Twig:", list.length, "voitures");
    } catch (err) {
        console.log("Erreur lors de la récupération:", err);
        res.status(500).send("Erreur serveur");
    }
});

// 2. Export mte3 el router bech n-nadiweh f app.js
module.exports = router;