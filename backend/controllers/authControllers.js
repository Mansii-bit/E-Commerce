import User from "../model/UserModel.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import { sendMail } from "../util/sendEmail.js";

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' })
}


export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const userExists = await User.findOne({ email });
        if (userExists) return res.json({ message: "User Already Exists" });


        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({ name, email, password: hashedPassword });

        if (user) {
            const otp = Math.floor(Math.random() * 1000000).toString();
            const message = `Welcome to Spree! ${name},
            ThankYou for Registering with US
            Your OTP for Signup is ${otp}
            `
            await sendMail(email, 'Welcome to Store99 - Your OTP for Registration', message);

            return res.status(201).json({
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            })
        } else {
            return res.status(400).json({ message: "Invalid user data" });
        }
    } catch (error) {
        console.log("Error: ", error);
        return res.json({ message: "Error Occured!!" });
    }
}



export const loginUser = async (req, res) => {
    let { email, password } = req.body;

    try {
        let findUser = await User.findOne({ email });
        if (findUser) {

            let matchPassword = bcrypt.compare(password, findUser.password);
            if (matchPassword) {
                return res.json({ id: findUser._id,
                name: findUser.name,
                email: findUser.email,
                role: findUser.role,
                token: generateToken(findUser._id)});
            } else return res.json({ message: "Incorrect Password" });
        }else {
            return res.json({message:"User does not exist!"})
        }
    } catch (error) {
        console.log("Error: ", error);
        res.json("Error");
    }
}

export const getUsers = async (req,res)=>{
    try {
        const users  = await  User.find({}).select('-password');
        return res.json(users);
        
    } catch (error) {
        console.log("error : ",error);
        return res.json({message:"Can not get Users"})
    }
}