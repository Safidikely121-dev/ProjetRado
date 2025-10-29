import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import Book from "./models/Book.js";
import User from "./models/User.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// 🔌 Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Connecté à MongoDB"))
    .catch(err => console.error("❌ Erreur MongoDB :", err));

// --- ROUTES LIVRES ---

// 📚 Liste des livres
app.get("/api/books", async(req, res) => {
    const books = await Book.find();
    res.json(books);
});

// ➕ Ajouter un livre
app.post("/api/books", async(req, res) => {
    const newBook = new Book(req.body);
    await newBook.save();
    res.json({ message: "Livre ajouté avec succès !" });
});

// ✏️ Modifier un livre
app.put("/api/books/:id", async(req, res) => {
    await Book.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Livre modifié avec succès !" });
});

// 🗑️ Supprimer un livre
app.delete("/api/books/:id", async(req, res) => {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Livre supprimé !" });
});

// 🔍 Rechercher livre
app.get("/api/books/search/:titre", async(req, res) => {
    const book = await Book.findOne({ titre: { $regex: req.params.titre, $options: "i" } });
    res.json(book || { message: "Aucun livre trouvé" });
});

// 📖 Emprunter un livre
app.post("/api/books/emprunter/:id", async(req, res) => {
    const { user, dateEmprunt, dateRetour } = req.body;
    const book = await Book.findById(req.params.id);
    if (!book.disponible) return res.json({ message: "Déjà emprunté" });
    book.disponible = false;
    book.empruntePar = user;
    book.dateEmprunt = dateEmprunt;
    book.dateRetour = dateRetour;
    await book.save();
    res.json({ message: "Livre emprunté avec succès" });
});

// 🔁 Rendre un livre
app.post("/api/books/retour/:id", async(req, res) => {
    const book = await Book.findById(req.params.id);
    book.disponible = true;
    book.empruntePar = null;
    book.dateEmprunt = null;
    book.dateRetour = null;
    await book.save();
    res.json({ message: "Livre rendu" });
});

app.listen(process.env.PORT, () => {
    console.log(`🚀 Serveur démarré sur le port ${process.env.PORT}`);
});