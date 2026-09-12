
import User from "../model/userModel.js";

export const createUser = async (req, res) => {
    try {
        console.log("REQUEST BODY:", req.body);

        const { name, email, age } = req.body;

        const user = await User.create({
            name,
            email,
            age
        });

        res.status(201).json({
            message: "user is created!!!!",
            user: user
        });

    } catch (error) {
        res.status(500).json({
            message: "error creating the user",
            error: error.message
        });
    }
}
export const getAllUsers = async (req, res) => {
    try {
        const users = await Auth.find();

        res.status(200).json({
            message: "Users fetched successfully",
            users
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching users",
            error: error.message
        });
    }
};

export const getUsers = async (req,res) =>{
    try {
const users = await User.find();

res.status(200).json({
    message:"users fetched successfully ",
    users: users
})

    } catch (error) {
        res.status(500).json({
            message :"error getting all users",
            error:error.message
        })
    }
}

export const getUser = async (req,res)=>{
    try{
const id = req.params.id;
const user = await  User.findById(id);
if(!user){
    return res.status(404).json({
        message:"User not found"
    })
}
res.status(200).json({
    message:"user found",
    user : user
})

    }

    catch(error){
  res.status(500).json({
            message :"error getting  user",
            error:error.message
        })
    }
}


export const updateUser =  async (req,res) =>{
    try{ 
const id = req.params.id;
const {name,email,age}= req.body; 
const user = await User.findByIdAndUpdate(
    id,
{name,email,age},
{
    new:true
}

);
if (!user ){
    return res.status(404).json({
        message:"user not found "
    });
}

res.status(200).json({
    message:"user updated successfully",
    user:user
})
    }
    catch(error){

  res.status(500).json({
            message :"error updating the user",
            error:error.message
        })
    }
} 
export const deleteUser = async (req,res) =>{
    try{
        const id = req.params.id;
        const user = await User.findByIdAndDelete(id)
        if (!user){
            return res.status(404).json({
                message :"user noot found "
            });
        }
res.status(200).json({
    message:"user deleted successfully",
    user : user
})

    }
    catch(error){
  res.status(500).json({
            message :"error deleting the user",
            error:error.message
        })
    }
}
export const UpdateUser =  async (req,res) =>{
    try{

const id = req.params.id;

const {name,email,age}= req.body;
 
const user = await User.findByIdAndUpdate(
    id,
{name,email,age},
{
    new:true
}

);

if (!user ){
    return res.status(404).json({
        message:"user not found "
    });
}
 

res.status(200).json({
    message:"user updated successfully",
    user:user
})
    }
    catch(error){

  res.status(500).json({
            message :"error updating the user",
            error:error.message
        })
    }
}