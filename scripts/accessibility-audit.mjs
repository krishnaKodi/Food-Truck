import { chromium } from "playwright"
import AxeBuilder from "@axe-core/playwright"
import { writeFile } from "node:fs/promises"

const baseUrl = (process.env.AUDIT_BASE_URL || "https://krishnakodi.github.io/Food-Truck/").replace(/\/?$/, "/")
const paths = ["", "menu", "contact"]
const browser = await chromium.launch({ headless: true })
const report = { baseUrl, generatedAt: new Date().toISOString(), pages: [] }
let hasViolations = false

try {
  for (const path of paths) {
    const context = await browser.newContext()
    const page = await context.newPage()
    const url = new URL(path, baseUrl).toString()
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 })
    const language = await page.locator("html").getAttribute("lang")
    let results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze()

    let formErrorState = null
    let namedCartButtons = null
    if (path === "menu") {
      namedCartButtons = await page.getByRole("button", { name: /^Add .+ to cart$/ }).count()
    }
    if (path === "contact") {
      await page.getByRole("button", { name: "Review catering request" }).click()
      await page.waitForSelector('[aria-invalid="true"]')
      formErrorState = {
        summaryVisible: await page.locator(`[role="alert"][aria-labelledby="error-title"]`).isVisible(),
        invalidFieldCount: await page.locator("[aria-invalid=\"true\"]").count(),
        errorLinks: await page.locator("[role=\"alert\"] a").count(),
      }
      results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    }

    const pageResult = {
      url,
      formErrorState,
      namedCartButtons,
      language,
      languagePresent: Boolean(language),
      violations: results.violations.map(({ id, impact, help, helpUrl, nodes }) => ({
        id,
        impact,
        help,
        helpUrl,
        affectedNodeCount: nodes.length,
        nodes: nodes.map((node) => ({
          target: node.target,
          summary: node.failureSummary,
        })),
      })),
      passes: results.passes.length,
      incomplete: results.incomplete.length,
    }
    report.pages.push(pageResult)
    await writeFile("axe-report.json", JSON.stringify(report, null, 2))
    for (const violation of pageResult.violations) {
      console.log(JSON.stringify({ page: url, violation }))
    }
    if (!pageResult.languagePresent || pageResult.violations.length > 0) hasViolations = true
    if (path === "menu" && namedCartButtons !== 29) hasViolations = true
    if (path === "contact" && (!formErrorState?.summaryVisible || formErrorState.invalidFieldCount < 6 || formErrorState.errorLinks < 6)) hasViolations = true
    console.log(
      JSON.stringify({
        page: url,
        language,
        axePasses: pageResult.passes,
        violations: pageResult.violations.length,
        affectedNodes: pageResult.violations.reduce((sum, v) => sum + v.affectedNodeCount, 0),
      }),
    )
    await context.close()
  }
} finally {
  await browser.close()
}

await writeFile("axe-report.json", JSON.stringify(report, null, 2))
if (hasViolations) process.exitCode = 1
