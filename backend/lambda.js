const serverless = require("serverless-http");
const app = require("./src/app");
const connectDB = require("./src/config/db");

const handler = serverless(app);

module.exports.handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  await connectDB();
  return handler(event, context);
};