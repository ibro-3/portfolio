import standaloneJson from "./standalone.json";
import type { Project } from "./projects";

export interface CaseStudy {
  id: string;
  problem: string;
  decisions: { title: string; detail: string }[];
  result: string;
  status?: string;
  stack: string[];
}

/** Curated-only projects (private or unpushed repos) that cannot come from the GitHub API. */
export const STANDALONE_PROJECTS: Project[] = standaloneJson as Project[];

/** Editorial case studies. Every fact is sourced from each repository's README and CI. */
export const CASE_STUDIES: Record<string, CaseStudy> = {
  nowpill: {
    id: "nowpill",
    problem: "Habit tracking that needs an account or a connection loses the moment a user is offline.",
    decisions: [
      {
        title: "Local and offline data",
        detail:
          "Streaks, freeze tokens, notes and backups stay on the device, with no account and no AI dependency.",
      },
      {
        title: "Replay derived Habit Score",
        detail:
          "A score from 0 to 100 decays on misses and rebuilds on backfill, so one missed day does not erase history.",
      },
      {
        title: "Spring driven Today dashboard",
        detail:
          "A progress ring and an Up Next card order due reminders, anchored habits and the streak most at risk.",
      },
    ],
    result: "v0.70.0 with a CI workflow and 287 author commits as of December 2026.",
    status: "v0.70.0",
    stack: ["Flutter", "Dart", "Material 3 Expressive"],
  },
  mailin: {
    id: "mailin",
    problem:
      "Desktop email clients usually tie one protocol stack to one operating system and store credentials outside the OS keyring.",
    decisions: [
      {
        title: "One Rust core, two native front ends",
        detail:
          "GTK 4 with libadwaita on Linux and WinUI 3 on Windows share the same IMAP and SMTP implementation.",
      },
      {
        title: "Offline SQLite cache",
        detail:
          "Incremental sync, IDLE, CONDSTORE flag deltas and outbox retry keep mail readable without a connection.",
      },
      {
        title: "Credentials in the OS keyring",
        detail:
          "STARTTLS upgrades are tested against an in process server, and the local store is benchmarked at 10k and 50k messages.",
      },
    ],
    result:
      "Automated core, protocol, HTML and Windows cross compile checks pass, with 221 author commits as of December 2026.",
    status: "0.1.0 release candidate. Not a finished release: Windows rendering and clean Flatpak installation still need a device check.",
    stack: ["Rust", "GTK 4", "WinUI 3", "SQLite", "IMAP", "SMTP"],
  },
  ydj2: {
    id: "ydj2",
    problem:
      "A French local business directory needed a typed rebuild that keeps every listing fast and shareable without hotlinking the source site.",
    decisions: [
      {
        title: "Generated business pages",
        detail:
          "135 business pages and 155 static pages are generated from MySQL with hourly incremental revalidation.",
      },
      {
        title: "Local public assets",
        detail:
          "Logos, category icons and imagery are served from public rather than hotlinked at runtime.",
      },
      {
        title: "Search with tests",
        detail:
          "Keyword and category filtering run over all 135 listings, with Vitest covering helpers, validation and row mapping.",
      },
    ],
    result: "Live at ydj2.vercel.app with 37 author commits as of December 2026.",
    status: "Live demo",
    stack: ["Next.js", "TypeScript", "MySQL", "Vitest"],
  },
  ytdlp: {
    id: "ytdlp",
    problem:
      "Video downloaders usually force one widget style across platforms and lose their queue when the app restarts.",
    decisions: [
      {
        title: "Bundled engine",
        detail:
          "yt-dlp and ffmpeg ship inside the app, covering over 1000 sites with no host Python or ffmpeg install.",
      },
      {
        title: "Host native interfaces",
        detail:
          "Material 3 on Android, Cupertino on macOS, Fluent UI on Windows and GTK4 with Adwaita on Linux, under one red seed theme.",
      },
      {
        title: "Restart surviving queue",
        detail:
          "Riverpod and go_router drive concurrent downloads with pause, resume, reorder and resume from partial files.",
      },
    ],
    result: "92 author commits and 1 GitHub star as of December 2026.",
    status: "Android, Linux, Windows and macOS",
    stack: ["Flutter", "Dart", "Riverpod", "yt-dlp", "ffmpeg"],
  },
  wishare: {
    id: "wishare",
    problem:
      "Sending files across a LAN normally means a cloud relay, or a shared PIN that can be sniffed during pairing.",
    decisions: [
      {
        title: "PIN proven, never sent",
        detail:
          "SRP-6a PAKE over RFC 5054 2048 bit groups proves the PIN on both devices and binds each request to the session key.",
      },
      {
        title: "Direct HTTPS transfers",
        detail:
          "Resumable chunks and SHA-256 verification move files peer to peer with no account and no server relay.",
      },
      {
        title: "Browser sharing",
        detail:
          "Selected files can be hosted on the sender HTTPS server behind a 30 minute rate limited numeric code.",
      },
    ],
    result:
      "v0.5.0 across Linux, Android and Windows with drag and drop intake and 33 author commits as of December 2026.",
    status: "v0.5.0",
    stack: ["Flutter", "Dart", "SRP-6a", "HTTPS", "Material 3"],
  },
};

export function getCaseStudy(id: string): CaseStudy | undefined {
  return CASE_STUDIES[id];
}
