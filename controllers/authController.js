import { userModel } from "../model/user.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
export async function register(req,res){
    try {
        const {username,name,password,email} = req.body
        const user = await userModel.findOne({username})
        if(user){
            return res.status(400).json({message:"User already exists."})
        }
        const hashedPassword = await bcrypt.hash(password,10)
        await userModel.create({username,name,password:hashedPassword,email})
        return res.status(201).json({message:"User Created Successfully"})
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}
export async function login(req,res){
    try {
        const {username,password} = req.body
        const user = await userModel.findOne({username})
        if(!user){
            return res.status(400).json({message:"User Not exists."})
        }
        const isCorrect = await bcrypt.compare(password,user.password)
        if(!isCorrect){
            return res.status(400).json({message:"Passwords are not matching"})
        }
        const payload = {
            username,
            name:user.name,
            email:user.email,
        }
        const jwtToken = jwt.sign(payload,process.env.secret_key,{expiresIn:"30d"})
        return res.status(200).json({jwt_token : jwtToken})
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}