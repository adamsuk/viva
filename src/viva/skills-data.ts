// The agent skills the Skills page describes (https://github.com/adamsuk/viva-skills).
// One source so the page and its tests agree; update it when a skill gains a feature.

export interface SkillFeature {
  name: string;
  text: string;
}

export interface SkillInfo {
  name: string;
  description: string;
  invoke: string;
  features: SkillFeature[];
}

export const SKILLS_REPO = "adamsuk/viva-skills";

export const SKILLS: SkillInfo[] = [
  {
    name: "viva",
    description:
      "One small scenario question about your recent change, with a confidence rating. Practice, not a gate.",
    invoke: "/viva or “check my last commit”",
    features: [
      {
        name: "Dispute a question",
        text: "If the question itself was wrong, say “dispute”. The agent re-checks the code and, if you are right, logs it as disputed so it never counts against you.",
      },
      {
        name: "Check a bot review comment",
        text: "Point it at a CodeRabbit or other bot comment before you forward or act on it. It checks the claim against the code, then asks whether you could defend or refute it. Whether the claim held, and which bot made it, is logged, so the map can show how often each bot was right.",
      },
      {
        name: "Before you approve",
        text: "Reviewing someone else’s or an agent’s PR? Ask for one question on it before you approve. Anything you couldn’t explain is worth asking the author about first.",
      },
      {
        name: "Re-checks what you missed",
        text: "When your log shows a topic you missed a week or more ago and the change touches it, the question is a re-check on that area.",
      },
      {
        name: "Before you post",
        text: "Say /viva prep to optionally write the PR description in your own words, in four sections: Summary (why and what), Key parts, Decisions (including the one you’re least sure of) and Look here (specific spots for the reviewer). It also suggests an Assisted-by trailer from how the change was made. When risk tiers are on (prep v0.3), the prompts follow the same tiers as step 2: high-risk changes need at least one Look here and one decision you’re least sure of, low-risk changes can skip Look here, and normal-risk changes keep the default prompts. Nothing is posted or committed without you.\n\nPrep v0.2 can also suggest Look-here spots taken from the diff. They are optional: you accept, edit, or reject each one, and a suggestion never overwrites text you wrote.",
      },
      {
        name: "Practice mode",
        text: "Say /viva practice to work through your own past merged PRs, one question each, and note whether you had to think or just recalled. That rating stays in a separate file on your device, for Viva’s experiment 1. Then /viva practice with-ai asks a new question on the same PRs while you use your usual AI in another window, for experiment 2. Those answers go only to that file, never the log, so the map shows only your own.",
      },
      {
        name: "Reminder after commits",
        text: "Opt-in: a git post-commit hook prints one line every few commits suggesting /viva on what you just committed. It never blocks a commit, logs nothing and never touches the network. Install it from the viva-skills repo with scripts/install-hook.sh; VIVA_REMIND=off silences it.",
      },
      {
        name: "Options to compare",
        text: "Off by default. Decision questions ask why the change took this approach, what must stay true, and what breaks if it is wrong. Risk tiers skip low-risk changes unless you ask, and offer a second question on high-risk ones. Neither has evidence behind it yet, so each check records which it used, for Viva’s experiment 8.",
      },
      {
        name: "How the change was made",
        text: "It records whether you wrote the change by hand, asked AI why, generated then understood it, delegated it, or an agent built it, so the map can show whether that tracks your understanding.",
      },
    ],
  },
  {
    name: "viva-assess",
    description:
      "Interpret and assess multiple answers or a log excerpt. Flags confident-wrong cases and suggests next steps.",
    invoke: "/viva-assess or paste a log",
    features: [
      {
        name: "Leaves disputes out",
        text: "Disputed checks are a note about question quality, never a gap.",
      },
      {
        name: "Confidence and drift",
        text: "Says whether your sure answers were understood more often than unsure ones, and flags it when your latest checks slipped against earlier ones.",
      },
      {
        name: "How the bots fared",
        text: "When the log records it, says how many of the bot comments you checked held, partly held, or were wrong, per bot.",
      },
      {
        name: "Grades by how the change was made",
        text: "When the log records it, compares understood, partial and missed by how each change was made.",
      },
    ],
  },
];

export interface AgentInfo {
  name: string;
  flag: string;
  note: string;
}

export const AGENTS: AgentInfo[] = [
  { name: "Claude Code", flag: "claude-code", note: "Also works for Grok in many setups." },
  { name: "Cursor", flag: "cursor", note: "" },
  { name: "Codex", flag: "codex", note: "" },
  { name: "Grok", flag: "grok", note: "Reads Claude Code skills too." },
];

export function installCommand(skill: string, agentFlag?: string): string {
  const base = `npx skills add ${SKILLS_REPO} --skill ${skill}`;
  return agentFlag ? `${base} --agent ${agentFlag} -g` : base;
}

/** One global install command per skill for an agent. */
export function agentCommands(agentFlag: string): string[] {
  return SKILLS.map((s) => installCommand(s.name, agentFlag));
}
