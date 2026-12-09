import express, { Request, Response, Router } from "express";
import { SatController} from "./satellite";

export default function createRouter(
    sat : SatController
) {
    const router = Router();

    router.use(express.json({ limit: "1Mb" }));

    router.post("/packet", (req : Request, res : Response) => {
        const packet = req.body;

        try {
            const response = sat.receivePacket(packet);
            res.json({ok : true, response});
        } catch (err) {
            res.status(400).json({ok : false, error : String(err)});
        }
    });

    return router;
}