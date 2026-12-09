/*
This class represents the flight systems of a satellite.
Controlling elements like posistion, altitude, rotation.
*/

type Position = {
    x : number,
    y : number,
    z : number
};

type Rotation = {
    x : number,
    y : number,
    z : number
};

export class FlightSystem {
    position: Position = { x: 0, y: 0, z: 0 };
    rotation: Rotation = { x: 0, y: 0, z: 0 };

    public FlightSystemController(command : string,
        x? : number, y? : number, z? : number
    ) {
        switch (command) {
            case "getPosition":
                return this.getPosition();
            case "getRotation":
                return this.getRotation();
            case "changePosition":
                return this.changePosition(x, y, z);
            case "changeRotation":
                return this.changeRotation(x, y, z);
            default:
                throw new Error(`Unknown command: ${command}`);
        }
    }

    private getPosition() {
        return `Position
        \nx: ${this.position.x}
        \ny: ${this.position.y}
        \nz: ${this.position.z}`;
    }
    
    private getRotation() {
        return `Position
        \nx: ${this.rotation.x}
        \ny: ${this.rotation.y}
        \nz: ${this.rotation.z}`;
    }

    private changePosition(xShift = 0, yShift = 0, zShift = 0) {
        this.position.x += xShift;
        this.position.y += yShift;
        this.position.z += zShift;
    }

    private changeRotation(xRot = 0, yRot = 0, zRot = 0) {
        this.rotation.x += xRot;
        this.rotation.y += yRot;
        this.rotation.z += zRot;
    }
}