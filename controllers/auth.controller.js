const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    //décortiquer la requête
    const { name, email, password, phone } = req.body;
    //recherche par mail
    const foundUser = await User.findOne({ email });
    if (foundUser) {
      return res
        .status(400)
        .json({ errors: [{ msg: "Cet Email existe déjà!" }] });
    }
    //mail nouveau → crypte le mot de passe
    const saltRounds = 10;
    const hashPassword = await bcrypt.hash(password, saltRounds);
    //register
    const newUser = new User({ name, email, password: hashPassword, phone });
    await newUser.save();
    //token
    const token = jwt.sign({ id: newUser._id }, process.env.SECRET_KEY, {
      expiresIn: "2h",
    });
    // Retirer le password de la réponse
    const { password: _, ...userWithoutPassword } = newUser.toObject();
    //response
    res.status(201).json({
      success: [{ msg: "Inscription réussie !" }],
      user: userWithoutPassword,
      token,
    });
  } catch (error) {
    res
      .status(400)
      .json({ errors: [{ msg: "Je n'ai pas pu enregistrer" }], error });
  }
};

//login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const foundUser = await User.findOne({ email });
    if (!foundUser) {
      // Message neutre : ne pas révéler si c'est l'email ou le mot de passe
      return res
        .status(400)
        .json({ errors: [{ msg: "Email ou mot de passe incorrect" }] });
    }
    const checkPassword = await bcrypt.compare(password, foundUser.password);
    if (!checkPassword) {
      // Même message neutre
      return res.status(400).json({
        errors: [{ msg: "Email ou mot de passe incorrect" }],
      });
    }
    const token = jwt.sign({ id: foundUser._id }, process.env.SECRET_KEY, {
      expiresIn: "2h",
    });
    // Retirer le password de la réponse
    const { password: _, ...userWithoutPassword } = foundUser.toObject();
    res.status(200).json({
      success: [{ msg: "Connexion réussie !" }],
      user: userWithoutPassword,
      token,
    });
  } catch (error) {
    res
      .status(400)
      .json({ errors: [{ msg: "Je n'ai pas pu vous connecter" }], error });
  }
};
