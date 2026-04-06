const jwt = require("jsonwebtoken");
const User = require("../models/User");

const isAdmin = async (req, res, next) => {
  try {
    // le frontend envoie : "Bearer eyJ..."
    // on enlève "Bearer " pour garder seulement le token
    const token = req.headers["authorization"]?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ errors: { msg: "Pas de token" } });
    }
    const decode = jwt.verify(token, process.env.SECRET_KEY);
    const foundUser = await User.findOne({ _id: decode.id });
    if (!foundUser) {
      return res.status(401).json({ errors: { msg: "Utilisateur Introuvable" } });
    }
    if (!foundUser.isAdmin) {
      return res.status(403).json({ errors: { msg: "Vous n'êtes pas admin" } });
    }
    req.user = foundUser;
    next();
  } catch (error) {
    res.status(401).json({ errors: { msg: "Impossible de vérifier!" }, error });
  }
};

module.exports = isAdmin;
