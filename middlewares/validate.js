const yup = require("yup");

const validateVoiture = async (req, res, next) => {
    try {
        // 1. Nasn3ou el "Schema" mte3 el validation
        const schema = yup.object().shape({
            // Marque: lezem ykoun String w yabda b majuscule [A-Z]
            marque: yup.string()
                .matches(/^[A-Z][A-Za-z]/, "La marque doit commencer par une majuscule")
                .required("La marque est obligatoire"),

            // Modele: String w lezem ykoun maktoub
            modele: yup.string().required("Le modèle est obligatoire"),

            // Prix: Number w lezem ykoun 3al a9al 1000 (DT)
            prix: yup.number()
                .min(1000, "Le prix doit être au moins 1000 DT")
                .required("Le prix est obligatoire"),

            // Annee: Number bin 1900 w 2026
            annee: yup.number()
                .min(1900)
                .max(2026)
                .required()
        });

        // 2. N-validiw el req.body (el data elli jaya mel formulaire)
        await schema.validate(req.body);

        // 3. Ken kol chay mriguel, n-taddaw lel function elli ba3dha (el Controller)
        next();

    } catch (err) {
        // 4. Ken fama error f el validation, n-rajj3ou el error mbecheratan
        res.status(400).json({ error: err.message });
    }
};

module.exports = { validateVoiture };