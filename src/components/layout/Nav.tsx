import { use } from 'react'
import type { FC, ReactNode } from 'react'

import { PathnameContext } from '../../PathnameContext'
import styles from './Nav.module.scss'

interface NavLinkProps {
  readonly href: string
  readonly target?: string
  readonly className: string | undefined
  readonly children: ReactNode
}

const NavLink: FC<NavLinkProps> = ({ href, children, ...props }) => {
  const isCurrent = use(PathnameContext) === encodeURI(href)

  return (
    <a {...props} href={href} aria-current={isCurrent ? 'page' : undefined}>
      {children}
    </a>
  )
}

interface NavItemProps {
  readonly href: string
  readonly target?: string
  readonly hasGap?: boolean
  readonly children: ReactNode
}

const NavItem: FC<NavItemProps> = (props) => {
  const { href, target, hasGap = false, children } = props
  const isActive = use(PathnameContext).startsWith(href)

  return (
    <li
      className={`${styles.item} ${isActive ? styles.isActive : ''} ${hasGap ? styles.hasGap : ''}`}
    >
      <NavLink href={href} target={target} className={styles.itemLink}>
        <span className={styles.itemTitle}>{children}</span>
      </NavLink>
    </li>
  )
}

interface NavParentProps {
  readonly title: string
  readonly href: string
  /** The item is active on pages with this beginning of the path */
  readonly match: string
  readonly isSubmenuHidden?: boolean
  readonly children: ReactNode
}

interface NavSectionProps extends NavParentProps {
  readonly shouldBeExact?: boolean
}

/** Item of the menu bar */
const NavSection: FC<NavSectionProps> = (props) => {
  const { title, href, match, children } = props
  const { shouldBeExact = false, isSubmenuHidden = false } = props
  const pathname = use(PathnameContext)
  const isActive = shouldBeExact
    ? pathname === match
    : pathname.startsWith(match)

  return (
    <li className={`${styles.section} ${isActive ? styles.isActive : ''}`}>
      <NavLink href={href} className={styles.sectionLink}>
        <span
          className={`${styles.sectionTitle} ${isSubmenuHidden ? '' : styles.hasArrow}`}
        >
          {title}
        </span>
      </NavLink>
      <ul className={styles.submenu} hidden={isSubmenuHidden}>
        {children}
      </ul>
    </li>
  )
}

/** Item of a submenu that has a submenu too */
const NavGroup: FC<NavParentProps> = (props) => {
  const { title, href, match, children } = props
  const { isSubmenuHidden = false } = props
  const isActive = use(PathnameContext).startsWith(match)

  return (
    <li
      className={`${styles.item} ${isActive ? styles.isActive : ''} ${isSubmenuHidden ? '' : styles.hasArrow}`}
    >
      <NavLink href={href} className={styles.itemLink}>
        <span className={styles.itemTitle}>{title}</span>
      </NavLink>
      <ul className={styles.submenu} hidden={isSubmenuHidden}>
        {children}
      </ul>
    </li>
  )
}

