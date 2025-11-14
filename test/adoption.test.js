import chai from 'chai';
import chaiHttp from 'chai-http';
import mongoose from 'mongoose';
import app from '../src/app.js';

import UserModel from '../src/dao/models/user.model.js';
import PetModel from '../src/dao/models/pet.model.js';
import AdoptionModel from '../src/dao/models/adoption.model.js';

chai.use(chaiHttp);
const expect = chai.expect;

describe("Router /api/adoptions - tests funcionales (mocks)", () => {
  let user;
  let pet1;
  let pet2;
  let adoption;

  before(async () => {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGO_URI);
    }

    await UserModel.deleteMany({});
    await PetModel.deleteMany({});
    await AdoptionModel.deleteMany({});

    user = await UserModel.create({ first_name: "Test", last_name: "User", email: "test@example.com", role: "user" });
    pet1 = await PetModel.create({ name: "Fido", age: 2, species: "dog" });
    pet2 = await PetModel.create({ name: "Milo", age: 1, species: "cat", adopted: true });
  });

  after(async () => {
    await UserModel.deleteMany({});
    await PetModel.deleteMany({});
    await AdoptionModel.deleteMany({});
    mongoose.connection.close();
  });

  it("GET /api/adoptions -> debe devolver 200 y array vacío al inicio", async () => {
    const res = await chai.request(app).get("/api/adoptions");
    expect(res).to.have.status(200);
    expect(res.body.payload).to.be.an('array').that.is.empty;
  });

  it("POST /api/adoptions/:uid/:pid -> debe crear adopción exitosa", async () => {
    const res = await chai.request(app).post(`/api/adoptions/${user._id}/${pet1._id}`);
    expect(res).to.have.status(201);
    adoption = res.body.payload;
  });

  it("POST /api/adoptions/:uid/:pid -> error si user no existe", async () => {
    const fakeUserId = new mongoose.Types.ObjectId(); 
    const res = await chai.request(app).post(`/api/adoptions/${fakeUserId}/${pet1._id}`);
    expect(res).to.have.status(404);
  });

  it("POST /api/adoptions/:uid/:pid -> error si pet no existe", async () => {
    const fakePetId = new mongoose.Types.ObjectId(); 
    const res = await chai.request(app).post(`/api/adoptions/${user._id}/${fakePetId}`);
    expect(res).to.have.status(404);
  });

  it("POST /api/adoptions/:uid/:pid -> error si pet ya adoptado", async () => {
    const res = await chai.request(app).post(`/api/adoptions/${user._id}/${pet2._id}`);
    expect(res).to.have.status(400);
  });

  it("GET /api/adoptions/:aid -> devuelve adopción por id", async () => {
    const res = await chai.request(app).get(`/api/adoptions/${adoption._id}`);
    expect(res).to.have.status(200);
    expect(res.body.payload._id).to.equal(adoption._id.toString());
  });
});








