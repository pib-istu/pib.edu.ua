import { ArticleHeader } from 'components/ArticleHeader'
import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Новини'

export default () => {
  return (
    <PageContent shouldShowSidebar={true}>
      <div>
        <PageHeading>Новини ПІБ МНТУ </PageHeading>

        <ArticleHeader
          date="19.07.2020"
          title="Вибори Голови студентської ради міста Полтави"
          href="/home/news/104-news-2020-07-22"
        />
        <ArticleHeader
          date="19.07.2020"
          title="Проведення свята для дітей в реабілітаційному центрі з ураженнями нервової системи"
          href="/home/news/103-news-2020-07-21"
        />
        <ArticleHeader
          date="19.07.2020"
          title="Захід до Міжнародного жіночого дня"
          href="/home/news/101-news-2020-07-19"
        />
        <ArticleHeader
          date="19.07.2020"
          title="Похід в Музей військових конфліктів"
          href="/home/news/102-news-2020-07-20"
        />
        <ArticleHeader
          date="09.12.2019"
          title="Пробне ЗНО-2020"
          href="/home/news/89-news-2019-12-09"
        />
        <ArticleHeader
          date="01.07.2019"
          title="Висновок експертної комісії щодо акредитації за освітньо-кваліфікаційним рівнем «молодший спеціаліст» за програмою «Фізичне виховання та реабілітація»"
          href="/home/news/88-news-2019-07-01"
        />
        <ArticleHeader
          date="01.01.2019"
          title="ЗНО-2019"
          href="/home/news/87-news-2019-01-01"
        />
        <ArticleHeader
          date="26.07.2017"
          title="Ліцензування спеціальності «Фізична терапія»"
          href="/home/news/85-news-2017-07-26"
        />
        <ArticleHeader
          date="18.12.2017"
          title="ЗНО-2018"
          href="/home/news/86-news-2017-12-18"
        />
        <ArticleHeader
          date="26.06.2017"
          title="Висновок експертної комісії щодо акредитації бакалаврів напряму «Програмна інженерія»"
          href="/home/news/83-news-2017-06-26"
        />
        <ArticleHeader
          date="18.05.2017"
          title="Результати науково-практичної конференції «Актуальні проблеми розвитку сучасної науки»"
          href="/home/news/84-news-2017-05-18"
        />
        <ArticleHeader
          date="07.01.2017"
          title="Запрошуємо студентів відвідати конференцію"
          href="/home/news/82-news-2017-01-07"
        />
        <ArticleHeader
          date="07.06.2016"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href="/home/news/81-news-2016-06-07"
        />
        <ArticleHeader
          date="24.06.2016"
          title="Акредитація спеціальності «Розробка програмного забезпечення»"
          href="/home/news/80-news-2016-06-24"
        />
        <ArticleHeader
          date="19.05.2016"
          title="Конференція 2016 «Актуальні проблеми розвитку сучасної науки»"
          href="/home/news/79-news-2016-05-19"
        />
        <ArticleHeader
          date="02.09.2013"
          title="День знань 2013"
          href="/home/news/73-news-2013-09-02"
        />
        <ArticleHeader
          date="08.08.2013"
          title="Чемпіонат світу з підводного спорту 2013"
          href="/home/news/72-news-2013-08-08"
        />
      </div>
    </PageContent>
  )
}
