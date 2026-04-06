const User = require("../models/User");
const Products = require("../models/Products");

exports.getAllUsers = async (req, res) => {
  try {
    const listUsers = await User.find().select("-password");
    res
      .status(200)
      .json({ success: { msg: "La liste des utilisateurs" }, listUsers });
  } catch (error) {
    res
      .status(400)
      .json({ errors: { msg: "Impossible de trouver les utilisateur" } });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userToDel = await User.findByIdAndDelete(id);
    if (!userToDel) {
      return res
        .status(404)
        .json({ errors: { msg: "Cet utilisateur n'existe pas!" } });
    }
    //supprime ses produits
    await Products.deleteMany({ addedBy: id });

    res.status(200).json({
      success: { msg: "Suppression réussite!" },
      userToDel,
    });
  } catch (error) {
    res.status(400).json({ errors: { msg: "Impossible de supprimer..." } });
  }
};

exports.getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const userToGet = await User.findById(id).select("-password");
    if (!userToGet) {
      return res
        .status(404)
        .json({ errors: { msg: "Cet utilisateur n'existe pas!" } });
    }
    res.status(200).json({
      success: { msg: "Utilisateur est:" },
      userToGet, //sous forme d'objet
    });
  } catch (error) {
    res.status(400).json({ errors: { msg: "Impossible de trouver..." } });
  }
};