export const Nav: FC = () => (
  <nav className={styles.root} aria-label="Головне меню">
    <ul className={styles.list}>
      <NavSection title="Головна" href="/" match="/" shouldBeExact>
        <NavItem href="/home/news">Новини</NavItem>
        <NavItem href="/home/events">Розклад подій</NavItem>
        <NavItem href="/home/reviews">Відгуки</NavItem>
      </NavSection>
      <NavSection title="ПІБ МНТУ" href="/pib" match="/pib">
        <NavItem href="/pib/about">Про ПІБ МНТУ</NavItem>
        <NavItem href="/pib/benefits">Чому ПІБ МНТУ</NavItem>
        <NavItem href="/pib/activity">Наукова діяльність</NavItem>
        <NavItem href="/pib/public-info">Публічна інформація</NavItem>
      </NavSection>
      <NavSection title="Абітурієнту" href="/entrant/courses" match="/entrant">
        <NavGroup
          title="Спеціальності"
          href="/entrant/courses"
          match="/entrant/courses"
        >
          <NavItem href="/entrant/courses/course-psychology">
            Психологія
          </NavItem>
          <NavItem href="/entrant/courses/course-it">
            Інженерія програмного забезпечення
          </NavItem>
          <NavItem href="/entrant/courses/course-health">
            Фізична терапія, ерготерапія
          </NavItem>
          <NavItem href="/entrant/courses/course-finance">
            Фінанси, банківська справа та страхування
          </NavItem>
          <NavItem href="/entrant/courses/course-accountancy">
            Облік і оподаткування
          </NavItem>
          <NavItem href="/entrant/courses/course-management">
            Менеджмент
          </NavItem>
        </NavGroup>
        <NavItem href="/entrant/military">Військова кафедра</NavItem>
        <NavGroup
          title="Вступ до ПІБ МНТУ"
          href="/entrant/entrance"
          match="/entrant/entrance"
          isSubmenuHidden
        >
          <NavItem
            href="https://mon.gov.ua/ua/osvita/visha-osvita/vstupna-kampaniya-2022/umovi-prijomu-dlya-zdobuttya-vishoyi-osviti-2022-roku"
            target="_blank"
          >
            Умови прийому МОН
          </NavItem>
          <NavItem
            href="/media/docs/public-info/Правила прийому ПІБ МНТУ 2022.pdf"
            target="_blank"
          >
            Правила прийому ПІБ МНТУ
          </NavItem>
        </NavGroup>
        <NavItem href="/entrant/faq">Часто запитують</NavItem>
      </NavSection>
      <NavSection
        title="Бізнес-коледж"
        href="/business-college/about"
        match="/business-college"
      >
        <NavGroup
          title="Спеціальності"
          href="/business-college/about"
          match="/business-college/courses"
        >
          <NavItem
            href="/business-college/courses/course-college-physical-education-and-sport"
            hasGap
          >
            Фізична культура і спорт
          </NavItem>
          <NavItem href="/business-college/courses/course-college-law">
            Право
          </NavItem>
          <NavItem href="/business-college/courses/course-college-accountancy">
            Облік і оподаткування
          </NavItem>
          <NavItem href="/business-college/courses/course-college-finance">
            Фінанси, банківська справа та страхування
          </NavItem>
          <NavItem href="/business-college/courses/course-college-management">
            Менеджмент
          </NavItem>
          <NavItem href="/business-college/courses/course-college-it">
            Інженерія програмного забезпечення
          </NavItem>
          <NavItem href="/business-college/courses/course-college-petroleum-engineering-and-technology">
            Нафтогазова інженерія та технології
          </NavItem>
        </NavGroup>
        <NavItem href="/business-college/about">Про коледж</NavItem>
        <NavGroup
          title="Вступ до коледжу"
          href="/business-college/entrance"
          match="/business-college/entrance"
          isSubmenuHidden
        >
          <NavItem href="/media/docs/dod3pbk.pdf?v2" target="_blank">
            Перелік конкурсних предметів ПБК 2020
          </NavItem>
          <NavItem href="/media/docs/dod4.pdf" target="_blank">
            Перелік документiв для вступу ПБК 2020
          </NavItem>
          <NavItem
            href="/media/docs/Правила прийому ПБК ПІБ МНТУ 2022.pdf"
            target="_blank"
          >
            Правила прийому ПБК МНТУ
          </NavItem>
        </NavGroup>
      </NavSection>
      <NavSection title="Студенту" href="#" match="/other">
        <NavItem href="/other/schedule">Розклад занять</NavItem>
        <NavItem href="/other/gallery">Фотоархів</NavItem>
        <NavItem href="/other/pbc-student-self-governance">
          Студентське самоврядування коледжу
        </NavItem>
        <NavItem href="/other/pib-student-self-governance">
          Студентське самоврядування інституту
        </NavItem>
        <NavItem href="/other/ombudsman">Офіс студентського омбудсмена</NavItem>
      </NavSection>
      <NavSection
        title="Контакти"
        href="/contact"
        match="/contact"
        isSubmenuHidden
      >
        <NavItem href="/contact/#contacts-top">Написати email ПІБ МНТУ</NavItem>
      </NavSection>
    </ul>
  </nav>
)
