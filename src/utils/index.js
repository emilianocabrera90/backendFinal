import bcrypt from 'bcrypt';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const createHash = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const passwordValidation = async (user, password) => {
  return bcrypt.compare(password, user.password);
};

// Solo exportar __dirname si realmente se necesita
export { __dirname };

