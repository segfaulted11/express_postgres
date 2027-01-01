import config from "./config";
import app from "./app";

const main=async()=>{

// Start server
app.listen(config.port, () => {
  console.log(`Server running at http://localhost:${config.port}`);
});
}

main();