import type { FC, HTMLAttributes } from 'react'

import admission2025Image from './assets/FrontTeaser/admission-2025.png?url'
import admission2025StepsImage from './assets/FrontTeaser/admission-2025-steps.png?url'
import admissionWithoutZnoImage from './assets/FrontTeaser/admission-without-zno.jpg?url'
import businessCollegeImage from './assets/FrontTeaser/business-college.jpg?url'
import military2023Image from './assets/FrontTeaser/military-2023.png?url'
import styles from './FrontTeaser.module.scss'

interface NavItemProps {
  imageSrc: string
  heading: string
  shouldUseSingleLine?: boolean
}

const NavItem: FC<NavItemProps> = ({
  imageSrc,
  heading,
  shouldUseSingleLine = true,
}) => {
  return (
    <li className={styles.navItem} style={{ width: '322px', height: '74px' }}>
      <div>
        <img
          width="88"
          height="50"
          style={{ objectFit: 'cover' }}
          src={imageSrc}
          alt=""
        />
        <h4
          className={`ice-title ${shouldUseSingleLine ? 'singleline' : 'doubleline'}`}
        >
          {heading}
        </h4>
      </div>
    </li>
  )
}

interface ItemProps extends HTMLAttributes<HTMLDivElement> {
  url: string
  heading: string
  imageSrc: string
  target?: string
}

const Item: FC<ItemProps> = ({
  url,
  imageSrc,
  heading,
  target,
  children,
  ...props
}) => {
  return (
    <div className="ice-main-item" {...props}>
      <div className="ice-description">
        <a className="ice-readmore" target={target} href={url} title={heading}>
          <img
            width="615"
            height="353"
            style={{ objectFit: 'cover' }}
            src={imageSrc}
            alt=""
          />
        </a>
        <a
          className={`ice-description-inside ${styles.description}`}
          target={target}
          href={url}
        >
          <h3 className={`ice-title ${styles.title}`}>{heading}</h3>
          {children}
          <span className={`ice-readmore ${styles.more}`}>
            Дізнатися&nbsp;більше
          </span>
        </a>
      </div>
    </div>
  )
}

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
  // <img src="images/hero/without-oir.jpg" border="0" alt="" />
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

  // {
  //   heading: "Менеджмент безпеки підприємницької діяльності",
  //   url: "/9-home/teaser/32-spec-management",
  //   imageSrc: "/images/hero/spec-management-sob.jpg",
  //   children: <p>Унікальна спеціалізація для тих, кто дбає про безпеку</p>,
  //   shouldUseSingleLine: false,
  // },

  // Унікальна спеціалізація: юрист релігійної сфери
  // <img src="images/hero/spec-rel.jpg" border="0" alt="" />
  // <p>Унікальна спеціалізація для випускників духовних навчальних закладів та осіб, які бажають отримати вищу освіту</p>
  {
    heading: 'Військова кафедра',
    url: military2023Image,
    target: '_blank',
    imageSrc: military2023Image,
    children: null,
  },
]

export default () => {
  return (
    <div className={styles.root}>
      <div
        id="icetabs92"
        className="ice-tabs-black ice-right-sl-black clearfix"
        style={{ height: '370px', width: 'auto' }}
      >
        <div className="ice-navigator-wrapper">
          <div
            className="ice-navigator-outer"
            style={{ width: '322px', height: '370px' }}
          >
            <ul className="ice-navigator">
              {TEASERS.map((t) => (
                <NavItem key={t.heading} {...t} />
              ))}
            </ul>
          </div>
        </div>
        <div className="ice-main-wapper">
          {TEASERS.map(({ shouldUseSingleLine: _, ...t }, i) => (
            <Item
              key={t.heading}
              {...t}
              style={i === 0 ? { display: 'block' } : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
