import { logParts } from "../types.ts";

function splitLog(log: string): string[] {
    return log.split('\n')
}

function findSetup(logArray: string[]): logParts[] {
    const isTurnOne = (line: string) => line.startsWith("Turn # 1")
    const turnOneIndex : number = logArray.findIndex(isTurnOne)
    const setup: string[] = logArray.slice(0, turnOneIndex-1)
    const turns: string[] = logArray.slice(turnOneIndex)
    return [{ setup, turns }]
}