import { appendFileSync, mkdirSync } from 'node:fs';
import { basename, join } from 'node:path';

const errorReportsDir = join(process.cwd(), 'error_reports', 'reports');
const chromeProfileDir = join(errorReportsDir, `chrome-profile-${Date.now()}`);
const markdownReportPath = join(process.cwd(), 'error_reports', 'AUTOMATED_FAILURES.md');
const ansiPattern = /\u001B\[[0-9;]*m/g;

/**
 * Removes ANSI escape codes so markdown reports remain readable outside terminals.
 */
const stripAnsi = (value: string): string => value.replace(ansiPattern, '');

export const config: WebdriverIO.Config = {
    runner: 'local',
    specs: [
        [
            './tests/login/**/*.feature',
            './tests/e2e/**/*.feature',
            './tests/api/**/*.feature'
        ]
    ],
    exclude: [],
    maxInstances: 1,
    maxInstancesPerCapability: 1,
    capabilities: [{
        browserName: 'chrome',
        'wdio:maxInstances': 1,
        'goog:chromeOptions': {
            args: [
                '--disable-dev-shm-usage',
                '--no-sandbox',
                `--user-data-dir=${chromeProfileDir}`
            ]
        }
    }],
    logLevel: 'info',
    bail: 0,
    baseUrl: 'https://www.saucedemo.com/',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    framework: 'cucumber',
    outputDir: './error_reports/reports',
    reporters: ['spec'],
    onPrepare: () => {
        mkdirSync(errorReportsDir, { recursive: true });
        mkdirSync(chromeProfileDir, { recursive: true });
    },
    /**
     * Appends a structured markdown entry whenever a Cucumber step fails.
     */
    afterStep: async (...[step, scenario, result]: Parameters<NonNullable<WebdriverIO.Config['afterStep']>>) => {
        if (result.passed) {
            return;
        }

        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const screenshotName = `failed-step-${timestamp}.png`;
        const scenarioUri = scenario?.uri ?? '';
        const normalizedUri = scenarioUri.replace(/\\/g, '/');
        const isApiScenario = normalizedUri.includes('/tests/api/');
        // Use the feature file name as a stable label in failure reports.
        const featureLabel = scenarioUri
            ? basename(scenarioUri).replace(/\.feature$/i, '')
            : 'Unknown Feature';
        let screenshotReference = 'Not captured for API scenario.';

        // API scenarios do not need browser screenshots, UI scenarios do.
        if (!isApiScenario) {
            try {
                await browser.saveScreenshot(join(errorReportsDir, screenshotName));
                screenshotReference = `[${screenshotName}](./reports/${screenshotName})`;
            } catch (captureError) {
                const captureMessage = captureError instanceof Error
                    ? captureError.message
                    : String(captureError);
                screenshotReference = `Capture failed: ${stripAnsi(captureMessage)}`;
            }
        }

        // WDIO provides colored terminal stacks; strip ANSI for markdown readability.
        const errorMessage = stripAnsi(result.error ?? 'No error message provided');

        const reportEntry = `
## Test Failure Report
- **Date:** ${new Date().toISOString()}
- **Feature:** ${featureLabel}
- **Scenario:** ${scenario?.name || 'Unknown Scenario'}
- **Failed Step:** ${step?.text || 'Unknown Step'}
- **Error Message:**
\`\`\`text
${errorMessage}
\`\`\`
- **Screenshot:** ${screenshotReference}

---
`;
        appendFileSync(markdownReportPath, reportEntry, 'utf8');
    },
    cucumberOpts: {
        require: [
            './tests/**/*.steps.ts'
        ],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        snippets: true,
        source: true,
        strict: true,
        tagExpression: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false
    },
}