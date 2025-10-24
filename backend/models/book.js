import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    titre: String,
    auteur: String,
    categorie: String,
    disponible: { type: Boolean, default: true },
    empruntePar: { type: String, default: null },
    dateEmprunt: { type: Date, default: null },
    dateRetour: { type: Date, default: null },
    image: { type: String, default: "https://via.placeholder.com/100" }
});

export default mongoose.model("Book", bookSchema);