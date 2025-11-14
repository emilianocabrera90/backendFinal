import { mockUsers } from '../../mocks/users.mock.js';
import { mockPets } from '../../mocks/pets.mock.js';

let mockAdoptions = [];

export default class AdoptionsDao {
    async getAll() {
        return mockAdoptions;
    }

    async getById(aid) {
        return mockAdoptions.find(a => a.id === aid);
    }

    async create(userId, petId) {
        const user = mockUsers.find(u => u._id === userId);
        if (!user) throw new Error("User not found");

        const pet = mockPets.find(p => p._id === petId);
        if (!pet) throw new Error("Pet not found");

        if (pet.adopted) throw new Error("Pet already adopted");

        const newAdoption = {
            id: (mockAdoptions.length + 1).toString(),
            user,
            pet,
            date: new Date()
        };
        pet.adopted = true;
        mockAdoptions.push(newAdoption);
        return newAdoption;
    }
}


