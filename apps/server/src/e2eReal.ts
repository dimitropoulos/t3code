// @ts-nocheck -- throwaway e2e proof
import * as CP from "node:child_process"; import * as OS from "node:os"; import { out, sleep } from "./e2eSrv.ts";
export const MAC = process.platform === "darwin", WIN = process.platform === "win32";
export const begin = async (a) => { await a.onboarded(); for (const n of ["Start without an agent", "Start"]) { const b = a.page.getByRole("button", { name: n, exact: true }).filter({ visible: true }).first(); if (await b.count()) { await b.click(); await sleep(1500); } } };
export const info = () => out(`os ${OS.version()} ${OS.release()} ${OS.arch()}${MAC ? ` macOS ${CP.spawnSync("sw_vers", ["-productVersion"], { encoding: "utf8" }).stdout.trim()}` : ""} node ${process.version}`);
