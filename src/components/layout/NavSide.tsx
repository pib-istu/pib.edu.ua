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

type NavItemProps = HTMLAttributes<HTMLLIElement> & Matcher

const NavItem: FC<NavItemProps> = ({ children, ...props }) => {
  const { match, shouldBeExact = false, ...rest } = props
  const pathname = use(PathnameContext)
  const hasMatch = shouldBeExact
    ? pathname === match
    : pathname.startsWith(match)

  return (
    <li {...rest} className={hasMatch ? styles.isActive : undefined}>
      {children}
    </li>
  )
}

type NavItemLinkProps = HTMLAttributes<HTMLAnchorElement> & {
  readonly id: string
  readonly href: string
  readonly target?: string
}

const NavItemLink: FC<NavItemLinkProps> = ({ children, ...props }) => {
  const { id, href, ...linkProps } = props

  return (
    <NavItem match={href} id={id}>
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
          <NavItem match="/" shouldBeExact={true} id="item-101">
            <NavLink className={styles.sectionLink} href="/">
              Головна
            </NavLink>
            <ul>
              <li id="item-179">
                <span className={styles.separator}> </span>
              </li>
              <NavItemLink id="item-137" href="/home/news">
                Новини
              </NavItemLink>
              <NavItemLink id="item-138" href="/home/events">
                Розклад подій
              </NavItemLink>
              <NavItemLink id="item-139" href="/home/reviews">
                Відгуки
              </NavItemLink>
            </ul>
          </NavItem>
        </SectionMenu>

        <SectionMenu match="/pib">
          <NavItem match="/pib" id="item-102">
            <NavLink className={styles.sectionLink} href="/pib">
              ПІБ МНТУ
            </NavLink>
            <ul>
              <li id="item-180">
                <span className={styles.separator}> </span>
              </li>
              <NavItemLink id="item-148" href="/pib/about">
                Про ПІБ МНТУ
              </NavItemLink>
              <NavItemLink id="item-149" href="/pib/benefits">
                Чому ПІБ МНТУ
              </NavItemLink>
              <NavItemLink id="item-151" href="/pib/activity">
                Наукова діяльність
              </NavItemLink>
              <NavItemLink id="item-151" href="/pib/public-info">
                Публічна інформація
              </NavItemLink>
              <li id="item-193">
                <span className={styles.separator}> </span>
              </li>
            </ul>
          </NavItem>
        </SectionMenu>

        <SectionMenu match="/entrant">
          <NavItem match="/entrant" id="item-103">
            <NavLink className={styles.sectionLink} href="/entrant/courses">
              Абітурієнту
            </NavLink>
            <ul>
              <li id="item-181">
                <span className={styles.separator}> </span>
              </li>
              <NavItem match="/entrant/courses" id="item-140">
                <NavLink href="/entrant/courses">Спеціальності</NavLink>
                <SectionMenu match="/entrant/courses">
                  <ul className={styles.submenu}>
                    {/* <NavItemLink id="item-185" href="/entrant/courses/course-law">Право</NavItemLink> */}
                    <NavItemLink
                      id="item-224"
                      href="/entrant/courses/course-psychology"
                    >
                      Психологія
                    </NavItemLink>
                    {/* <NavItemLink id="item-226" href="/entrant/courses/course-petroleum-engineering-and-technology">Нафтогазова інженерія та технології</NavItemLink> */}
                    <NavItemLink
                      id="item-191"
                      href="/entrant/courses/course-it"
                    >
                      Інженерія програмного забезпечення
                    </NavItemLink>
                    {/* <NavItemLink id="item-223" href="/entrant/courses/course-radio-electronic">Телекомунікації та радіотехніка</NavItemLink> */}
                    {/* <NavItemLink id="item-225" href="/entrant/courses/course-public-management-and-administration">Публічне управління та адміністрування</NavItemLink> */}
                    <NavItemLink
                      id="item-187"
                      href="/entrant/courses/course-health"
                    >
                      Фізична терапія, ерготерапія
                    </NavItemLink>
                    <NavItemLink
                      id="item-188"
                      href="/entrant/courses/course-finance"
                    >
                      Фінанси, банківська справа та страхування
                    </NavItemLink>
                    <NavItemLink
                      id="item-192"
                      href="/entrant/courses/course-accountancy"
                    >
                      Облік і оподаткування
                    </NavItemLink>
                    <NavItemLink
                      id="item-201"
                      href="/entrant/courses/course-management"
                    >
                      Менеджмент
                    </NavItemLink>
                    {/* <NavItemLink id="item-190" href="/entrant/courses/course-ecology">Екологія</NavItemLink> */}
                  </ul>
                </SectionMenu>
              </NavItem>
              <NavItemLink id="item-147" href="/entrant/military">
                Військова кафедра
              </NavItemLink>
              <NavItem match="/entrant/entrance" id="item-152">
                <NavLink href="/entrant/entrance">Вступ до ПІБ МНТУ</NavLink>
                <SectionMenu match="/entrant/entrance">
                  <ul className={styles.submenu}>
                    <NavItemLink
                      id="item-155"
                      href="https://mon.gov.ua/ua/osvita/visha-osvita/vstupna-kampaniya-2022/umovi-prijomu-dlya-zdobuttya-vishoyi-osviti-2022-roku"
                      target="_blank"
                    >
                      Умови прийому МОН
                    </NavItemLink>
                    <NavItemLink
                      id="item-183"
                      href="/media/docs/public-info/Правила прийому ПІБ МНТУ 2022.pdf"
                      target="_blank"
                    >
                      Правила прийому ПІБ МНТУ
                    </NavItemLink>
                    <NavItemLink
                      id="item-235"
                      href="/media/docs/entrant/Список рекомендованих до зарахування на 2 курс денна форма.pdf"
                      target="_blank"
                    >
                      Список рекомендованих до зарахування на 2 курс (денна
                      форма)
                    </NavItemLink>
                    <NavItemLink
                      id="item-235"
                      href="/media/docs/entrant/Список рекомендованих до зарахування на 3 курс денна форма.pdf"
                      target="_blank"
                    >
                      Список рекомендованих до зарахування на 3 курс (денна
                      форма)
                    </NavItemLink>
                    <NavItemLink
                      id="item-235"
                      href="/media/docs/entrant/Список рекомендованих до зарахування на основі ПЗСО денна форма.pdf"
                      target="_blank"
                    >
                      Список рекомендованих до зарахування на основі ПЗСО (денна
                      форма)
                    </NavItemLink>
                    <NavItemLink
                      id="item-235"
                      href="/media/docs/entrant/Список рекомендованих до зарахування на основі ПЗСО заочна форма.pdf"
                      target="_blank"
                    >
                      Список рекомендованих до зарахування на основі ПЗСО
                      (заочна форма)
                    </NavItemLink>
                  </ul>
                </SectionMenu>
              </NavItem>
              <NavItemLink id="item-156" href="/entrant/faq">
                Часто запитують
              </NavItemLink>
              {/* <NavItemLink id="item-175" href="/entrant/list">Рейтинговий список вступників</NavItemLink> */}
              {/* <NavItemLink id="item-176" href="/entrant/apply">Подати заявку на вступ</NavItemLink> */}
            </ul>
          </NavItem>
        </SectionMenu>

        <SectionMenu match="/business-college">
          <NavItem match="/business-college" id="item-146">
            <NavLink
              className={styles.sectionLink}
              href="/business-college/about"
            >
              Бізнес-коледж
            </NavLink>
            <ul>
              <li id="item-162">
                <span className={styles.separator}> </span>
              </li>
              <NavItem match="/business-college/courses" id="item-218">
                <NavLink href="/business-college/about">Спеціальності</NavLink>
                <SectionMenu match="/business-college/courses">
                  <ul className={styles.submenu}>
                    <NavItemLink
                      id="item-202"
                      href="/business-college/courses/course-college-physical-education-and-sport"
                    >
                      Фізична культура і спорт
                    </NavItemLink>
                    <NavItemLink
                      id="item-227"
                      href="/business-college/courses/course-college-law"
                    >
                      Право
                    </NavItemLink>
                    <NavItemLink
                      id="item-228"
                      href="/business-college/courses/course-college-accountancy"
                    >
                      Облік і оподаткування
                    </NavItemLink>
                    <NavItemLink
                      id="item-229"
                      href="/business-college/courses/course-college-finance"
                    >
                      Фінанси, банківська справа та страхування
                    </NavItemLink>
                    <NavItemLink
                      id="item-230"
                      href="/business-college/courses/course-college-management"
                    >
                      Менеджмент
                    </NavItemLink>
                    <NavItemLink
                      id="item-231"
                      href="/business-college/courses/course-college-it"
                    >
                      Інженерія програмного забезпечення
                    </NavItemLink>
                    <NavItemLink
                      id="item-232"
                      href="/business-college/courses/course-college-petroleum-engineering-and-technology"
                    >
                      Нафтогазова інженерія та технології
                    </NavItemLink>
                  </ul>
                </SectionMenu>
              </NavItem>
              <NavItemLink id="item-220" href="/business-college/about">
                Про коледж
              </NavItemLink>
              <NavItem match="/business-college/entrance" id="item-219">
                <NavLink href="/business-college/entrance">
                  Вступ до коледжу
                </NavLink>
                <SectionMenu match="/business-college/entrance">
                  <ul className={styles.submenu}>
                    <NavItemLink
                      id="item-234"
                      href="/media/docs/dod3pbk.pdf?v2"
                      target="_blank"
                    >
                      Перелік конкурсних предметів ПБК 2020
                    </NavItemLink>
                    <NavItemLink
                      id="item-238"
                      href="/media/docs/dod4.pdf"
                      target="_blank"
                    >
                      Перелік документiв для вступу ПБК 2020
                    </NavItemLink>
                    <NavItemLink
                      id="item-235"
                      href="/media/docs/Правила прийому ПБК ПІБ МНТУ 2022.pdf"
                      target="_blank"
                    >
                      Правила прийому ПБК МНТУ
                    </NavItemLink>
                    <NavItemLink
                      id="item-235"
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
          <NavItem match="/other" id="item-104">
            <a className={styles.sectionLink} href="#">
              Студенту
            </a>
            <ul>
              <li id="item-182">
                <span className={styles.separator}> </span>
              </li>
              <NavItemLink id="item-174" href="/other/schedule">
                Розклад занять
              </NavItemLink>
              {/* <NavItemLink id="item-158" href="/other/juridical-help">Юридична клініка</NavItemLink> */}
              <NavItemLink id="item-157" href="/other/gallery">
                Фотоархів
              </NavItemLink>
              <NavItemLink
                id="item-160"
                href="/other/pbc-student-self-governance"
              >
                Студентське самоврядування коледжу
              </NavItemLink>
              <NavItemLink
                id="item-160"
                href="/other/pib-student-self-governance"
              >
                Студентське самоврядування інституту
              </NavItemLink>
              <NavItemLink id="item-160" href="/other/ombudsman">
                Офіс студентського омбудсмена
              </NavItemLink>
            </ul>
          </NavItem>
        </SectionMenu>

        <SectionMenu match="/contact">
          <NavItem match="/contact" id="item-106">
            <NavLink className={styles.sectionLink} href="/contact">
              Контакти
            </NavLink>
            <ul>
              <NavItemLink id="item-207" href="/contact/#contacts-top">
                Написати email ПІБ МНТУ
              </NavItemLink>
            </ul>
          </NavItem>
        </SectionMenu>

        {/* <SectionMenu match='/sitemap'>
        <NavItem match='/sitemap' id="item-106">
          <NavItemLink id="item-107" href="/sitemap">Мапа сайту</NavItemLink>
        </NavItem>
        </SectionMenu> */}
      </ul>
    </div>
  )
}
