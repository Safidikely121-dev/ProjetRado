// backend/controllers/userController.js
import User from "../models/User.js";
import jwt from "jsonwebtoken";

// ✅ Fonc: mamorona JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// ✅ REGISTER (création utilisateur)
export const registerUser = async(req, res) => {
    const { name, email, password } = req.body;

    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "Email déjà utilisé" });
        }

        const user = await User.create({ name, email, password });
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de l’inscription" });
    }
};

// ✅ LOGIN (connexion utilisateur)
export const loginUser = async(req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: "Email ou mot de passe invalide" });
        }
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la connexion" });
    }
};