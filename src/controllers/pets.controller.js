import PetModel from "../dao/models/pet.model.js";

const getPets = async (req, res) => {
  try {
    const pets = await PetModel.find();
    res.json({ status: "success", payload: pets });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
};

const getPetById = async (req, res) => {
  try {
    const pet = await PetModel.findById(req.params.pid);
    if (!pet) return res.status(404).json({ status: "error", error: "Pet not found" });
    res.json({ status: "success", payload: pet });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
};

export default { getPets, getPetById };






