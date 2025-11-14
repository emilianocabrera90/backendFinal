// src/dao/users.dao.js
export default class UserDTO {
  constructor(user) {
    if (!user) throw new Error("User is undefined, cannot create UserDTO");
    this.id = user._id;
    this.first_name = user.first_name;
    this.last_name = user.last_name;
    this.email = user.email;
    this.role = user.role;
    this.pets = user.pets || [];
  }
}
