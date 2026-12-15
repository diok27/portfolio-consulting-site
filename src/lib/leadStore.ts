import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

export type Lead = {
  id: number;
  createdAt: string;
  funnel: "admission" | "visa" | "tourist" | "residency";
  lang: "uz" | "ru";
  name: string;
  phone: string;
  telegram: string;
  comment: string;
  answers: { id: string; label: string; value: string }[];
  page: string;
  utm: Record<string, string>;
  status: "new" | "processed";
  deleted: boolean;
  crm: boolean | null;
};

const FILE = process.env.LEADS_FILE || (process.env.NODE_ENV === "production" ? "/data/leads.json" : "./data/leads.json");

let queue: Promise<unknown> = Promise.resolve();

async function load(): Promise<Lead[]> {
  try {
    return JSON.parse(await readFile(FILE, "utf8")) as Lead[];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

async function save(leads: Lead[]) {
  await mkdir(dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await writeFile(tmp, JSON.stringify(leads, null, 1));
  await rename(tmp, FILE);
}

function mutate<T>(fn: (leads: Lead[]) => T): Promise<T> {
  const run = queue.then(async () => {
    const leads = await load();
    const out = fn(leads);
    await save(leads);
    return out;
  });
  queue = run.catch(() => {});
  return run;
}

export const listLeads = () => queue.then(load);

export const addLead = (l: Omit<Lead, "id" | "createdAt" | "status" | "deleted">) =>
  mutate((leads) => {
    const lead: Lead = { ...l, id: (leads.at(-1)?.id ?? 0) + 1, createdAt: new Date().toISOString(), status: "new", deleted: false };
    leads.push(lead);
    return lead;
  });

export const patchLead = (id: number, patch: Partial<Pick<Lead, "status" | "deleted" | "crm">>) =>
  mutate((leads) => {
    const l = leads.find((x) => x.id === id);
    if (l) Object.assign(l, patch);
  });
