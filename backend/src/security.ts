const argon2 = require("argon2");

async function hashPassword(plainPassword: string): Promise<string> {
  return argon2.hashPassword(plainPassword);
}

module.exports = { hashPassword };
