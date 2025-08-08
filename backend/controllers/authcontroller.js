//let users = []; // In-memory user storage (temporary)

import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// REGISTER
export async function register(req,res) {
    const { username, email, password } = req.body;

    try {
        const userExists = await User.findOne({ username });
        if (userExists) {
            return res.status(400).send('Username already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({ username, email, password: hashedPassword });
        await user.save();
        
                res.status(201).json({ message: 'User registered successfully' });
    } catch (e) {
        console.log(e);
        return res.status(500).json({ message: "Error registering user" });
    } 
}


// LOGIN
export async function login(req, res) {
    

    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).send("User not found");
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).send("Invalid password");
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' })

        res.status(200).json({ message: "Login successful", user, token });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Error logging in" });
    } 
}
