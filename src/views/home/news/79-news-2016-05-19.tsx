import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { PageContent } from 'components/layout/PageContent'
import { PHOTOS } from '../../other/gallery/category/31-news-2016-05-19'

const ARTICLE = findArticle('/home/news/79-news-2016-05-19')

export const title = `ПІБ МНТУ - Полтавський інститут Бізнесу - ${ARTICLE.title}`

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <div>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>
          19 травня 2016 року у Полтавському інституті бізнесу відбулася
          науково-практична конференція «Актуальні проблеми розвитку сучасної
          науки», присвячена пам’яті фундатора Міжнародного науково-технічного
          університету академіка Юрія Миколайовича Бугая.
        </p>
        <p>
          Участь у науковому заході взяли представники чотирьох полтавських
          вишів, гості з інших українських міст та республіки Білорусь.
        </p>
        <p>
          У ході пленарного засідання викладачі і студенти обговорили ряд
          актуальних питань: функціонування зони вільної торгівлі Україна – ЄС;
          науково-теоретичні основи глобальної стратегії сталого розвитку;
          тенденції та перспективи онлайн освіти; питання академічних свобод
          студентів вищих навчальних закладів; формування громадянськості в
          руслі освітніх реформ; правове регулювання оподаткування
          підприємницької діяльності; перспективи економічного розвитку України
          тощо.
        </p>
        <NewsPhotos title={ARTICLE.title} photos={PHOTOS} />
        <div style={{ clear: 'both' }}> </div>
      </div>
    </PageContent>
  )
}
