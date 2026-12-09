/*
This class represents the power systems of a satelllite,
containing elements like power level and battery voltage.
*/

type Battery = {
    id : number,
    capacityWh : number,
    energyWh : number,
    loadW : number
};

export class PowerSystem {
    private batteries : Battery[] = [
        {id : 1, capacityWh : 30, energyWh : 30, loadW : 1},
        {id : 2, capacityWh : 30, energyWh : 30, loadW : 1}
    ];

    public PowerSystemController(command : string, id? : number, loadAmount? : number) {
        switch (command) {
            case "getBatteryStats": {
                return this.getBatteryStats(this.requireBattery(command, id));
            }

            case "changeBatteryLoad": {
                if (loadAmount === undefined) {
                    throw new Error("changeBatteryLoad requires an amount to change");
                }
                return this.changeBatteryLoad(this.requireBattery(command, id), loadAmount);
            }

            default:
                throw new Error(`Unknown command: ${command}`);
        }
    }

    private getBatteryStats(battery : Battery) {
        return `Id: ${battery.id}\nCapacity: ${battery.capacityWh}\n` +
            `Energy: ${battery.energyWh}\nLoad: ${battery.loadW}`;
    }

    private changeBatteryLoad(battery : Battery, amount : number) {
        const newLoad = battery.loadW + amount;

        if (newLoad < 0) {
            throw new Error(`Battery ${battery.id} load cannot be negative`);
        }

        battery.loadW = newLoad;

        return `Battery ${battery.id} new load: ${battery.loadW}`;
    }

    private requireBattery(command : string, id? : number) {
        if (id === undefined) {
            throw new Error(`${command} requires a battery id`);
        }

        const battery = this.batteries.find(b => b.id === id);

        if (!battery) {
            throw new Error(`Battery with id ${id} not found`);
        }

        return battery;
    }
}