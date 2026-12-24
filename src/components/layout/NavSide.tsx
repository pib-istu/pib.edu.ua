import { use } from 'react'
import type {
  AnchorHTMLAttributes,
  FC,
  HTMLAttributes,
  PropsWithChildren,
} from 'react'

import { PathnameContext } from '../../PathnameContext'
import styles from './NavSide.module.scss'

type NavLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  readonly href: string
}

const NavLink: FC<NavLinkProps> = ({
  children,
  href,
  className = styles.link,
  ...props
}) => {
  const pathname = use(PathnameContext)
  const isExternal = href.includes('//') || props.target === '_blank'

  if (isExternal)
    return (
      <a {...props} className={className} href={href}>
        {children}
      </a>
    )

  return (
    <a
      aria-current={pathname === encodeURI(href) ? 'page' : undefined}
      {...props}
      className={className}
      href={href}
    >
      {children}
    </a>
  )
}

interface Matcher {
  readonly match: string
  readonly shouldBeExact?: boolean
}

/** Shows its content only on pages of its section */
const SectionMenu: FC<PropsWithChildren<Matcher>> = ({
  children,
  match,
  shouldBeExact = false,
}) => {
  const pathname = use(PathnameContext)
  const hasMatch = shouldBeExact
    ? pathname === match
    : pathname.startsWith(match)

  return hasMatch ? <>{children}</> : null
}

const NavItem: FC<PropsWithChildren<Matcher>> = ({
  children,
  match,
  shouldBeExact = false,
}) => {
  const pathname = use(PathnameContext)
  const hasMatch = shouldBeExact
    ? pathname === match
    : pathname.startsWith(match)

  return <li className={hasMatch ? styles.isActive : undefined}>{children}</li>
}

type NavItemLinkProps = HTMLAttributes<HTMLAnchorElement> & {
  readonly href: string
  readonly target?: string
}

const NavItemLink: FC<NavItemLinkProps> = ({ children, ...props }) => {
  const { href, ...linkProps } = props

  return (
    <NavItem match={href}>
      <NavLink {...linkProps} href={href}>
        {children}
      </NavLink>
    </NavItem>
  )
}

