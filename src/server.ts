import app from "./app"
import config from "./config";
import { prisma } from "./lib/prisma";
const port = config.port
async function main() {
    try {
        await prisma.$connect();
        console.log("Here is the connected successfully prisma database client");
    app.listen(port , () => {
        console.log(`"server is running on", ${port}`);
    } )
    } catch (error) {
        console.error("Error starting is the server", error)
        await prisma.$disconnect()
        process.exit(1);

    }
}
main()