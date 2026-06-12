import type { Tone } from "../components/Tag";

export interface Skill {
  name: string;
  tone: Tone;
  cat: string;
  desc: string;
}

// Echoes the real Hermes Agent Skills Hub categories (Native / Agents / Creative).
// An homage: names are theirs; copy is ours.
export const SKILLS: Skill[] = [
  { name: "imessage", tone: "gold", cat: "Native", desc: "Read and send iMessage straight from the agent." },
  { name: "findmy", tone: "gold", cat: "Native", desc: "Locate devices and people through Find My." },
  { name: "apple-notes", tone: "gold", cat: "Native", desc: "Create, search, and update Apple Notes." },
  { name: "macos-computer-use", tone: "gold", cat: "Native", desc: "Drive the macOS desktop with vision and clicks." },
  { name: "claude-code", tone: "blue", cat: "Agents", desc: "Hand work to Claude Code as a subagent." },
  { name: "codex", tone: "blue", cat: "Agents", desc: "Run the OpenAI Codex CLI in three modes." },
  { name: "opencode", tone: "blue", cat: "Agents", desc: "Delegate a task to the OpenCode agent." },
  { name: "hermes-agent", tone: "blue", cat: "Agents", desc: "Recurse — spawn another Hermes with its own context." },
  { name: "ascii-art", tone: "green", cat: "Creative", desc: "Render text and images as clean ASCII." },
  { name: "ascii-video", tone: "green", cat: "Creative", desc: "Play video back as live ASCII frames." },
  { name: "architecture-diagram", tone: "green", cat: "Creative", desc: "Draw system diagrams from a prompt." },
  { name: "baoyu-infographic", tone: "green", cat: "Creative", desc: "Generate a full infographic in one shot." },
];

export const CATEGORIES: { tone: Tone; label: string }[] = [
  { tone: "gold", label: "Native" },
  { tone: "blue", label: "Agents" },
  { tone: "green", label: "Creative" },
];
