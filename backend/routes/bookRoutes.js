// backend/routes/bookRoutes.js
import express from "express";

// Emprunter un livre
app.put('/api/books/emprunter/:id', async(req, res) => {
    try {
        const { empruntePar } = req.body; // nom ou id utilisateur
        const book = await Book.findById(req.params.id);

        if (!book) return res.status(404).json({ message: 'Livre non trouvé' });
        if (!book.disponible) return res.status(400).json({ message: 'Livre déjà emprunté' });

        // Calcul automatique des dates
        const dateEmprunt = new Date();
        const dateRetour = new Date();
        dateRetour.setDate(dateEmprunt.getDate() + 7); // 7 jours après

        // Mise à jour du livre
        book.disponible = false;
        book.empruntePar = empruntePar;
        book.dateEmprunt = dateEmprunt;
        book.dateRetour = dateRetour;

        await book.save();
        res.json({ message: 'Livre emprunté avec succès', book });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

import {
    getBooks,
    createBook,
    updateBook,
    deleteBook,
} from "../controllers/bookController.js";

const router = express.Router();

// 📚 Routes CRUD
router.get("/", getBooks);
router.post("/", createBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

export default router;