export const NavSide: FC = () => {
  return (
    <div className={styles.root}>
      <ul className={styles.menu}>
        <SectionMenu match="/home">
          <NavItem match="/" shouldBeExact={true}>
            <NavLink className={styles.sectionLink} href="/">
              Головна
            </NavLink>
            <ul>
              <li>
                <span className={styles.separator}> </span>
              </li>
              <NavItemLink href="/home/news">Новини</NavItemLink>
              <NavItemLink href="/home/events">Розклад подій</NavItemLink>
              <NavItemLink href="/home/reviews">Відгуки</NavItemLink>
            </ul>
          </NavItem>
        </SectionMenu>

        <SectionMenu match="/pib">
          <NavItem match="/pib">
            <NavLink className={styles.sectionLink} href="/pib">
              ПІБ МНТУ
            </NavLink>
            <ul>
              <li>
                <span className={styles.separator}> </span>
              </li>
              <NavItemLink href="/pib/about">Про ПІБ МНТУ</NavItemLink>
              <NavItemLink href="/pib/benefits">Чому ПІБ МНТУ</NavItemLink>
              <NavItemLink href="/pib/activity">Наукова діяльність</NavItemLink>
              <NavItemLink href="/pib/public-info">
                Публічна інформація
              </NavItemLink>
              <li>
                <span className={styles.separator}> </span>
              </li>
            </ul>
          </NavItem>
        </SectionMenu>

        <SectionMenu match="/entrant">
          <NavItem match="/entrant">
            <NavLink className={styles.sectionLink} href="/entrant/courses">
              Абітурієнту
            </NavLink>
            <ul>
              <li>
                <span className={styles.separator}> </span>
              </li>
              <NavItem match="/entrant/courses">
                <NavLink href="/entrant/courses">Спеціальності</NavLink>
                <SectionMenu match="/entrant/courses">
                  <ul className={styles.submenu}>
                    <NavItemLink href="/entrant/courses/course-psychology">
                      Психологія
                    </NavItemLink>
                    <NavItemLink href="/entrant/courses/course-it">
                      Інженерія програмного забезпечення
                    </NavItemLink>
                    <NavItemLink href="/entrant/courses/course-health">
                      Фізична терапія, ерготерапія
                    </NavItemLink>
                    <NavItemLink href="/entrant/courses/course-finance">
                      Фінанси, банківська справа та страхування
                    </NavItemLink>
                    <NavItemLink href="/entrant/courses/course-accountancy">
                      Облік і оподаткування
                    </NavItemLink>
                    <NavItemLink href="/entrant/courses/course-management">
                      Менеджмент
                    </NavItemLink>
                  </ul>
                </SectionMenu>
              </NavItem>
              <NavItemLink href="/entrant/military">
                Військова кафедра
              </NavItemLink>
              <NavItem match="/entrant/entrance">
                <NavLink href="/entrant/entrance">Вступ до ПІБ МНТУ</NavLink>
                <SectionMenu match="/entrant/entrance">
                  <ul className={styles.submenu}>
                    <NavItemLink
                      href="https://mon.gov.ua/ua/osvita/visha-osvita/vstupna-kampaniya-2022/umovi-prijomu-dlya-zdobuttya-vishoyi-osviti-2022-roku"
                      target="_blank"
                    >
                      Умови прийому МОН
                    </NavItemLink>
                    <NavItemLink
                      href="/media/docs/public-info/Правила прийому ПІБ МНТУ 2022.pdf"
                      target="_blank"
                    >
                      Правила прийому ПІБ МНТУ
                    </NavItemLink>
                    <NavItemLink
                      href="/media/docs/entrant/Список рекомендованих до зарахування на 2 курс денна форма.pdf"
                      target="_blank"
                    >
                      Список рекомендованих до зарахування на 2 курс (денна
                      форма)
                    </NavItemLink>
                    <NavItemLink
                      href="/media/docs/entrant/Список рекомендованих до зарахування на 3 курс денна форма.pdf"
                      target="_blank"
                    >
                      Список рекомендованих до зарахування на 3 курс (денна
                      форма)
                    </NavItemLink>
                    <NavItemLink
                      href="/media/docs/entrant/Список рекомендованих до зарахування на основі ПЗСО денна форма.pdf"
                      target="_blank"
                    >
                      Список рекомендованих до зарахування на основі ПЗСО (денна
                      форма)
                    </NavItemLink>
                    <NavItemLink
                      href="/media/docs/entrant/Список рекомендованих до зарахування на основі ПЗСО заочна форма.pdf"
                      target="_blank"
                    >
                      Список рекомендованих до зарахування на основі ПЗСО
                      (заочна форма)
                    </NavItemLink>
                  </ul>
                </SectionMenu>
              </NavItem>
              <NavItemLink href="/entrant/faq">Часто запитують</NavItemLink>
            </ul>
          </NavItem>
        </SectionMenu>

        <SectionMenu match="/business-college">
          <NavItem match="/business-college">
            <NavLink
              className={styles.sectionLink}
              href="/business-college/about"
            >
              Бізнес-коледж
            </NavLink>
            <ul>
              <li>
                <span className={styles.separator}> </span>
              </li>
              <NavItem match="/business-college/courses">
                <NavLink href="/business-college/about">Спеціальності</NavLink>
                <SectionMenu match="/business-college/courses">
                  <ul className={styles.submenu}>
                    <NavItemLink href="/business-college/courses/course-college-physical-education-and-sport">
                      Фізична культура і спорт
                    </NavItemLink>
                    <NavItemLink href="/business-college/courses/course-college-law">
                      Право
                    </NavItemLink>
                    <NavItemLink href="/business-college/courses/course-college-accountancy">
                      Облік і оподаткування
                    </NavItemLink>
                    <NavItemLink href="/business-college/courses/course-college-finance">
                      Фінанси, банківська справа та страхування
                    </NavItemLink>
                    <NavItemLink href="/business-college/courses/course-college-management">
                      Менеджмент
                    </NavItemLink>
                    <NavItemLink href="/business-college/courses/course-college-it">
                      Інженерія програмного забезпечення
                    </NavItemLink>
                    <NavItemLink href="/business-college/courses/course-college-petroleum-engineering-and-technology">
                      Нафтогазова інженерія та технології
                    </NavItemLink>
                  </ul>
                </SectionMenu>
              </NavItem>
              <NavItemLink href="/business-college/about">
                Про коледж
              </NavItemLink>
              <NavItem match="/business-college/entrance">
                <NavLink href="/business-college/entrance">
                  Вступ до коледжу
                </NavLink>
                <SectionMenu match="/business-college/entrance">
                  <ul className={styles.submenu}>
                    <NavItemLink
                      href="/media/docs/dod3pbk.pdf?v2"
                      target="_blank"
                    >
                      Перелік конкурсних предметів ПБК 2020
                    </NavItemLink>
                    <NavItemLink href="/media/docs/dod4.pdf" target="_blank">
                      Перелік документiв для вступу ПБК 2020
                    </NavItemLink>
                    <NavItemLink
                      href="/media/docs/Правила прийому ПБК ПІБ МНТУ 2022.pdf"
                      target="_blank"
                    >
                      Правила прийому ПБК МНТУ
                    </NavItemLink>
                    <NavItemLink
                      href="/media/docs/business-college/Список рекомендованих до зарахування 2022.pdf"
                      target="_blank"
                    >
                      Список рекомендованих до зарахування
                    </NavItemLink>
                  </ul>
                </SectionMenu>
              </NavItem>
            </ul>
          </NavItem>
        </SectionMenu>

        <SectionMenu match="/other">
          <NavItem match="/other">
            <a className={styles.sectionLink} href="#">
              Студенту
            </a>
            <ul>
              <li>
                <span className={styles.separator}> </span>
              </li>
              <NavItemLink href="/other/schedule">Розклад занять</NavItemLink>
              <NavItemLink href="/other/gallery">Фотоархів</NavItemLink>
              <NavItemLink href="/other/pbc-student-self-governance">
                Студентське самоврядування коледжу
              </NavItemLink>
              <NavItemLink href="/other/pib-student-self-governance">
                Студентське самоврядування інституту
              </NavItemLink>
              <NavItemLink href="/other/ombudsman">
                Офіс студентського омбудсмена
              </NavItemLink>
            </ul>
          </NavItem>
        </SectionMenu>

        <SectionMenu match="/contact">
          <NavItem match="/contact">
            <NavLink className={styles.sectionLink} href="/contact">
              Контакти
            </NavLink>
            <ul>
              <NavItemLink href="/contact/#contacts-top">
                Написати email ПІБ МНТУ
              </NavItemLink>
            </ul>
          </NavItem>
        </SectionMenu>
      </ul>
    </div>
  )
}
