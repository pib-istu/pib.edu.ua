import type { FC } from 'react'

import strukPhoto from '../../assets/opinions/V-Struk.jpg?url'
import shenkoPhoto from '../../assets/opinions/R-S-Shenko.jpg?url'
import lavkaPhoto from '../../assets/opinions/I-Lavka.jpg?url'
import gromikPhoto from '../../assets/opinions/Y-Gromik.jpg?url'
import nechupienkoPhoto from '../../assets/opinions/E-Nechupienko.jpg?url'
import { Opinion } from '../Opinion'
import { Slide, Slider } from '../Slider'
import styles from './HomeOpinions.module.scss'

export const HomeOpinions: FC = () => {
  return (
    <div id="front_opinions_wrapper" className={styles.root}>
      <div className={styles.slider} data-opinions>
        <Slider>
          <Slide>
            <Opinion
              photoSrc={strukPhoto}
              photoTitle="Вячеслав Стрюк, начальник відділення ПАТ «КБ «ГЛОБУС»"
              photoAlt="Вячеслав Стрюк, начальник відділення ПАТ «КБ «ГЛОБУС»"
              isCompact
              author={
                <>
                  -&nbsp;Вячеслав Стрюк,
                  <br />
                  &nbsp; начальник відділення ПАТ «КБ «ГЛОБУС»
                </>
              }
            >
              <p
                style={{
                  fontSize: '14px',
                  lineHeight: '14px',
                  paddingBottom: '5px',
                }}
              >
                Мабуть кожен випускник ПІБ МНТУ може бути гордий тим, що
                навчався тут і отримав знання, які допомогли у творчому
                становленні в житті.
              </p>
              <p
                style={{
                  fontSize: '14px',
                  lineHeight: '14px',
                  paddingBottom: '5px',
                }}
              >
                Для мене освіта, здобута в ПІБ МНТУ, забезпечила блискучий старт
                для подальшої кар’єри. Високий рівень теоретичних знань і
                практичні навички полегшили роботу та забезпечили швидкий
                професійний ріст. Я дуже вдячний викладачам ПІБ МНТУ за
                професіоналізм, наполегливість, терпіння, вміння зацікавити
                студентів, дати їм знання і навчити працювати!
              </p>
            </Opinion>
          </Slide>
          <Slide>
            <Opinion
              photoSrc={shenkoPhoto}
              photoTitle="Іщенко Роман Сергійович, керівник департаменту непрямих продажів Корпорації «SI GROUP»"
              photoAlt="Іщенко Роман Сергійович, керівник департаменту непрямих продажів Корпорації «SI GROUP»"
              isCompact
              author={
                <>
                  -&nbsp;Іщенко Роман Сергійович,
                  <br />
                  &nbsp; керівник департаменту непрямих продажів Корпорації «SI
                  GROUP»
                </>
              }
            >
              <p style={{ padding: '0px' }}>
                Усім, хто є випускником ПІБ МНТУ, хто пов'язаний з ним, бажаю
                успіху в досягненні поставленої мети в житті, яка, безумовно,
                завжди є позитивною!
              </p>
            </Opinion>
          </Slide>
          <Slide>
            <Opinion
              photoSrc={lavkaPhoto}
              photoTitle='Лавка Ірина, ПАТ "Альфа-банк", спеціаліст відділу забезпечення продаж '
              photoAlt='Лавка Ірина, ПАТ "Альфа-банк", спеціаліст відділу забезпечення продаж'
              isCompact
              author={
                <>
                  -&nbsp;Лавка Ірина,
                  <br />
                  &nbsp; ПАТ "Альфа-банк",
                  <br />
                  &nbsp; спеціаліст відділу забезпечення продаж
                </>
              }
            >
              <p
                style={{
                  fontSize: '14px',
                  lineHeight: '16px',
                  paddingBottom: '5px',
                }}
              >
                Я закінчила ПІБ МНТУ у 2012 році.{' '}
              </p>
              <p
                style={{
                  fontSize: '14px',
                  lineHeight: '16px',
                  paddingBottom: '5px',
                }}
              >
                У роботі, безумовно, стали в нагоді знання суті і особливостей
                банківських операцій, а також нормативно-правової бази,
                регулюючої банківську діяльність, знання бухгалтерського обліку
                банківських операцій, а ще діловий англійський, статистика і
                академічні знання решти у сфері економіки, фінансів, маркетинг.
                Дуже вдячна професорсько-викладацькому складу ПІБ МНТУ
              </p>
            </Opinion>
          </Slide>
          <Slide>
            <Opinion
              photoSrc={gromikPhoto}
              photoTitle="Громик Юрій Юрійович, головний спеціаліст та інспектор якості, економіст УАР Криничанської райдержадміністрації"
              photoAlt="Громик Юрій Юрійович, головний спеціаліст та інспектор якості, економіст УАР Криничанської райдержадміністрації"
              isCompact
              author={
                <>
                  -&nbsp;Громик Юрій Юрійович,
                  <br />
                  &nbsp; головний спеціаліст та інспектор якості,
                  <br />
                  &nbsp; економіст УАР Криничанської райдержадміністрації
                </>
              }
            >
              <p
                style={{
                  fontSize: '13px',
                  lineHeight: '12px',
                  paddingBottom: '2px',
                }}
              >
                До років навчання в інституті завжди буду ставитись як до
                особливо продуктивного періоду мого життя, адже із самого
                початку поєднував роботу з навчальним процесом, який проходив
                під чудовим професійним керівництвом викладачів нашого рідного
                ВУЗу.
              </p>
              <p
                style={{
                  fontSize: '13px',
                  lineHeight: '12px',
                  paddingBottom: '2px',
                }}
              >
                Особливо хочу подякувати кафедрі економічних дисциплін за
                безцінні знання, отримані під час вивчення фахових дисциплін.
                Хочу зазначити, що персональний підхід до кожного студента в ПІБ
                МНТУ це не порожнє словосполучення, а принцип роботи
                викладачів.{' '}
              </p>
              <p
                style={{
                  fontSize: '13px',
                  lineHeight: '12px',
                  paddingBottom: '3px',
                }}
              >
                Від щирого серця бажаю Полтавському інституту бізнесу подальшого
                розвитку і процвітання, а студентам стати добрими фахівцями
                обраної вами справи. Будьте вдячними викладачам, котрі передають
                вам свій досвід та мудрість.{' '}
              </p>
            </Opinion>
          </Slide>
          <Slide>
            <Opinion
              photoSrc={nechupienkoPhoto}
              photoTitle="Нечупієнко Єлізавета Володимирівна, інспектор Управління Державної казначейської служби України"
              photoAlt="Нечупієнко Єлізавета Володимирівна, інспектор Управління Державної казначейської служби України"
              isCompact
              author={
                <>
                  -&nbsp;Нечупієнко Єлізавета Володимирівна,
                  <br />
                  &nbsp; інспектор Управління Державної казначейської служби
                  України
                </>
              }
            >
              <p
                style={{
                  fontSize: '14px',
                  lineHeight: '14px',
                  paddingBottom: '5px',
                }}
              >
                З моменту вступу до Полтавського інституту бізнесу на
                спеціальність «Фінанси і кредит» я жодного разу не засумнівалась
                у правильності зробленого мною вибору. Причина полягає не тільки
                в моїй цікавості до вивчення економічних і фінансових процесів,
                що пов’язане з моєю роботою, а й у зрозумілій формі подачі цих
                знань викладачами кафедри економічних дисциплін. Особливе
                значення має невимушена атмосфера спілкування викладачів і
                студентів, відсутність формалізму, наявність можливостей для
                позааудиторної роботи.
              </p>
            </Opinion>
          </Slide>
          {/* They need the script, so it shows them */}
          <div className={styles.controls} hidden data-opinions-controls>
            <button
              type="button"
              className={styles.control}
              data-opinions-previous
              aria-label="Попередній відгук"
            />
            <button
              type="button"
              className={`${styles.control} ${styles.next}`}
              data-opinions-next
              aria-label="Наступний відгук"
            />
          </div>
        </Slider>
      </div>
      <div className={styles.aside}>
        <p className={styles.action}>
          <a className={styles.link} href="/home/reviews">
            Всі відгуки
          </a>
        </p>
        <p className={styles.action}>
          <a className={styles.link} href="/home/reviews/#comment">
            Залишити відгук
          </a>
        </p>
      </div>
    </div>
  )
}
