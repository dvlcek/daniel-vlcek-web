import assert from "node:assert/strict";
import { test } from "node:test";
import { financeos, getPortfolioEntries, getPublishedProject, getPublishedProjects, getWorkDraftsForReview, getWorkReviewProject, homepageProjects, isPublishedProject, projects, vlkoMotion, type Project } from "../src/content/projects";
import { caseStudyAngles, getBeats } from "../src/content/case-study";
import sitemap from "../src/app/sitemap";
import { NextRequest } from "next/server";
import { proxy } from "../src/proxy";
import { getPortfolioNavigation } from "../src/lib/portfolio-navigation";

function approvedProject(): Project {
  return {
    ...structuredClone(financeos),
    status: "published",
    approvals: { classification: true, role: true, claims: true, media: true },
    role: "Synthetic approved role used only in this test",
    media: ["overview", "workflow", "detail"].map(name => ({ src: `/images/work/synthetic/${name}.webp`, alt: "Synthetic interface", caption: "Synthetic fixture", width: 1440, height: 900, approved: true })),
  };
}

test("the overview adds one internal tool to the four homepage projects while drafts stay registered", () => {
  assert.equal(financeos.status, "draft");
  assert.equal(isPublishedProject(financeos), false);
  assert.equal(getPublishedProject("financeos"), undefined);
  assert.equal(getPublishedProject("unknown-project"), undefined);
  assert.equal(vlkoMotion.status, "draft");
  assert.equal(getPublishedProject(vlkoMotion.slug), undefined);
  assert.ok(projects.includes(financeos) && projects.includes(vlkoMotion));
  assert.deepEqual(homepageProjects.map(project => project.slug), ["mini-sklady", "pokracuj-studio", "vlko-finance", "vlko-business-os"]);
  assert.deepEqual(getPublishedProjects().map(project => project.slug), ["mini-sklady", "pokracuj-studio", "vlko-finance", "vlko-business-os", "ai-automation-systems"]);
  assert.deepEqual(getPortfolioEntries().map(({ project, href }) => [project.slug, href]), [
    ["mini-sklady", "/work/mini-sklady"],
    ["pokracuj-studio", "/work/pokracuj-studio"],
    ["vlko-finance", "/work/vlko-finance"],
    ["vlko-business-os", "/work/vlko-business-os"],
    ["ai-automation-systems", "/work/ai-automation-systems"],
  ]);
  assert.deepEqual(getPortfolioNavigation(), { workHref: "/work", financeosHref: undefined });
  assert.equal(sitemap().some(entry => new URL(entry.url).pathname === "/work/financeos"), false);
});

test("editorial publication needs an approved hero but supports a case study without a gallery", () => {
  const project = getPublishedProject("mini-sklady");
  assert.ok(project && "editorial" in project);
  assert.equal(project.developmentStatus, "live");
  assert.equal(project.media.length, 1);
  assert.equal(isPublishedProject({ ...project, media: [] }), false);
  assert.equal(isPublishedProject({ ...project, media: [{ ...project.media[0], approved: false }] }), false);
});

test("Studio uses its approved public homepage image and follows the release gate", () => {
  const project = getPublishedProject("pokracuj-studio");
  assert.ok(project && "editorial" in project);
  assert.deepEqual(project.media.map(media => [media.src, media.approved]), [
    ["/images/work/pokracuj-studio.webp", true],
  ]);
  const previous = process.env.COMING_SOON_ENABLED;
  try {
    for (const setting of ["true", "false"]) {
      process.env.COMING_SOON_ENABLED = setting;
      assert.equal(sitemap().some(entry => new URL(entry.url).pathname === "/work/pokracuj-studio"), setting === "false");
    }
  } finally {
    if (previous === undefined) delete process.env.COMING_SOON_ENABLED;
    else process.env.COMING_SOON_ENABLED = previous;
  }
});

test("own products state what is live and what is still ahead", () => {
  const finance = getPublishedProject("vlko-finance"), os = getPublishedProject("vlko-business-os");
  assert.ok(finance && "editorial" in finance && os && "editorial" in os);
  assert.equal(finance.developmentStatus, "live");
  assert.match(finance.editorial.after!.paragraphs.join(" "), /The direction is .*recurring invoices/);
  // Change these together with the copy once the hosted system is launched.
  assert.equal(os.developmentStatus, "in-development");
  assert.equal(os.liveUrl, undefined);
  assert.match(os.editorial.glance.now, /in active development/);
  assert.match(os.editorial.after!.paragraphs.join(" "), /next modules bring in mailboxes/);
});

