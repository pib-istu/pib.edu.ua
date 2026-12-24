import { use } from 'react'
import type { FC, ReactNode } from 'react'

import { PathnameContext } from '../../PathnameContext'
import styles from './Nav.module.scss'

interface NavLinkProps {
  readonly to: string
  readonly target?: string
  readonly className: string | undefined
  readonly children: ReactNode
}

const NavLink: FC<NavLinkProps> = ({ to, children, ...props }) => {
  const isCurrent = use(PathnameContext) === encodeURI(to)

  return (
    <a {...props} href={to} aria-current={isCurrent ? 'page' : undefined}>
      {children}
    </a>
  )
}

interface NavItemProps {
  readonly to: string
  readonly target?: string
  readonly hasGap?: boolean
  readonly children: ReactNode
}

const NavItem: FC<NavItemProps> = (props) => {
  const { to, target, hasGap = false, children } = props
  const isActive = use(PathnameContext).startsWith(to)

  return (
    <li
      className={`${styles.item} ${isActive ? styles.isActive : ''} ${hasGap ? styles.hasGap : ''}`}
    >
      <NavLink to={to} target={target} className={styles.itemLink}>
        <span className={styles.itemTitle}>{children}</span>
      </NavLink>
    </li>
  )
}

interface NavParentProps {
  readonly title: string
  readonly to: string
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
  const { title, to, match, children } = props
  const { shouldBeExact = false, isSubmenuHidden = false } = props
  const pathname = use(PathnameContext)
  const isActive = shouldBeExact
    ? pathname === match
    : pathname.startsWith(match)

  return (
    <li className={`${styles.section} ${isActive ? styles.isActive : ''}`}>
      <NavLink to={to} className={styles.sectionLink}>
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
  const { title, to, match, children } = props
  const { isSubmenuHidden = false } = props
  const isActive = use(PathnameContext).startsWith(match)

  return (
    <li
      className={`${styles.item} ${isActive ? styles.isActive : ''} ${isSubmenuHidden ? '' : styles.hasArrow}`}
    >
      <NavLink to={to} className={styles.itemLink}>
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
      <NavSection title="Головна" to="/" match="/" shouldBeExact>
        <NavItem to="/home/news">Новини</NavItem>
        <NavItem to="/home/events">Розклад подій</NavItem>
        <NavItem to="/home/reviews">Відгуки</NavItem>
      </NavSection>
      <NavSection title="ПІБ МНТУ" to="/pib" match="/pib">
        <NavItem to="/pib/about">Про ПІБ МНТУ</NavItem>
        <NavItem to="/pib/benefits">Чому ПІБ МНТУ</NavItem>
        <NavItem to="/pib/activity">Наукова діяльність</NavItem>
        <NavItem to="/pib/public-info">Публічна інформація</NavItem>
      </NavSection>
      <NavSection title="Абітурієнту" to="/entrant/courses" match="/entrant">
        <NavGroup
          title="Спеціальності"
          to="/entrant/courses"
          match="/entrant/courses"
        >
          <NavItem to="/entrant/courses/course-psychology">Психологія</NavItem>
          <NavItem to="/entrant/courses/course-it">
            Інженерія програмного забезпечення
          </NavItem>
          <NavItem to="/entrant/courses/course-health">
            Фізична терапія, ерготерапія
          </NavItem>
          <NavItem to="/entrant/courses/course-finance">
            Фінанси, банківська справа та страхування
          </NavItem>
          <NavItem to="/entrant/courses/course-accountancy">
            Облік і оподаткування
          </NavItem>
          <NavItem to="/entrant/courses/course-management">Менеджмент</NavItem>
        </NavGroup>
        <NavItem to="/entrant/military">Військова кафедра</NavItem>
        <NavGroup
          title="Вступ до ПІБ МНТУ"
          to="/entrant/entrance"
          match="/entrant/entrance"
          isSubmenuHidden
        >
          <NavItem
            to="https://mon.gov.ua/ua/osvita/visha-osvita/vstupna-kampaniya-2022/umovi-prijomu-dlya-zdobuttya-vishoyi-osviti-2022-roku"
            target="_blank"
          >
            Умови прийому МОН
          </NavItem>
          <NavItem
            to="/media/docs/public-info/Правила прийому ПІБ МНТУ 2022.pdf"
            target="_blank"
          >
            Правила прийому ПІБ МНТУ
          </NavItem>
        </NavGroup>
        <NavItem to="/entrant/faq">Часто запитують</NavItem>
      </NavSection>
      <NavSection
        title="Бізнес-коледж"
        to="/business-college/about"
        match="/business-college"
      >
        <NavGroup
          title="Спеціальності"
          to="/business-college/about"
          match="/business-college/courses"
        >
          <NavItem
            to="/business-college/courses/course-college-physical-education-and-sport"
            hasGap
          >
            Фізична культура і спорт
          </NavItem>
          <NavItem to="/business-college/courses/course-college-law">
            Право
          </NavItem>
          <NavItem to="/business-college/courses/course-college-accountancy">
            Облік і оподаткування
          </NavItem>
          <NavItem to="/business-college/courses/course-college-finance">
            Фінанси, банківська справа та страхування
          </NavItem>
          <NavItem to="/business-college/courses/course-college-management">
            Менеджмент
          </NavItem>
          <NavItem to="/business-college/courses/course-college-it">
            Інженерія програмного забезпечення
          </NavItem>
          <NavItem to="/business-college/courses/course-college-petroleum-engineering-and-technology">
            Нафтогазова інженерія та технології
          </NavItem>
        </NavGroup>
        <NavItem to="/business-college/about">Про коледж</NavItem>
        <NavGroup
          title="Вступ до коледжу"
          to="/business-college/entrance"
          match="/business-college/entrance"
          isSubmenuHidden
        >
          <NavItem to="/media/docs/dod3pbk.pdf?v2" target="_blank">
            Перелік конкурсних предметів ПБК 2020
          </NavItem>
          <NavItem to="/media/docs/dod4.pdf" target="_blank">
            Перелік документiв для вступу ПБК 2020
          </NavItem>
          <NavItem
            to="/media/docs/Правила прийому ПБК ПІБ МНТУ 2022.pdf"
            target="_blank"
          >
            Правила прийому ПБК МНТУ
          </NavItem>
        </NavGroup>
      </NavSection>
      <NavSection title="Студенту" to="#" match="/other">
        <NavItem to="/other/schedule">Розклад занять</NavItem>
        <NavItem to="/other/gallery">Фотоархів</NavItem>
        <NavItem to="/other/pbc-student-self-governance">
          Студентське самоврядування коледжу
        </NavItem>
        <NavItem to="/other/pib-student-self-governance">
          Студентське самоврядування інституту
        </NavItem>
        <NavItem to="/other/ombudsman">Офіс студентського омбудсмена</NavItem>
      </NavSection>
      <NavSection
        title="Контакти"
        to="/contact"
        match="/contact"
        isSubmenuHidden
      >
        <NavItem to="/contact/#contacts-top">Написати email ПІБ МНТУ</NavItem>
      </NavSection>
    </ul>
  </nav>
)
