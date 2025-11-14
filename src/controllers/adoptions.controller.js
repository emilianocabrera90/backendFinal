import AdoptionModel from "../dao/models/adoption.model.js";
import PetModel from "../dao/models/pet.model.js";
import UserModel from "../dao/models/user.model.js";

// Crear adopción
const createAdoption = async (req, res) => {
  try {
    const { uid, pid } = req.params;

    const user = await UserModel.findById(uid);
    if (!user) return res.status(404).json({ status: "error", error: "User not found" });

    const pet = await PetModel.findById(pid);
    if (!pet) return res.status(404).json({ status: "error", error: "Pet not found" });

    if (pet.adopted) return res.status(400).json({ status: "error", error: "Pet already adopted" });

    pet.adopted = true;
    await pet.save();

    const adoption = await AdoptionModel.create({ user: uid, pet: pid });
    res.status(201).json({ status: "success", payload: adoption });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
};

// Obtener todas las adopciones
const getAdoptions = async (req, res) => {
  try {
    const adoptions = await AdoptionModel.find()
      .populate("user")
      .populate("pet");
    res.json({ status: "success", payload: adoptions });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
};

// Obtener adopción por id
const getAdoptionById = async (req, res) => {
  try {
    const adoption = await AdoptionModel.findById(req.params.aid)
      .populate("user")
      .populate("pet");
    if (!adoption) return res.status(404).json({ status: "error", error: "Adoption not found" });
    res.json({ status: "success", payload: adoption });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
};

export default { createAdoption, getAdoptions, getAdoptionById };


