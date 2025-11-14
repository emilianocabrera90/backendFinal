import UserModel from "../dao/models/user.model.js";
import UserDTO from "../dto/users.dto.js";

const getUsers = async (req, res) => {
  try {
    const users = await UserModel.find();
    const usersDTO = users.map(u => new UserDTO(u));
    res.json({ status: "success", payload: usersDTO });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.uid);
    if (!user) return res.status(404).json({ status: "error", error: "User not found" });
    res.json({ status: "success", payload: new UserDTO(user) });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
};

export default { getUsers, getUserById };


