import express, { Request, Response, Router } from "express";

export default function createRouter(

) {
    const router = Router();

    router.use(express.json({ limit: "1Mb" }));

    router.post("/packet", (req : Request, res : Response) => {
        const packet = req.body;

        // Do stuff here

        res.json({ ok: true, response: packet });
    });

        router.post("/command", (req : Request, res : Response) => {
        const packet = req.body;
        res.json({ ok: true, response: packet });
    });

    return router;
}