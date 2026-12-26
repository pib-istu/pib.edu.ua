import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import { PersonCards } from 'components/PersonCards'

export const title =
  'ПІБ МНТУ - Полтавський інститут бізнесу - Студентське самоврядування коледжу'

const PERSONS = [
  {
    title: 'Голова парламенту',
    name: 'Поліна Лавриненко',
    position: 'ФК-21',
  },
  {
    title: 'Заступники голови парламенту',
    name: 'Тетяна Токарь',
    position: 'ІПЗК-21',
  },
  {
    title: 'Голова волонтерського сектору',
    name: 'Віталій Вишнівецький',
    position: 'ФК-21',
  },
  {
    title: 'Голова інформаційного сектору',
    name: 'Владислав Арнаут',
    position: 'ІПЗК-21',
  },
  {
    title: 'Голова сектору «Дозвілля»',
    name: 'Голота Вячеслав',
    position: 'ФК-21',
  },
  {
    title: 'Голова спортивного сектору',
    name: 'Гусинський Олександр',
    position: 'ФК-21',
  },
  {
    title: 'Секретар',
    name: 'Аміна Баккаєва',
    position: 'ФК-2',
  },
]

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <PageHeading>Студентське самоврядування коледжу</PageHeading>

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
