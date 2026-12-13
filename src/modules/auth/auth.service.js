import { User } from "../../database/models/user.model.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


export const signup = async (req, res) => {

    const { name, email, password, profileName, role } = req.body;
    const user = await User.findOne({ email });
    if (user) {
        res.status(400).json({ message: "E-mail is already exsist" })
    }
    else {
        const isProfileName = await User.findOne({ profileName });
        if (isProfileName) {
            return res.status(400).json({ message: "profileName is already exsist" })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const createdUser = await User.create({ name, email, password: hashedPassword, profileName, role });
        const userId = createdUser._id;
        const userRole = createdUser.role;
        const token = jwt.sign({ userId, userRole }, process.env.JWT_SECRET, { expiresIn: "1d" });
        res.status(201).json({ message: "user created successfully", data: { createdUser , token } })
    }
}
export const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "user not found !!!" })
    const isPassword = await bcrypt.compare(password, user.password);
    if (!isPassword) return res.status(400).json({ message: "Password is not correct" })
    const userId = user._id;
    const userRole = user.role;
    const token = jwt.sign({ userId, userRole }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.status(200).json({ message: "Login successfully", token })
}

