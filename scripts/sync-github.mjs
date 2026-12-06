/**
 * Refresh the verified GitHub repository snapshot used by src/data/stats.ts.
 *
 * Usage: npm run stats:github
 *
 * The snapshot is committed so the site stays accurate and buildable without
 * network access. Re-run this script whenever repositories change.
 */
import { writeFile } from "node:fs/promises";

const USERNAME = "ATTARAYOUB";
const API_URL = `https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner&sort=updated`;
const OUTPUT = new URL("../src/data/github-repos.json", import.meta.url);

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "ayoub-attar-portfolio-stats",
  "X-GitHub-Api-Version": "2022-11-28",
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

const response = await fetch(API_URL, { headers });

if (!response.ok) {
  throw new Error(`GitHub API request failed: ${response.status} ${response.statusText}`);
}

const payload = await response.json();

if (!Array.isArray(payload)) {
  throw new Error("Unexpected GitHub API response: expected an array of repositories");
}

const repos = payload
  .map((repo) => ({
    name: repo.name,
    fork: Boolean(repo.fork),
    archived: Boolean(repo.archived),
    description: repo.description ?? "",
    language: repo.language ?? null,
    htmlUrl: repo.html_url,
    pushedAt: repo.pushed_at,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const snapshot = {
  source: API_URL,
  username: USERNAME,
  syncedAt: new Date().toISOString().slice(0, 10),
  repos,
};

await writeFile(OUTPUT, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");

const forks = repos.filter((repo) => repo.fork).length;
const archived = repos.filter((repo) => !repo.fork && repo.archived).length;

console.log(
  `Saved ${repos.length} public repositories to src/data/github-repos.json ` +
    `(${forks} fork, ${archived} archived).`,
);
