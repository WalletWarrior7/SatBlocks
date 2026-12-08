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
        {id : 1, capacityWh : 30, energyWh : 30, loadW : 1}
    ];

    private getBattery(id : number) {
        return this.batteries.find(b => b.id === id);
    }

    private getBatteryStats(battery : Battery) {
        return `Id: ${battery.id}\nCapacity: ${battery.capacityWh}\n` +
            `Energy: ${battery.energyWh}\nLoad: ${battery.loadW}`;
    }
}