const express = require("express");
const {
  getAllUsers,
  deleteUser,
  getOne,
} = require("../controllers/users.controller");
const isAdmin = require("../middlewares/isAdmin");

const router = express.Router();

// test route pour l'admin
// router.get("/testAdmin", (req, res) => {
//   res.status(200).json({ msg: "Hello Admin!!" });
// });

// route pour getAll: visualiser tous les users
router.get("/all", isAdmin, getAllUsers);
//route pour supprimer un user
router.delete("/:id", isAdmin, deleteUser);
// route pour avoir un user 
router.get("/:id", isAdmin, getOne);
// route pour supprimer
module.exports = router;
