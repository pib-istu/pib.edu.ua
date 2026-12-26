import type { FC } from 'react'

import { CourseWithCode } from './CourseWithCode'
import styles from './relatedCourses.module.scss'

interface Course {
  readonly code?: string
  readonly name: string
}

export interface RelatedCoursesProps {
  readonly sourceHeading: string
  readonly targetHeading: string
  readonly year: number
  readonly duration:
    | { readonly fullTime: string; readonly partTime: string }
    | { readonly years: string; readonly months: string }
  readonly groups: readonly {
    readonly targets: readonly [Course, ...Course[]]
    readonly sources: readonly [Course, ...Course[]]
  }[]
  readonly hasTrailingSpace?: boolean
}

const renderCourse = ({ code, name }: Course) =>
  code ? (
    <CourseWithCode key={code} code={code}>
      {name}
    </CourseWithCode>
  ) : (
    name
  )

const spacer = (
  <tr className={styles.spacer} aria-hidden="true">
    <td colSpan={5} />
  </tr>
)

export const RelatedCourses: FC<RelatedCoursesProps> = ({
  sourceHeading,
  targetHeading,
  year,
  duration,
  groups,
  hasTrailingSpace,
}) => (
  <table className={styles.root}>
    <thead className={styles.legend}>
      <tr className={styles.header}>
        <th scope="col" className={styles.headerCell} colSpan={2}>
          {sourceHeading}
        </th>
        <th scope="col" className={styles.headerCell}>
          {targetHeading}
        </th>
        <th scope="col" className={styles.headerCell}>
          Курс
        </th>
        <th scope="col" className={styles.headerCell}>
          Термін навчання
          {'fullTime' in duration && (
            <>
              <br />
              <span className={styles.studyForms}>
                (денна&nbsp;форма)
                <br />
                (заочна&nbsp;форма)
              </span>
            </>
          )}
        </th>
      </tr>
    </thead>
    {groups.map(({ targets, sources }) => (
      <tbody key={targets[0].name} className={styles.group}>
        {spacer}
        {sources.map((source, index) => (
          <tr className={styles.row} key={`${source.code}-${source.name}`}>
            <td className={styles.course}>{renderCourse(source)}</td>
            {index === 0 && (
              <>
                <td
                  rowSpan={sources.length}
                  className={styles.arrow}
                  aria-hidden="true"
                >
                  &nbsp;&nbsp;&nbsp;&nbsp;
                </td>
                <th
                  scope="rowgroup"
                  rowSpan={sources.length}
                  className={styles.target}
                >
                  {targets.map(renderCourse)}
                </th>
                <td rowSpan={sources.length} className={styles.year}>
                  <span className={styles.label}>Курс </span>
                  {year}
                </td>
                <td rowSpan={sources.length} className={styles.duration}>
                  <span className={styles.label}>Термін навчання </span>
                  {'fullTime' in duration ? (
                    <>
                      <span className={styles.mode}>
                        <span className={styles.label}>денна форма </span>
                        {duration.fullTime}
                      </span>
                      <br />
                      <span className={styles.mode}>
                        <span className={styles.label}>заочна форма </span>
                        {duration.partTime}
                      </span>
                    </>
                  ) : (
                    <>
                      {duration.years} <br className="desktop-only" />
                      {duration.months}
                    </>
                  )}
                </td>
              </>
            )}
          </tr>
        ))}
      </tbody>
    ))}
    {hasTrailingSpace && <tfoot>{spacer}</tfoot>}
  </table>
)
