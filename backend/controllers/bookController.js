// backend/controllers/bookController.js
import Book from "../models/Book.js";

// ✅ GET - Maka lisitry ny boky rehetra
export const getBooks = async(req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors du chargement des livres" });
    }
};

// ✅ POST - Mamorona boky vaovao
export const createBook = async(req, res) => {
    const { title, author, category } = req.body;

    try {
        const newBook = new Book({ title, author, category });
        await newBook.save();
        res.status(201).json(newBook);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la création du livre" });
    }
};

// ✅ PUT - Manova boky iray
export const updateBook = async(req, res) => {
    const { id } = req.params;
    const { title, author, category, available } = req.body;

    try {
        const updated = await Book.findByIdAndUpdate(
            id, { title, author, category, available }, { new: true }
        );
        res.status(200).json(updated);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la mise à jour du livre" });
    }
};

// ✅ DELETE - Mamafa boky iray
export const deleteBook = async(req, res) => {
    const { id } = req.params;
    try {
        await Book.findByIdAndDelete(id);
        res.status(200).json({ message: "Livre supprimé avec succès" });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la suppression du livre" });
    }
};