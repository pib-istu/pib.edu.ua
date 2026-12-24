/** Item of the menu bar */
export interface MenuSection {
  readonly title: string
  readonly href: string
  /** Beginning of the paths of its pages, when they aren't under `href` */
  readonly path?: string
  readonly items?: readonly MenuItem[]
}

/** Item of a submenu */
export interface MenuItem extends MenuSection {
  readonly target?: '_blank'
  /** Only `NavSide` shows its `items` */
  readonly hasItemsOnlyInSide?: boolean
  /** Space above the item in `Nav` */
  readonly hasGap?: boolean
}

/**
 * Sections of the site and their pages. `Nav` shows all of them, `NavSide` only the open section
 *
 * @note Commented-out items are hidden from visitors for now. They stay here to be shown again
 */
export const MENU: readonly MenuSection[] = [
  {
    title: 'Головна',
    href: '/',
    path: '/home',
    items: [
      { title: 'Новини', href: '/home/news' },
      { title: 'Розклад подій', href: '/home/events' },
      { title: 'Відгуки', href: '/home/reviews' },
    ],
  },
  {
    title: 'ПІБ МНТУ',
    href: '/pib',
    items: [
      { title: 'Про ПІБ МНТУ', href: '/pib/about' },
      { title: 'Чому ПІБ МНТУ', href: '/pib/benefits' },
      { title: 'Наукова діяльність', href: '/pib/activity' },
      { title: 'Публічна інформація', href: '/pib/public-info' },
    ],
  },
  {
    title: 'Абітурієнту',
    href: '/entrant/courses',
    path: '/entrant',
    items: [
      {
        title: 'Спеціальності',
        href: '/entrant/courses',
        items: [
          // { title: 'Право', href: '/entrant/courses/course-law' },
          { title: 'Психологія', href: '/entrant/courses/course-psychology' },
          // {
          //   title: 'Нафтогазова інженерія та технології',
          //   href: '/entrant/courses/course-petroleum-engineering-and-technology',
          // },
          {
            title: 'Інженерія програмного забезпечення',
            href: '/entrant/courses/course-it',
          },
          // {
          //   title: 'Телекомунікації та радіотехніка',
          //   href: '/entrant/courses/course-radio-electronic',
          // },
          // {
          //   title: 'Публічне управління та адміністрування',
          //   href: '/entrant/courses/course-public-management-and-administration',
          // },
          {
            title: 'Фізична терапія, ерготерапія',
            href: '/entrant/courses/course-health',
          },
          {
            title: 'Фінанси, банківська справа та страхування',
            href: '/entrant/courses/course-finance',
          },
          {
            title: 'Облік і оподаткування',
            href: '/entrant/courses/course-accountancy',
          },
          { title: 'Менеджмент', href: '/entrant/courses/course-management' },
          // { title: 'Екологія', href: '/entrant/courses/course-ecology' },
        ],
      },
      { title: 'Військова кафедра', href: '/entrant/military' },
      {
        title: 'Вступ до ПІБ МНТУ',
        href: '/entrant/entrance',
        hasItemsOnlyInSide: true,
        items: [
          {
            title: 'Умови прийому МОН',
            href: 'https://mon.gov.ua/ua/osvita/visha-osvita/vstupna-kampaniya-2022/umovi-prijomu-dlya-zdobuttya-vishoyi-osviti-2022-roku',
            target: '_blank',
          },
          {
            title: 'Правила прийому ПІБ МНТУ',
            href: '/media/docs/public-info/Правила прийому ПІБ МНТУ 2022.pdf',
            target: '_blank',
          },
          {
            title:
              'Список рекомендованих до зарахування на 2 курс (денна форма)',
            href: '/media/docs/entrant/Список рекомендованих до зарахування на 2 курс денна форма.pdf',
            target: '_blank',
          },
          {
            title:
              'Список рекомендованих до зарахування на 3 курс (денна форма)',
            href: '/media/docs/entrant/Список рекомендованих до зарахування на 3 курс денна форма.pdf',
            target: '_blank',
          },
          {
            title:
              'Список рекомендованих до зарахування на основі ПЗСО (денна форма)',
            href: '/media/docs/entrant/Список рекомендованих до зарахування на основі ПЗСО денна форма.pdf',
            target: '_blank',
          },
          {
            title:
              'Список рекомендованих до зарахування на основі ПЗСО (заочна форма)',
            href: '/media/docs/entrant/Список рекомендованих до зарахування на основі ПЗСО заочна форма.pdf',
            target: '_blank',
          },
        ],
      },
      { title: 'Часто запитують', href: '/entrant/faq' },
      // The next one has no page yet
      // { title: 'Рейтинговий список вступників', href: '/entrant/list' },
      // { title: 'Подати заявку на вступ', href: '/entrant/apply' },
    ],
  },
  {
    title: 'Бізнес-коледж',
    href: '/business-college/about',
    path: '/business-college',
    items: [
      {
        title: 'Спеціальності',
        href: '/business-college/about',
        path: '/business-college/courses',
        items: [
          {
            title: 'Фізична культура і спорт',
            href: '/business-college/courses/course-college-physical-education-and-sport',
            hasGap: true,
          },
          {
            title: 'Право',
            href: '/business-college/courses/course-college-law',
          },
          {
            title: 'Облік і оподаткування',
            href: '/business-college/courses/course-college-accountancy',
          },
          {
            title: 'Фінанси, банківська справа та страхування',
            href: '/business-college/courses/course-college-finance',
          },
          {
            title: 'Менеджмент',
            href: '/business-college/courses/course-college-management',
          },
          {
            title: 'Інженерія програмного забезпечення',
            href: '/business-college/courses/course-college-it',
          },
          {
            title: 'Нафтогазова інженерія та технології',
            href: '/business-college/courses/course-college-petroleum-engineering-and-technology',
          },
        ],
      },
      { title: 'Про коледж', href: '/business-college/about' },
      {
        title: 'Вступ до коледжу',
        href: '/business-college/entrance',
        hasItemsOnlyInSide: true,
        items: [
          {
            title: 'Перелік конкурсних предметів ПБК 2020',
            href: '/media/docs/dod3pbk.pdf?v2',
            target: '_blank',
          },
          {
            title: 'Перелік документiв для вступу ПБК 2020',
            href: '/media/docs/dod4.pdf',
            target: '_blank',
          },
          {
            title: 'Правила прийому ПБК МНТУ',
            href: '/media/docs/Правила прийому ПБК ПІБ МНТУ 2022.pdf',
            target: '_blank',
          },
          {
            title: 'Список рекомендованих до зарахування',
            href: '/media/docs/business-college/Список рекомендованих до зарахування 2022.pdf',
            target: '_blank',
          },
        ],
      },
    ],
  },
  {
    title: 'Студенту',
    href: '#',
    path: '/other',
    items: [
      { title: 'Розклад занять', href: '/other/schedule' },
      // { title: 'Юридична клініка', href: '/other/juridical-help' },
      { title: 'Фотоархів', href: '/other/gallery' },
      {
        title: 'Студентське самоврядування коледжу',
        href: '/other/pbc-student-self-governance',
      },
      {
        title: 'Студентське самоврядування інституту',
        href: '/other/pib-student-self-governance',
      },
      { title: 'Офіс студентського омбудсмена', href: '/other/ombudsman' },
    ],
  },
  { title: 'Контакти', href: '/contact' },
  // This one has no page yet. Only `NavSide` had it
  // { title: 'Мапа сайту', href: '/sitemap' },
]

/** Whether the page is the one of the item, or is under it */
export const isItemOpen = (
  { href, path = href }: MenuSection,
  pathname: string,
): boolean => pathname === path || pathname.startsWith(`${path}/`)
