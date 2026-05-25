import { useEffect, useState } from "react";
import { SEED_SCHEMES, type Scheme, type Citizen } from "./schemes";

const SCHEMES_KEY = "sachiv.schemes.v1";
const SEARCH_KEY = "sachiv.searches.v1";
const ADMIN_KEY = "sachiv.admin.v1";
const THEME_KEY = "sachiv.theme.v1";

export type SearchLog = {
  id: string;
  at: number;
  citizen: Citizen;
  matchedIds: string[];
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, val: T) {
  if (typeof window !== "undefined") localStorage.setItem(key, JSON.stringify(val));
}

export function useSchemes() {
  const [schemes, setSchemes] = useState<Scheme[]>(SEED_SCHEMES);
  useEffect(() => setSchemes(read<Scheme[]>(SCHEMES_KEY, SEED_SCHEMES)), []);
  const save = (next: Scheme[]) => {
    setSchemes(next);
    write(SCHEMES_KEY, next);
  };
  return {
    schemes,
    addScheme: (s: Scheme) => save([s, ...schemes]),
    updateScheme: (s: Scheme) => save(schemes.map((x) => (x.id === s.id ? s : x))),
    deleteScheme: (id: string) => save(schemes.filter((x) => x.id !== id)),
    reset: () => save(SEED_SCHEMES),
  };
}

export function useSearchLog() {
  const [logs, setLogs] = useState<SearchLog[]>([]);
  useEffect(() => setLogs(read<SearchLog[]>(SEARCH_KEY, [])), []);
  const add = (entry: SearchLog) => {
    const next = [entry, ...read<SearchLog[]>(SEARCH_KEY, [])].slice(0, 200);
    setLogs(next);
    write(SEARCH_KEY, next);
  };
  const clear = () => { setLogs([]); write(SEARCH_KEY, []); };
  return { logs, add, clear };
}

export function logSearchOnce(entry: SearchLog) {
  const existing = read<SearchLog[]>(SEARCH_KEY, []);
  write(SEARCH_KEY, [entry, ...existing].slice(0, 200));
}

export function isAdmin(): boolean {
  return read<boolean>(ADMIN_KEY, false);
}
export function setAdmin(v: boolean) { write(ADMIN_KEY, v); }

export function getTheme(): "light" | "dark" {
  return read<"light" | "dark">(THEME_KEY, "light");
}
export function setTheme(t: "light" | "dark") {
  write(THEME_KEY, t);
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", t === "dark");
  }
}
