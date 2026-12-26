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
}

const TeaserButton: FC<TeaserButtonProps> = ({
  imageSrc,
  heading,
  isCurrent,
}) => {
  return (
    <button
      type="button"
      className={styles.button}
      aria-current={isCurrent}
      data-teaser-button
    >
      <img className={styles.preview} src={imageSrc} alt="" />
      <span className={styles.buttonText}>{heading}</span>
    </button>
  )
}

interface TeaserProps {
  url: string
  heading: string
  imageSrc: string
  /** The image is narrower than the widest slide of desktop, which is 773px */
  isImageSmall?: boolean
  target?: string
  children?: ReactNode
}

const Teaser: FC<TeaserProps> = ({
  url,
  imageSrc,
  isImageSmall = false,
  heading,
  target,
  children,
}) => {
  return (
    <Slide>
      <a
        className={styles.link}
        target={target}
        href={url}
        title={heading}
        aria-label={heading}
      >
        <img
          className={`${styles.picture} ${isImageSmall ? styles.isSmall : ''}`}
          src={imageSrc}
          alt={heading}
        />
      </a>
      <a className={styles.description} target={target} href={url}>
        <h3 className={styles.title}>{heading}</h3>
        {children}
        <span className={styles.more}>Дізнатися&nbsp;більше</span>
      </a>
    </Slide>
  )
}

/** The list next to the slides on desktop has room for five */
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
    // @todo Remove `isImageSmall` when the image is at least 773px wide. Now it's 615px
    isImageSmall: true,
    children: (
      <p className={styles.text}>
        Запрошуємо на навчання випускників 9-х, 11-х класів до бізнес-коледжу із
        зарахуванням на III курс ПІБ МНТУ після закінчення
      </p>
    ),
  },

  // import securityManagementImage from './assets/HomeTeaserSlider/spec-management-sob.jpg?url'
  // {
  //   heading: "Менеджмент безпеки підприємницької діяльності",
  //   url: "/9-home/teaser/32-spec-management",
  //   imageSrc: securityManagementImage,
  //   children: <p>Унікальна спеціалізація для тих, кто дбає про безпеку</p>,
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
      <div className={styles.slides}>
        <Slider>
          {TEASERS.map((teaser) => (
            <Teaser key={teaser.heading} {...teaser} />
          ))}
        </Slider>
      </div>
      <ul className={styles.list}>
        {TEASERS.map(({ heading, imageSrc }, index) => (
          <li key={heading}>
            <TeaserButton
              heading={heading}
              imageSrc={imageSrc}
              isCurrent={index === 0}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
