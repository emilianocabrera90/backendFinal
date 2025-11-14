import { createHash, passwordValidation } from "../utils/index.js";
import UserModel from "../dao/models/user.model.js";

const register = async (req, res) => {
  try {
    const { first_name, last_name, email, password, role } = req.body;
    const hashedPassword = await createHash(password);
    const newUser = await UserModel.create({ first_name, last_name, email, password: hashedPassword, role });
    res.status(201).json({ status: "success", payload: newUser });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user) return res.status(401).json({ status: "error", error: "Invalid credentials" });
    const validPassword = await passwordValidation(user, password);
    if (!validPassword) return res.status(401).json({ status: "error", error: "Invalid credentials" });
    res.json({ status: "success", payload: user });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
};

export default { register, login };



