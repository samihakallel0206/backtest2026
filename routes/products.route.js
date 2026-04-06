const express = require("express");
const {
  addProduct,
  getAllProd,
  getOneProd,
  getMyProd,
  updateProd,
  deleteProd,
} = require("../controllers/products.controller");
const isAuth = require("../middlewares/isAuth");
const { productValidation, validation } = require("../middlewares/validator");

const router = express.Router();

//test
// router.get("/testP", (req, res) => {
//   res.status(200).json("Test de la route Produits");
// });
// route pour rajouter un produit dans la collection Product (authentifié)
router.post("/addProd", isAuth, productValidation(), validation, addProduct);
//route pour voir tous les produits (visiteur) : vitrine
router.get("/allProd", getAllProd);
//route pour voir mes produits (les prod de la personne auth "addedBy"  )
// ⚠️ ORDRE IMPORTANT : /myProd doit être AVANT /:id
// sinon Express interprète "myProd" comme un id et appelle getOneProd
router.get("/myProd",isAuth, getMyProd);
//route pour voir un seul produit (visiteur)
router.get("/:id", getOneProd);
//route pour mise à jour d'un produit
router.put('/:id', isAuth, productValidation(), validation, updateProd)
//route pour supprimer un produit (le mien)
router.delete('/:id', isAuth, deleteProd) //isAuth === token[headers] (postaman)

module.exports = router;
