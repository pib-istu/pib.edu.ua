import clsx from 'clsx'
import type { FC } from 'react'

import { ActionLink } from 'components/ActionLink'
import entrance from './Entrance.module.scss'

export const EntranceSectionFooter: FC = () => {
  return (
    <>
      <li className="entrance-info">
        <div className="list-steps">
          <div className={clsx('step float-left', entrance.step)}>4</div>
          <h2 className="block orange float-left"> Додаткова інформація:</h2>
        </div>

        <div className="content">
          <ul>
            <li className="item1 float-left">
              <a
                href="/media/docs/public-info/Правила прийому ПІБ МНТУ 2022.pdf"
                className="gold external"
                target="_blank"
              >
                Правила прийому ПІБ МНТУ
              </a>
              <br />
              <a
                href="https://istu.edu.ua/програми_вступних_випробувань"
                className="gold external"
                target="_blank"
              >
                Програми вступних випробувань
              </a>
            </li>
            <li className="item2 button-overlay float-left">
              <a href="/entrant/faq" className="block unline">
                <span className="title">Часто запитують</span>
                <br />
                <span className="desc">Відповіді на часті запитання</span>
              </a>
            </li>
            <li className="item3 button-overlay float-left">
              <a href="/pib/public-info" className="block unline">
                <span className="title">Публічна інформація</span>
              </a>
            </li>
            <li className="item4 button-overlay float-left">
              <a href="/contact" className="block unline">
                <span className="title">Є запитання?</span>
                <br />
                <span className="desc">Зв’яжіться з нами</span>
              </a>
            </li>
          </ul>

          <p className="center clear-both">
            Найбільш активні студенти мають змогу отримати{' '}
            <span className="italic">пільги</span>
          </p>
        </div>
      </li>

      <li className="entrance-apply">
        <ActionLink
          variant="wide"
          href="/entrant/apply"
          className="button-apply"
        >
          Подати заявку на вступ
        </ActionLink>
        <p className="center">
          або зателефонуйте до приймальної комісії за номером
          <br />
          <span className="orange bold">(0532) 50-81-05</span>
        </p>
      </li>
    </>
  )
}
