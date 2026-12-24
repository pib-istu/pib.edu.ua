import Schedule from './Schedule'
import styles from './HeaderPseudo.module.scss'

export default () => {
  return (
    <div className={styles.root}>
      <div className={styles.wrapper}>
        <a
          className={`${styles.schedule} divslide`}
          href="#"
          data-rel="#header_pseudo_schedule_box"
          title="Розклад занять"
        >
          Розклад занять
        </a>
        {/* <div id="header_pseudo_search_box" className="toggleDiv tooltip-box" style={{display: 'none'}}>
            <div className="arrow" />
            <div className="box" />
          </div> */}
        <div
          id="header_pseudo_schedule_box"
          className={`${styles.popup} toggleDiv`}
          style={{ display: 'none' }}
        >
          <div className={styles.arrow} />
          <div className={styles.box}>
            <div>
              <br />
              <p className={styles.hint}>
                Тут Ви можете завжди знайти останній розклад занять для Вашого
                курсу
              </p>
              <br />
            </div>
            <Schedule className={styles.files} />
          </div>
        </div>
        {/* <div id="header_mail_box" className="toggleDiv tooltip-box" style={{display: 'none'}}>
            <div className="arrow" />
            <div className="box">
              Form goes here
            </div>
          </div> */}
      </div>
    </div>
  )
}
