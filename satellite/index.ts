import express from "express";
import cors from "cors";
import createRouter from "./api.ts";
import { SatController } from "./satellite";

const port = "3001";
const host = "0.0.0.0";
const app = express();
const sat = new SatController();

app.use(cors({ origin: "http://localhost:8080" }))
app.use("/api", createRouter(sat));

const server = app.listen(parseInt(port), host, (err : Error | undefined) => {
    if (typeof err === "undefined") {
        const addrInfo = server.address();
        const { address, port } = addrInfo && typeof addrInfo === "object" ? addrInfo : {};
        console.log(`Server running at http://${address}:${port}`);
    } else {
        console.log("Server NOT running: ", err);
    }
})