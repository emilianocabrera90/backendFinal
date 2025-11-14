import dotenv from 'dotenv';
dotenv.config();

const useMocks =
  process.env.USE_MOCKS === "true" ||
  process.env.NODE_ENV === "test";

let usersService;
let petsService;
let adoptionsService;
let __resetMocks;

// -------------------------
//  MODO MOCKS
// -------------------------
if (useMocks) {
  const usersMock = await import("../mocks1/users.mock.js");
  const petsMock = await import("../mocks1/pets.mock.js");
  const adoptionsMock = await import("../mocks1/adoptions.mock.js");

  // USERS SERVICE (MOCK)
  usersService = {
    getAll: async () => usersMock.getUsers(),
    getById: async (id) => usersMock.getUserById(id),
    getByEmail: async (email) => usersMock.getUserByEmail(email),
    create: async (data) => usersMock.createUser(data),
    update: async (id, data) => usersMock.updateUser(id, data),
    delete: async (id) => usersMock.deleteUser(id),
  };

  // PETS SERVICE (MOCK)
  petsService = {
    getAll: async () => petsMock.getPets(),
    getById: async (id) => petsMock.getPetById(id),
    create: async (data) => petsMock.createPet(data),
    update: async (id, data) => petsMock.updatePet(id, data),
    delete: async (id) => petsMock.deletePet(id),
  };

  // ADOPTIONS SERVICE (MOCK)
  adoptionsService = {
    getAll: async () => adoptionsMock.getAdoptions(),
    getById: async (id) => adoptionsMock.getAdoptionById(id),
    create: async (data) => adoptionsMock.createAdoption(data),
    update: async (id, data) => adoptionsMock.updateAdoption(id, data),
    delete: async (id) => adoptionsMock.deleteAdoption(id),
  };

  __resetMocks = () => {
    usersMock.resetUsers();
    petsMock.resetPets();
    adoptionsMock.resetAdoptions();
  };

  console.log("🚀 Services cargados en MODO TEST (sin Mongo)");
}

// -------------------------
//  MODO REAL (BD)
// -------------------------
else {
  const { default: UsersDAO } = await import("../dao/users.dao.js");
  const { default: PetsDAO } = await import("../dao/pets.dao.js");
  const { default: AdoptionDAO } = await import("../dao/adoptions.dao.js");

  const { default: UserRepository } = await import("../repository/UserRepository.js");
  const { default: PetRepository } = await import("../repository/PetRepository.js");
  const { default: AdoptionRepository } = await import("../repository/AdoptionRepository.js");

  usersService = new UserRepository(new UsersDAO());
  petsService = new PetRepository(new PetsDAO());
  adoptionsService = new AdoptionRepository(new AdoptionDAO());

  __resetMocks = () => {}; // no hace nada en modo real

  console.log("🔧 Services cargados en MODO REAL");
}

export { usersService, petsService, adoptionsService, __resetMocks };
