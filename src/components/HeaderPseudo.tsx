import clsx from 'clsx'

import styles from './HeaderPseudo.module.scss'
import Schedule from './Schedule'

export default () => {
  return (
    <div id="header_pseudo">
      <div className="wrapper">
        <a
          className={clsx('schedule divslide', styles.schedule)}
          style={{ float: 'right', marginRight: '100px' }}
          href="#"
          data-rel="#header_pseudo_schedule_box"
          title="Розклад занять"
        >
          <span className={styles.tab}>Розклад занять</span>
        </a>
        {/* <div id="header_pseudo_search_box" className="toggleDiv tooltip-box" style={{display: 'none'}}>
            <div className="arrow" />
            <div className="box" />
          </div> */}
        <div
          id="header_pseudo_schedule_box"
          className="toggleDiv tooltip-box"
          style={{ display: 'none' }}
        >
          <div className="arrow" />
          <div className="box">
            <div className="custom">
              <br />
              <p style={{ fontStyle: 'italic', textAlign: 'center' }}>
                Тут Ви можете завжди знайти останній розклад занять для Вашого
                курсу
              </p>
              <br />
            </div>
            <Schedule />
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
