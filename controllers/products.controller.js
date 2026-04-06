const Products = require("../models/Products");

//le rajout d'un Prod
exports.addProduct = async (req, res) => {
  try {
    const newProd = new Products({ ...req.body, addedBy: req.user._id });
    await newProd.save();
    res.status(201).json({ msg: "Produit rajouté avec succès", newProd });
  } catch (error) {
    res.status(400).json({ msg: "Problème est survenu lors du rajout de ce produit", error });
  }
};

// voir tous les produits
exports.getAllProd = async (req, res) => {
  try {
    const listProd = await Products.find();
    res.status(200).json({ msg: "La list des produits", listProd });
  } catch (error) {
    res.status(400).json({ msg: "Impossible de voir les produits", error });
  }
};

//voir un seul produit
exports.getOneProd = async (req, res) => {
  try {
    const { id } = req.params;
    const prodToGet = await Products.findById(id);
    if (!prodToGet) {
      return res.status(404).json({ msg: "Produit non trouvé" });
    }
    res.status(200).json({ msg: "Le produit recherché est", prodToGet });
  } catch (error) {
    res.status(400).json({ msg: "Impossible de trouver le produit", error });
  }
};

//voir mes propres produits
exports.getMyProd = async (req, res) => {
  try {
    const myProdList = await Products.find({ addedBy: req.user._id });
    res.status(200).json({ msg: "List de vos produits:", myProdList });
  } catch (error) {
    res.status(400).json({ msg: "Impossible de trouver vos produits", error });
  }
};

//mise à jour de mon produit
exports.updateProd = async (req, res) => {
  try {
    const { id } = req.params;
    const prodToFind = await Products.findById(id);
    if (!prodToFind) {
      return res.status(404).json({ msg: "Produit non trouvé!!" });
    }
    //comparer le propriétaire du prod avec le user qui fait la requête
    if (prodToFind.addedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ msg: "Tu n'as pas le droit de l'éditer" });
    }
    // filtrer le body : seulement les champs autorisés
    const { title, description, price, image, quantity } = req.body;
    const prodToEdit = await Products.findByIdAndUpdate(
      id,
      { title, description, price, image, quantity },
      { new: true }
    );
    res.status(200).json({ msg: "Produit mis à jour avec succès", prodToEdit });
  } catch (error) {
    res.status(400).json({ msg: "Impossible d'éditer ce produit", error });
  }
};

// suppression d'un produit
exports.deleteProd = async (req, res) => {
  try {
    const { id } = req.params;
    const prodToFind = await Products.findById(id);
    if (!prodToFind) {
      return res.status(404).json({ msg: "Produit non trouvé" });
    }
    if (prodToFind.addedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ msg: "Tu n'as pas le droit de supprimer ce produit!!" });
    }
    await Products.findByIdAndDelete(id);
    res.status(200).json({ msg: "Produit supprimé avec succès", prodToDel: prodToFind });
  } catch (error) {
    res.status(400).json({ msg: "Impossible de supprimer ce produit", error });
  }
};
