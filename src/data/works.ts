import fs from "fs";
import path from "path";
import type { Work } from "@/types";

export type { Work };

function getWorksData(): Work[] {
  const filePath = path.join(process.cwd(), "src/data/works.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

export const works: Work[] = getWorksData();

export function getWorkBySlug(slug: string): Work | undefined {
  return getWorksData().find((work) => work.slug === slug);
}

export function getWorksByCategory(category: "ui" | "graphic"): Work[] {
  return getWorksData().filter((work) => work.category === category);
}
