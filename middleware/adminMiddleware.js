import express from "express";
export const adminMiddleware = (req, res, next) => {



if (req.user.role !== 1) {
return res.status(403).json({ message: "Access denied. Admins only." });

}
 
next();
}