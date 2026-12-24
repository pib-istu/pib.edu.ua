import { PageHeader } from 'components/PageHeader'
import { WithSidebar } from 'components/WithSidebar'
// $prev_title: "ПІБ МНТУ - Полтавський інститут Бізнесу - Часто запитують"

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <PageHeader>Часто запитують </PageHeader>
      <div id="intro" className="faq">
        <div className="illustration float-left" />
        <p>
          На даній сторінці Ви знайдете відповіді на часто запитуванні питання.
        </p>
        <p>
          Якщо Ви не знайдете відповіді на питання, яке Вас цікавить - просто{' '}
          <a href="/contact" className="gold">
            зв'яжіться з нами
          </a>{' '}
          зручним для Вас способом
        </p>
      </div>
      <div className="etrant-faq clear-both">
        <span className="number gold float-left">1</span>
        <h2 className="orange float-left">
          Де знаходиться відбіркова комісія ПІБ МНТУ і які години її роботи?
        </h2>
        <div className="float-left">
          <p>
            Відбіркова (приймальна) комісія ПІБ МНТУ знаходиться за адресою: м.
            Полтава, вул. Сінна, 7, кабінет 406. Години праці: з 8.30 до 17.30
          </p>
          <p>
            Детальнішу інформацію можна отримати на сторінці{' '}
            <a href="/contact" className="gold">
              контактів
            </a>
          </p>
        </div>
      </div>
      <div className="etrant-faq clear-both">
        <span className="number gold float-left">2</span>
        <h2 className="orange float-left">
          Які документи необхідно представити в відбіркову комісію при подачі
          заяви?
        </h2>
        <div className="float-left">
          <ul className="documents">
            <li>
              – Заяву на ім'я ректора із зазначенням обраної спеціальності та
              форми навчання
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;
              <span className="italic">
                (заповнюється безпосередньо в приймальній комісії)
              </span>
            </li>
            <li>– 6 фотокарток 3х4</li>
            <li>– Паспорт (дві копії 1, 2, 11 стор.)</li>
            <li>– Ідентифікаційний номер (дві копії)</li>
            <li>– Копію військового квитка (приписного свідоцтва)</li>
            <li>– Документ про освіту з додатком (оригінал та копія)</li>
            <li>– Сертифікат Українського центру оцінювання якості освіти</li>
          </ul>
          <br />
          <p>
            Більше інформації можна отримати на сторінці, присвяченій{' '}
            <a href="/entrant/entrance" className="gold">
              вступу до ПІБ МНТУ
            </a>
          </p>
        </div>
      </div>
      <div className="etrant-faq clear-both">
        <span className="number gold float-left">3</span>
        <h2 className="orange float-left">
          Я маю середню професійну медичну освіту. Чи обов'язково мені здавати
          ЗНО?
        </h2>
        <div className="float-left">
          <p>Ні. Ви здаєте фахову співбесіду.</p>
        </div>
      </div>
      <div className="etrant-faq clear-both">
        <span className="number gold float-left">4</span>
        <h2 className="orange float-left">
          Чи надається студентам ПІБ МНТУ денної форми навчання відстрочення від
          армії?
        </h2>
        <div className="float-left">
          <p>Так, надається.</p>
        </div>
      </div>
      <div className="etrant-faq clear-both">
        <span className="number gold float-left">5</span>
        <h2 className="orange float-left">
          Яка сума сплати за навчання за договором в ПІБ МНТУ?
        </h2>
        <div className="float-left">
          <p>
            Суми сплати за навчання буде остаточно відома до моменту початку
            прийому документів.
          </p>
        </div>
      </div>
      <div className="etrant-faq clear-both">
        <span className="number gold float-left">6</span>
        <h2 className="orange float-left">
          Які предмети у сертифікаті необхідні для вступу на відповідні
          спеціальності за контрактом?
        </h2>
        <div className="float-left">
          <p>
            Для вступу як на денну форму навчання, так і на заочну необхідні три
            предмети у сертифікаті.
          </p>
          <p>
            Повній перелік напрямів з предметами сертифікатів Ви можете одержати
            на сторінці, присвяченій{' '}
            <a href="/entrant/entrance" className="gold">
              вступу до ПІБ МНТУ
            </a>
            .
          </p>
        </div>
      </div>
      <div className="etrant-faq clear-both">
        <span className="number gold float-left">7</span>
        <h2 className="orange float-left">
          Ми маємо сертифікати ЗНО з одних предметів, а для вступу на
          спеціальність, що цікавить нас, потрібні інші. Чи можна доздати ці
          предмети в університеті?
        </h2>
        <div className="float-left">
          <p>
            На жаль, ні. Єдиний вихід в даному випадку – спробувати свої сили на
            іншій спеціальності або чекати наступного року для здачі ЗНО.
          </p>
        </div>
      </div>
      <div className="etrant-faq clear-both">
        <span className="number gold float-left">8</span>
        <h2 className="orange float-left">
          Я закінчила школу у 2006 році. Обов’язково треба надавати результати
          зовнішнього незалежного оцінювання чи я маю складати екзамени в
          університеті?
        </h2>
        <div className="float-left">
          <p>
            Право брати участь у конкурсі за результатами зовнішнього
            незалежного оцінювання або за результатами вступних екзаменів з
            конкурсних предметів (у формі письмового тестування) в університеті,
            за їх вибором мають особи, які отримали повну загальну освіту у 2007
            році і раніше.
          </p>
          <p>
            Більше інформації можна отримати на сторінці, присвяченій{' '}
            <a href="/entrant/entrance" className="gold">
              вступу до ПІБ МНТУ
            </a>
          </p>
        </div>
      </div>
      <div className="etrant-faq clear-both">
        <span className="number gold float-left">9</span>
        <h2 className="orange float-left">
          Чи існує в університеті військова кафедра?
        </h2>
        <div className="float-left">
          <p>Так</p>
          <p>
            Підготовка офіцерів запасу студентів IIІ, IV курсів денної форми
            навчання здійснюється на базі факультету військової підготовки
            Військового інституту телекомунікацій та інформатизації
            Національного технічного університету України «Київський
            політехнічний інститут».
          </p>
          <p>
            Детальніше з умовами вступу можна ознайомитись на сторінці{' '}
            <a href="/entrant/military" className="gold">
              військової кафедри
            </a>
          </p>
        </div>
      </div>
      <div className="etrant-faq clear-both">
        <span className="number gold float-left">10</span>
        <h2 className="orange float-left">
          Я закінчую у 2014 році Полтавський політехнічний коледж за напрямом
          підготовки «Розробка програмного забезпечення» і буду мати диплом
          молодшого спеціаліста. Чи можливо вступити на 3-й курс заочної форми
          навчання до ПІБ МНТУ?
        </h2>
        <div className="float-left">
          <p>
            Особи, які мають диплом молодшого спеціаліста, мають можливість
            вступати на 2-й курс заочного факультету за кошти фізичних,
            юридичних осіб на напрям підготовки «Програмна інженерія».
          </p>
          <p>
            Більше інформації можна отримати на сторінці, присвяченій{' '}
            <a href="/entrant/entrance" className="gold">
              вступу до ПІБ МНТУ
            </a>
          </p>
        </div>
      </div>
      <div className="etrant-faq last" />
    </WithSidebar>
  )
}
