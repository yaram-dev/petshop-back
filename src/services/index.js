const { PrismaClient } = require("../../generated/prisma/index.js");

const PRISMA = new PrismaClient();
module.exports = {PRISMA};