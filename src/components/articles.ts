export interface Article<
  Section extends 'news' | 'events' = 'news' | 'events',
> {
  /** Address of its own page */
  readonly href: `/home/${Section}/${string}`
  /** `YYYY-MM-DD` */
  readonly date: string
  readonly title: string
}

/** In the order of the archive, `/home/news/` */
export const NEWS: readonly Article<'news'>[] = [
  {
    href: '/home/news/104-news-2020-07-22',
    date: '2020-07-19',
    title: 'Вибори Голови студентської ради міста Полтави',
  },
  {
    href: '/home/news/103-news-2020-07-21',
    date: '2020-07-19',
    title:
      'Проведення свята для дітей з ураженнями нервової системи в реабілітаційному центрі',
  },
  {
    href: '/home/news/101-news-2020-07-19',
    date: '2020-07-19',
    title: 'Захід до Міжнародного жіночого дня',
  },
  {
    href: '/home/news/102-news-2020-07-20',
    date: '2020-07-19',
    title: 'Похід в Музей військових конфліктів',
  },
  {
    href: '/home/news/89-news-2019-12-09',
    date: '2019-12-09',
    title: 'Пробне ЗНО-2020',
  },
  {
    href: '/home/news/88-news-2019-07-01',
    date: '2019-07-01',
    title:
      'Висновок експертної комісії щодо акредитації за освітньо-кваліфікаційним рівнем «молодший спеціаліст» за програмою «Фізичне виховання та реабілітація»',
  },
  {
    href: '/home/news/87-news-2019-01-01',
    date: '2019-01-01',
    title: 'ЗНО-2019',
  },
  {
    href: '/home/news/85-news-2017-07-26',
    date: '2017-07-26',
    title: 'Ліцензування спеціальності «Фізична терапія»',
  },
  {
    href: '/home/news/86-news-2017-12-18',
    date: '2017-12-18',
    title: 'ЗНО-2018',
  },
  {
    href: '/home/news/83-news-2017-06-26',
    date: '2017-06-26',
    title:
      'Висновок експертної комісії щодо акредитації бакалаврів напряму «Програмна інженерія»',
  },
  {
    href: '/home/news/84-news-2017-05-18',
    date: '2017-05-18',
    title:
      'Результати науково-практичної конференції «Актуальні проблеми розвитку сучасної науки»',
  },
  {
    href: '/home/news/82-news-2017-01-07',
    date: '2017-01-07',
    title: 'Запрошуємо студентів відвідати конференцію',
  },
  {
    href: '/home/news/81-news-2016-06-07',
    date: '2016-06-07',
    title:
      'Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016',
  },
  {
    href: '/home/news/80-news-2016-06-24',
    date: '2016-06-24',
    title: 'Акредитація спеціальності «Розробка програмного забезпечення»',
  },
  {
    href: '/home/news/79-news-2016-05-19',
    date: '2016-05-19',
    title: 'Конференція 2016 «Актуальні проблеми розвитку сучасної науки»',
  },
  {
    href: '/home/news/73-news-2013-09-02',
    date: '2013-09-02',
    title: 'День знань 2013',
  },
  {
    href: '/home/news/72-news-2013-08-08',
    date: '2013-08-08',
    title: 'Чемпіонат світу з підводного спорту 2013',
  },
]

/** In the order of the archive, `/home/events/` */
export const EVENTS: readonly Article<'events'>[] = [
  {
    href: '/home/events/70-event-2013-12-11',
    date: '2013-12-11',
    title:
      'Конференція на тему «Сучасні тенденції розвитку українського суспільства в ХХІ столітті: погляд молоді»',
  },
  {
    href: '/home/events/71-event-2013-10-28',
    date: '2013-10-28',
    title: 'Тиждень іноземної мови',
  },
]

/** Data of a news item or an event for its own page */
export const findArticle = (href: Article['href']): Article => {
  const [article, duplicate] = [...NEWS, ...EVENTS].filter(
    (item) => item.href === href,
  )

  if (!article) throw new Error(`Article ${href} is not in articles.ts`)

  if (duplicate) throw new Error(`Article ${href} is in articles.ts twice`)

  return article
}
