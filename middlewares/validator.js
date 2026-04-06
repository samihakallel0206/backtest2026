const { check, validationResult } = require("express-validator");

exports.registerValidation = () => [
  check("name", "Nom est obligatoire").not().isEmpty(),
  check("email", "Entrer un email valide").isEmail(),
  check(
    "password",
    "Entrer un password avec min 5 caractère et 15 max"
  ).isLength({ min: 5, max: 15 }),
];
exports.productValidation = () => [
  check("title", "Le titre est obligatoire").not().isEmpty(),
  check("price", "Le prix doit être un nombre positif").isFloat({ min: 0 }),
];

exports.loginValidation = () => [
  check("email", "Entrer un email valide").isEmail(),
  check(
    "password",
    "Entrer un password avec min 5 caractère et 15 max"
  ).isLength({ min: 5, max: 15 }),
];
exports.validation = (req, res, next) => {
  const errors = validationResult(req);
  errors.isEmpty() ? next() : res.status(400).json({ errors: errors.array() });
};
