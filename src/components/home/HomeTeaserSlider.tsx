import type { FC, ReactNode } from 'react'

import admission2025Image from './assets/HomeTeaserSlider/admission-2025.png?url'
import admission2025StepsImage from './assets/HomeTeaserSlider/admission-2025-steps.png?url'
import admissionWithoutZnoImage from './assets/HomeTeaserSlider/admission-without-zno.jpg?url'
import businessCollegeImage from './assets/HomeTeaserSlider/business-college.jpg?url'
import military2023Image from './assets/HomeTeaserSlider/military-2023.png?url'
import { Slide, Slider } from '../Slider'
import styles from './HomeTeaserSlider.module.scss'

interface TeaserButtonProps {
  imageSrc: string
  heading: string
  isCurrent: boolean
  shouldUseSingleLine?: boolean
}

const TeaserButton: FC<TeaserButtonProps> = ({
  imageSrc,
  heading,
  isCurrent,
  shouldUseSingleLine = true,
}) => {
  return (
    <button
      type="button"
      className={styles.button}
      aria-current={isCurrent}
      data-teaser-button
    >
      <img className={styles.preview} src={imageSrc} alt="" />
      <span
        className={`${styles.buttonTitle} ${shouldUseSingleLine ? styles.isSingleLine : ''}`}
      >
        {heading}
      </span>
    </button>
  )
}

interface TeaserProps {
  url: string
  heading: string
  imageSrc: string
  target?: string
  children?: ReactNode
}

const Teaser: FC<TeaserProps> = ({
  url,
  imageSrc,
  heading,
  target,
  children,
}) => {
  return (
    <Slide>
      <a target={target} href={url} title={heading}>
        <img className={styles.picture} src={imageSrc} alt={heading} />
      </a>
      <a className={styles.description} target={target} href={url}>
        <h3 className={styles.title}>{heading}</h3>
        {children}
        <span className={styles.more}>Дізнатися&nbsp;більше</span>
      </a>
    </Slide>
  )
}

/** The list next to the slides has room for five */
const TEASERS = [
  {
    heading: 'Вступ 2025',
    url: admission2025Image,
    target: '_blank',
    imageSrc: admission2025Image,
    children: null,
  },
  {
    heading: '6 кроків для вступу',
    url: admission2025StepsImage,
    target: '_blank',
    imageSrc: admission2025StepsImage,
    shouldUseSingleLine: false,
  },
  // Вступ без ЗНО
  // <img src="./assets/HomeTeaserSlider/without-oir.jpg" border="0" alt="" />
  // <p>Можливість вступу без ЗНО для випускників середніх загальноосвітніх навчальних закладів</p>
  {
    heading: 'Вступ без ЗНО',
    url: '/images/hero/ФПБК%20ВСТУП%20БЕЗ%20%20ЗНО.doc',
    target: '_blank',
    imageSrc: admissionWithoutZnoImage,
    children: (
      <p className={styles.text}>
        Перелік спеціальностей та умов за яких можливий вступ без ЗНО
      </p>
    ),
  },
  {
    heading: 'Полтавський бізнес-коледж',
    url: '/business-college/about',
    imageSrc: businessCollegeImage,
    children: (
      <p className={styles.text}>
        Запрошуємо на навчання випускників 9-х, 11-х класів до бізнес-коледжу із
        зарахування на III курс ПІБ МНТУ після закінчення
      </p>
    ),
  },

  // import securityManagementImage from './assets/HomeTeaserSlider/spec-management-sob.jpg?url'
  // {
  //   heading: "Менеджмент безпеки підприємницької діяльності",
  //   url: "/9-home/teaser/32-spec-management",
  //   imageSrc: securityManagementImage,
  //   children: <p>Унікальна спеціалізація для тих, кто дбає про безпеку</p>,
  //   shouldUseSingleLine: false,
  // },

  // Унікальна спеціалізація: юрист релігійної сфери
  // <img src="./assets/HomeTeaserSlider/spec-rel.jpg" border="0" alt="" />
  // <p>Унікальна спеціалізація для випускників духовних навчальних закладів та осіб, які бажають отримати вищу освіту</p>
  {
    heading: 'Військова кафедра',
    url: military2023Image,
    target: '_blank',
    imageSrc: military2023Image,
    children: null,
  },
]

export const HomeTeaserSlider: FC = () => {
  return (
    <div className={styles.root} data-teaser>
      <ul className={styles.list}>
        {TEASERS.map(({ heading, imageSrc, shouldUseSingleLine }, index) => (
          <li key={heading}>
            <TeaserButton
              heading={heading}
              imageSrc={imageSrc}
              shouldUseSingleLine={shouldUseSingleLine}
              isCurrent={index === 0}
            />
          </li>
        ))}
      </ul>
      <div className={styles.slides}>
        <Slider>
          {TEASERS.map(({ shouldUseSingleLine: _, ...teaser }) => (
            <Teaser key={teaser.heading} {...teaser} />
          ))}
        </Slider>
      </div>
    </div>
  )
}
