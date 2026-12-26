import { CASE_STUDIES, STANDALONE_PROJECTS, type CaseStudy } from "../data/caseStudies";
import type { Project } from "../data/projects";
import { CaseStudySection } from "./CaseStudySection";

const DEEP_IDS = ["nowpill", "mailin", "ydj2"] as const;
const COMPACT_IDS = ["ytdlp", "wishare"] as const;
const SECTION_ID: Record<string, string> = {
  nowpill: "work-nowpill",
  mailin: "work-mailin",
  ydj2: "work-yellow-djibouti",
  ytdlp: "work-ytdlp",
  wishare: "work-wishare",
};

/** Standalone projects have no invented case-study prose until the owner supplies it. */
function standaloneStudy(project: Project): CaseStudy {
  return {
    id: project.id,
    problem: project.description,
    decisions: [],
    result: "",
    status: project.badge,
    stack: project.tags,
  };
}

export function FeaturedWork({ projects }: { projects: Project[] }) {
  const byId = (id: string) => projects.find((p) => p.id === id);
  const entries: { project: Project; study: CaseStudy; id: string; variant: "deep" | "compact" }[] =
    [];

  for (const id of DEEP_IDS) {
    const project = byId(id);
    const study = CASE_STUDIES[id];
    if (project && study) {
      entries.push({ project, study, id: SECTION_ID[id], variant: "deep" });
    }
  }
  for (const id of COMPACT_IDS) {
    const project = byId(id);
    const study = CASE_STUDIES[id];
    if (project && study) {
      entries.push({ project, study, id: SECTION_ID[id], variant: "compact" });
    }
  }
  for (const project of STANDALONE_PROJECTS) {
    entries.push({
      project,
      study: getCaseStudyFor(project) ?? standaloneStudy(project),
      id: `work-${project.id}`,
      variant: "compact",
    });
  }

  return (
    <>
      {entries.map((entry, index) => (
        <CaseStudySection
          key={entry.id}
          project={entry.project}
          study={entry.study}
          id={entry.id}
          variant={entry.variant}
          alt={index % 2 === 1}
        />
      ))}
    </>
  );
}

function getCaseStudyFor(project: Project): CaseStudy | undefined {
  return CASE_STUDIES[project.id];
}
