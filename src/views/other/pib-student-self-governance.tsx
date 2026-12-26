import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import { PersonCards } from 'components/PersonCards'

export const title =
  'ПІБ МНТУ - Полтавський інститут бізнесу - Студентське самоврядування інституту'

const PERSONS = [
  {
    title: 'Голова парламенту',
    name: 'Шило Каріна',
    position: 'М-31',
  },
  {
    title: 'Заступники голови парламенту',
    name: 'Івко Владислав',
    position: 'НГІ-31',
  },
  {
    title: 'Голова волонтерського сектору',
    name: 'Михайло Усупашвілі',
    position: 'ІПЗ-21',
  },
  {
    title: 'Голова інформаційного сектору',
    name: 'Сакевич Дмитро',
    position: 'ФР-21',
  },
  {
    title: 'Голова сектору «Дозвілля»',
    name: 'Першина Світлана',
    position: 'ЮП-11',
  },
  {
    title: 'Голова спортивного сектору',
    name: 'Фадеєєв Дмитро',
    position: 'Ф-11',
  },
  {
    title: 'Секретар',
    name: 'Алексеєнко Олександр',
    position: 'М-31',
  },
]

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <PageHeading>Студентське самоврядування інституту</PageHeading>

      <h2>Поточний склад</h2>

      <PersonCards persons={PERSONS} />

      <br className="desktop-only" />
      <br className="desktop-only" />

      <p>
        <a
          href="/media/docs/other/student-self-governance/Положення про Студентський парламент ПІБ МНТУ.pdf"
          className="gold external link-row"
          target="_blank"
        >
          Положення про Студентський парламент ПІБ МНТУ
        </a>
      </p>

      <br className="desktop-only" />
      <br className="desktop-only" />
    </PageContent>
  )
}
