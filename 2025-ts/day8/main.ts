import { readFileSync } from "fs";

const CONNECTIONS = 10; // for test input
// const CONNECTIONS = 1000; // for real input

function main() {
    let junctionBoxes = loadInput("test-input.txt");
    // let junctionBoxes = loadInput("input.txt");
    console.log("Part 1: " + part1(junctionBoxes));
    console.log("Part 2: " + part2(junctionBoxes));
}

function loadInput(filepath: string): JunctionBox[] {
    const lines = readFileSync(filepath, "utf-8").split("\n");
    const junctionBoxes = new Array<JunctionBox>();
    for (const line of lines) {
        if (line == "") {
            continue;
        }
        junctionBoxes.push(new JunctionBox(line));
    }
    return junctionBoxes;
}

class JunctionBox {
    xPos: number;
    yPos: number;
    zPos: number;

    constructor(public positionString: string) {
        const positions = positionString.split(",");
        if (positions.length != 3) {
            throw new Error(`Invalid positionString "${positionString}"`);
        }

        this.xPos = Number(positions[0]);
        this.yPos = Number(positions[1]);
        this.zPos = Number(positions[2]);
    }
}

class DistanceRecord {
    constructor(
        public distance: number,
        public firstBoxPosString: string,
        public secondBoxPosString: string,
    ) {}
}

function distance3D(point1: JunctionBox, point2: JunctionBox): DistanceRecord {
    const distance = Math.sqrt(
        (point2.xPos - point1.xPos) ** 2 +
            (point2.yPos - point1.yPos) ** 2 +
            (point2.zPos - point1.zPos) ** 2,
    );
    return new DistanceRecord(distance, point1.positionString, point2.positionString);
}

function part1(boxes: JunctionBox[]): number {
    const distances = new Array<DistanceRecord>();
    for (let index1 = 0; index1 < boxes.length; index1++) {
        for (let index2 = index1 + 1; index2 < boxes.length; index2++) {
            distances.push(distance3D(boxes[index1], boxes[index2]));
        }
    }

    const sortedDistances: DistanceRecord[] = distances.sort((d1, d2) => {
        return d1.distance - d2.distance;
    });

    const circuits = new Array<Set<string>>();
    for (let index = 0; index < CONNECTIONS; index++) {
        const distRec = sortedDistances[index];
        const seenCircuits = new Array<number>();
        for (let circuitIndex = 0; circuitIndex < circuits.length; circuitIndex++) {
            const circuit = circuits[circuitIndex];
            if (
                circuit.has(distRec.firstBoxPosString) ||
                circuit.has(distRec.secondBoxPosString)
            ) {
                circuit.add(distRec.firstBoxPosString);
                circuit.add(distRec.secondBoxPosString);
                seenCircuits.push(circuitIndex);
            }
        }
        if (seenCircuits.length == 0) {
            circuits.push(
                new Set([distRec.firstBoxPosString, distRec.secondBoxPosString]),
            );
        }

        if (seenCircuits.length > 1) {
            const mergedCircuit = new Set<string>();
            // Need to iterate in reverse so the indexes don't get messed up as we take
            // items out of the circuits array.
            for (let circuitIndex of seenCircuits.reverse()) {
                const circuit = circuits.splice(circuitIndex, 1)[0];
                // @ts-ignore
                for (let value of circuit.values()) {
                    mergedCircuit.add(value);
                }
            }
            circuits.push(mergedCircuit);
        }
    }

    const circuitSizes = new Array<number>();
    for (const circuit of circuits) {
        circuitSizes.push(circuit.size);
    }
    // TODO If there are a very large number of circuits we don't need to sort the whole
    // list, we only need the 3 largest ones.
    const sortedCircuitSizes = circuitSizes.sort().reverse();

    return sortedCircuitSizes[0] * sortedCircuitSizes[1] * sortedCircuitSizes[2];
}

function part2(lines: JunctionBox[]): number {
    return 0;
}

main();
