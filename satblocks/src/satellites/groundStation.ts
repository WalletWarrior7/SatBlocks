import { SpacePacket } from "./spacePacket";

/*
This file defines the functions of a ground station
sending space packets and receiving telemetry
from a satellite.
*/

export class GroundStation {
    public encryptPacket(packet : SpacePacket, shift : number) {
        return {
            ...packet,
            data: {
                isEncrypted: true,
                payload: caesarShift(packet.data.payload, shift),
            },
        };
    }

    public caesarEncrypt(payload : string | SpacePacket, shift : number) : string {
        if (typeof payload === "string") {
            return caesarShift(payload, shift);
        }
        return caesarShift(payload.data.payload, shift);
    }

    public caesarDecrypt(payload : string | SpacePacket, shift : number) : string {
        if (typeof payload === "string") {
            return caesarShift(payload, -shift);
        }
        return caesarShift(payload.data.payload, -shift);
    }
}

// Simple encryption cipher
function caesarShift(payload : string, shift : number) : string {
  const s = ((shift % 26) + 26) % 26;

  return payload.replace(/[a-z]/gi, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + s) % 26) + base);
  });
}