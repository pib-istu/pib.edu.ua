import type { FC, ReactNode } from 'react'

import admission2025Poster from './assets/HomeTeaserSlider/admission-2025.png?poster-preview'
import admission2025WidePoster from './assets/HomeTeaserSlider/admission-2025.png?wide-poster-preview'
import admission2025Image from './assets/HomeTeaserSlider/admission-2025.png?url'
import admission2025StepsPoster from './assets/HomeTeaserSlider/admission-2025-steps.png?poster-preview'
import admission2025StepsWidePoster from './assets/HomeTeaserSlider/admission-2025-steps.png?wide-poster-preview'
import admission2025StepsImage from './assets/HomeTeaserSlider/admission-2025-steps.png?url'
import admissionWithoutZnoPoster from './assets/HomeTeaserSlider/admission-without-zno.jpg?poster-preview'
import admissionWithoutZnoWidePoster from './assets/HomeTeaserSlider/admission-without-zno.jpg?wide-poster-preview'
import businessCollegePoster from './assets/HomeTeaserSlider/business-college.jpg?poster-preview'
import businessCollegeWidePoster from './assets/HomeTeaserSlider/business-college.jpg?wide-poster-preview'
import military2023Poster from './assets/HomeTeaserSlider/military-2023.png?poster-preview'
import military2023WidePoster from './assets/HomeTeaserSlider/military-2023.png?wide-poster-preview'
import military2023Image from './assets/HomeTeaserSlider/military-2023.png?url'
import { Slide, Slider } from '../Slider'
import { SliderControls } from '../SliderControls'
import styles from './HomeTeaserSlider.module.scss'

interface TeaserButtonProps {
  poster: PreviewImage
  heading: string
  isCurrent: boolean
}

const TeaserButton: FC<TeaserButtonProps> = ({
  poster,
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
      <img
        className={styles.preview}
        {...poster}
        sizes="88px"
        alt=""
        // Without this, phones would load it, although they don't show the list
        loading="lazy"
      />
      {heading}
    </button>
  )
}

// Widths of a slide, for browsers to choose a file before they know the styles
const PHONE_WIDTH = 'calc(100vw - 44px)'
const DESKTOP_WIDTH = 'clamp(615px, 65.6vw - 67px, 773px)'

interface TeaserProps {
  url: string
  heading: string
  poster: PreviewImage
  /** For the desktop layout */
  widePoster: PreviewImage
  isFirst: boolean
  /** Phones crop it to make room for the text. Posters have dates at their edges, so phones show them whole */
  isPhoto?: boolean
  /** The image is narrower than the widest slide of desktop, which is 773px */
  isImageSmall?: boolean
  target?: string
  children?: ReactNode
}

const Teaser: FC<TeaserProps> = ({
  url,
  poster,
  widePoster,
  isFirst,
  isPhoto = false,
  isImageSmall = false,
  heading,
  target,
  children,
}) => {
  return (
    <Slide>
      <div className={styles.teaser}>
        <a
          className={`${styles.link} ${isPhoto ? styles.isPhoto : ''}`}
          target={target}
          href={url}
          title={heading}
          aria-label={heading}
        >
          <picture>
            <source
              media="(min-width: 975px)"
              srcSet={widePoster.srcSet}
              sizes={isImageSmall ? `${widePoster.width}px` : DESKTOP_WIDTH}
            />
            <img
              className={`${styles.picture} ${isImageSmall ? styles.isSmall : ''}`}
              {...poster}
              sizes={PHONE_WIDTH}
              alt={heading}
              loading={isFirst ? 'eager' : 'lazy'}
              data-teaser-poster
              fetchPriority={isFirst ? 'high' : undefined}
            />
          </picture>
        </a>
        <a className={styles.description} target={target} href={url}>
          <h3 className={styles.title}>{heading}</h3>
          {children}
          <span className={styles.more}>Дізнатися&nbsp;більше</span>
        </a>
      </div>
    </Slide>
  )
}

/** The list next to the slides on desktop has room for five */
const TEASERS = [
  {
    heading: 'Вступ 2025',
    url: admission2025Image,
    target: '_blank',
    poster: admission2025Poster,
    widePoster: admission2025WidePoster,
    children: null,
  },
  {
    heading: '6 кроків для вступу',
    url: admission2025StepsImage,
    target: '_blank',
    poster: admission2025StepsPoster,
    widePoster: admission2025StepsWidePoster,
  },
  // Вступ без ЗНО
  // <img src="./assets/HomeTeaserSlider/without-oir.jpg" border="0" alt="" />
  // <p>Можливість вступу без ЗНО для випускників середніх загальноосвітніх навчальних закладів</p>
  {
    heading: 'Вступ без ЗНО',
    url: '/images/hero/ФПБК%20ВСТУП%20БЕЗ%20%20ЗНО.doc',
    target: '_blank',
    poster: admissionWithoutZnoPoster,
    widePoster: admissionWithoutZnoWidePoster,
    isPhoto: true,
    children: (
      <p className={styles.text}>
        Перелік спеціальностей та умов за яких можливий вступ без ЗНО
      </p>
    ),
  },
  {
    heading: 'Полтавський бізнес-коледж',
    url: '/business-college/about',
    poster: businessCollegePoster,
    widePoster: businessCollegeWidePoster,
    isPhoto: true,
    // @todo Remove `isImageSmall` when the image is at least 773px wide. Now it's 615px
    isImageSmall: true,
    children: (
      <p className={styles.text}>
        Запрошуємо на навчання випускників 9-х, 11-х класів до бізнес-коледжу із
        зарахуванням на III курс ПІБ МНТУ після закінчення
      </p>
    ),
  },

  // import securityManagementPoster from './assets/HomeTeaserSlider/spec-management-sob.jpg?poster-preview'
  // import securityManagementWidePoster from './assets/HomeTeaserSlider/spec-management-sob.jpg?wide-poster-preview'
  // {
  //   heading: "Менеджмент безпеки підприємницької діяльності",
  //   url: "/9-home/teaser/32-spec-management",
  //   poster: securityManagementPoster,
  //   widePoster: securityManagementWidePoster,
  //   children: <p>Унікальна спеціалізація для тих, кто дбає про безпеку</p>,
  // },

  // Унікальна спеціалізація: юрист релігійної сфери
  // <img src="./assets/HomeTeaserSlider/spec-rel.jpg" border="0" alt="" />
  // <p>Унікальна спеціалізація для випускників духовних навчальних закладів та осіб, які бажають отримати вищу освіту</p>
  {
    heading: 'Військова кафедра',
    url: military2023Image,
    target: '_blank',
    poster: military2023Poster,
    widePoster: military2023WidePoster,
    children: null,
  },
]

export const HomeTeaserSlider: FC = () => {
  return (
    <div className={styles.root} data-teaser>
      <div className={styles.slides}>
        <Slider
          controls={
            <SliderControls
              slideNames={TEASERS.map(({ heading }) => heading)}
              previousLabel="Попередній слайд"
              nextLabel="Наступний слайд"
            />
          }
        >
          {TEASERS.map((teaser, index) => (
            <Teaser key={teaser.heading} {...teaser} isFirst={index === 0} />
          ))}
        </Slider>
      </div>
      <ul className={styles.list}>
        {TEASERS.map(({ heading, poster }, index) => (
          <li key={heading}>
            <TeaserButton
              heading={heading}
              poster={poster}
              isCurrent={index === 0}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