test("Platform draft preview remains development-only and separate from published case studies", () => {
  const keys = ["NODE_ENV", "WORK_PLATFORM_PREVIEW"] as const;
  const previous = keys.map(key => [key, process.env[key]] as const);
  try {
    Object.assign(process.env, { NODE_ENV: "production", WORK_PLATFORM_PREVIEW: "1" });
    assert.deepEqual(getWorkDraftsForReview(), []);
    assert.equal(getWorkReviewProject("intelligent-business-platform"), undefined);

    Object.assign(process.env, { NODE_ENV: "development" });
    assert.deepEqual(getWorkDraftsForReview().map(project => project.slug), ["intelligent-business-platform"]);
    assert.equal(getWorkReviewProject("intelligent-business-platform")?.status, "draft");
    assert.equal(getWorkReviewProject("pokracuj-studio")?.status, "published");
    assert.equal(getPublishedProject("intelligent-business-platform"), undefined);
    assert.equal(sitemap().some(entry => new URL(entry.url).pathname === "/work/intelligent-business-platform"), false);
  } finally {
    for (const [key, value] of previous) {
      if (value === undefined) delete process.env[key];
      else Object.assign(process.env, { [key]: value });
    }
  }
});

test("Automation case study is published with the approved portfolio artwork", () => {
  const project = getPublishedProject("ai-automation-systems");
  assert.ok(project && "editorial" in project);
  assert.equal(getWorkReviewProject(project.slug), project);
  assert.equal(getWorkDraftsForReview().some(draft => draft.slug === project.slug), false);
  assert.deepEqual(project.media.map(media => [media.src, media.approved]), [
    ["/images/work/ai-automation-systems.png", true],
  ]);
});

test("publication requires every owner gate even if status is changed", () => {
  assert.equal(isPublishedProject({ ...financeos, status: "published" }), false);
  const ready = approvedProject();
  assert.equal(isPublishedProject(ready), true);
  for (const key of ["classification", "role", "claims", "media"] as const) {
    const project = structuredClone(ready);
    project.approvals[key] = false;
    assert.equal(isPublishedProject(project), false, key);
  }
  assert.equal(isPublishedProject({ ...ready, status: "draft" }), false);
  assert.equal(isPublishedProject({ ...ready, role: null }), false);
  assert.equal(isPublishedProject({ ...ready, role: " " }), false);
});

test("unapproved, incomplete or local-only media cannot activate publication", () => {
  const ready = approvedProject();
  assert.equal(isPublishedProject({ ...ready, media: ready.media.slice(0, 2) }), false);
  for (const patch of [{ approved: false }, { src: "/__qa-media/dashboard.webp" }, { src: "/images/work/../private.webp" }, { width: 0 }, { alt: " " }, { caption: " " }]) {
    const project = structuredClone(ready);
    Object.assign(project.media[0], patch);
    assert.equal(isPublishedProject(project), false, JSON.stringify(patch));
  }
});

test("draft/unknown project URLs reach Next's 404 handler in both launch modes", () => {
  const previous = process.env.COMING_SOON_ENABLED;
  try {
    for (const setting of ["true", "false"]) {
      process.env.COMING_SOON_ENABLED = setting;
      for (const path of ["/work/financeos", "/work/vlko-motion", "/work/intelligent-business-platform", "/work/unknown-project"]) {
        const response = proxy(new NextRequest(`https://danielvlko.com${path}`));
        assert.equal(response.headers.get("x-middleware-next"), "1");
        assert.equal(response.headers.has("x-middleware-rewrite"), false);
      }
    }
    process.env.COMING_SOON_ENABLED = "true";
    for (const path of ["/work", ...getPublishedProjects().map(project => `/work/${project.slug}`)]) {
      assert.equal(proxy(new NextRequest(`https://danielvlko.com${path}`)).headers.get("x-middleware-rewrite"), "https://danielvlko.com/coming-soon");
    }
  } finally {
    if (previous === undefined) delete process.env.COMING_SOON_ENABLED;
    else process.env.COMING_SOON_ENABLED = previous;
  }
});

test("every case study keeps the skeleton: order by angle, short enough to scan, honest about its evidence", () => {
  const parts = [...caseStudyAngles["custom-software"]].sort();
  for (const order of Object.values(caseStudyAngles)) assert.deepEqual([...order].sort(), parts);

  for (const project of projects) {
    if (!("editorial" in project)) continue;
    const story = project.editorial;
    const count = (items: readonly unknown[], min: number, max: number, label: string) =>
      assert.ok(items.length >= min && items.length <= max, `${project.slug}: ${label} has ${items.length}, expected ${min}-${max}`);
    assert.ok(project.hook.join(" ").length <= 60, `${project.slug}: hook is too long`);
    for (const text of Object.values(story.glance)) assert.ok(text.length <= 125, `${project.slug}: glance is too long`);
    count(story.path.steps, 3, 5, "path");
    count(story.decision.items, 2, 3, "decision");
    count(story.change.rows, 3, 5, "change");
    count(story.fit, 2, 3, "fit");
    assert.ok(story.change.basis.trim(), `${project.slug}: say where the comparison comes from`);
    assert.ok(!story.relatedSlugs.includes(project.slug));
    assert.deepEqual(getBeats(story).filter(beat => beat !== "parts" && beat !== "after").length, 5);
  }
});
