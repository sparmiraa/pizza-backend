import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export const hash = async (value) => {
  return await bcrypt.hash(value, SALT_ROUNDS);
}
