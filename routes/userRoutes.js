import {
    createUser,
    getUsers,
    getUser,
    deleteUser,
    updateUser
} from "../controllers/userController.js";

import express from "express";

const router = express.Router();

router.post("/createUser", createUser);
router.get("/getall", getUsers);
router.get("/:id", getUser);
router.put("/update/:id", updateUser);
router.delete("/delete/:id", deleteUser);
export default router;