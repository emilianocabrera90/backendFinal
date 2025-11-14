// src/mocks/adoptions.mock.js
export const initialAdoptions = [
  // empezar vacío
];

let adoptions = [...initialAdoptions];

export const getAdoptions = () => adoptions;
export const getAdoptionById = (id) => adoptions.find(a => a._id === id);
export const createAdoption = (adoption) => {
  const newAdoption = { _id: `adp${Date.now()}`, ...adoption };
  adoptions.push(newAdoption);
  return newAdoption;
};
export const updateAdoption = (id, data) => {
  const idx = adoptions.findIndex(a => a._id === id);
  if (idx === -1) return null;
  adoptions[idx] = { ...adoptions[idx], ...data };
  return adoptions[idx];
};
export const deleteAdoption = (id) => {
  const idx = adoptions.findIndex(a => a._id === id);
  if (idx === -1) return null;
  const [deleted] = adoptions.splice(idx, 1);
  return deleted;
};
export const resetAdoptions = () => { adoptions = [...initialAdoptions]; };
