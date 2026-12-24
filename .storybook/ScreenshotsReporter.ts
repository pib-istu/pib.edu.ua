import { existsSync, globSync, rmSync } from 'node:fs'
import { basename, join } from 'node:path'
import type {
  Reporter,
  TestModule,
  TestSpecification,
  Vitest,
} from 'vitest/node'

const REFERENCE_FOLDER = '.screenshots/reference'

/** Folders are named after story files: `src/App.stories.tsx` */
const findSavedFiles = () =>
  globSync('**/*.stories.tsx', { cwd: REFERENCE_FOLDER })

/** Looks after the folder with screenshots, because a test sees only its own story */
export class ScreenshotsReporter implements Reporter {
  #isSaving = false

  onInit({ config }: Vitest) {
    this.#isSaving = config.snapshotOptions.updateSnapshot === 'all'
  }

  onTestRunStart(specifications: readonly TestSpecification[]) {
    rmSync('.screenshots/changed', { recursive: true, force: true })

    if (!this.#isSaving) return

    // Old screenshots of deleted stories would be reported as missing stories later
    const files = specifications.map(({ moduleId }) => moduleId)

    for (const file of findSavedFiles()) {
      if (files.some((path) => path.endsWith(`/${file}`)) || !existsSync(file))
        rmSync(join(REFERENCE_FOLDER, file), { recursive: true })
    }
  }

  onTestRunEnd(testModules: readonly TestModule[]) {
    if (this.#isSaving) return

    const missing = findSavedFiles().flatMap((file) => {
      const module = testModules.find(
        ({ relativeModuleId }) => relativeModuleId === file,
      )

      // The command got only some of the files
      if (!module && existsSync(file)) return []

      const names = Array.from(module?.children.allTests() ?? [], ({ name }) =>
        name.replaceAll(' ', '-'),
      )

      return globSync('*-desktop.png', { cwd: join(REFERENCE_FOLDER, file) })
        .map((path) => basename(path, '-desktop.png'))
        .filter((name) => !names.includes(name))
        .map((name) => `${file} > ${name}`)
    })

    if (missing.length === 0) return

    console.error(
      `Stories with saved screenshots are missing:\n${missing.join('\n')}\n`,
    )
    process.exitCode = 1
  }
}
