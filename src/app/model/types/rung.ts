import { RungContainer } from "../../shared/rung-generator/rung-util";
export class Rung {
    rungId: number;
    accountId: number;
    hashKey: string;
    rungNodes: RungContainer[];
    modified: boolean;
    started: boolean;
    completed: boolean;
    dateCreated: string;
    dateUpdated: string;
}

export class LegRungMatch {
    legRungMatchId?: number;
    rungId: number;
    name: string;
    bet: string;
    ideogramId: number;
    color: string;
}

export class RungLegData {
    rung?: Rung;
    legs?: LegRungMatch[];
}




