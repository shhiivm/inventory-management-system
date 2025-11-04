require("dotenv").config();
const { PUBLIC_DATA } = require("./constant");
const app = require("./src/app");



app.listen(PUBLIC_DATA.port, () => {
  console.log(`Server is live on port ${PUBLIC_DATA.port}`);
});
