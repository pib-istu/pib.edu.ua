import applicationIcon from './assets/Files/application.svg?url&no-inline'
import pageWhiteCIcon from './assets/Files/page_white_c.svg?url&no-inline'
import pageWhiteCplusplusIcon from './assets/Files/page_white_cplusplus.svg?url&no-inline'
import pageWhiteCsharpIcon from './assets/Files/page_white_csharp.svg?url&no-inline'
import filmIcon from './assets/Files/film.svg?url&no-inline'
import htmlIcon from './assets/Files/html.svg?url&no-inline'
import pictureIcon from './assets/Files/picture.svg?url&no-inline'
import musicIcon from './assets/Files/music.svg?url&no-inline'
import pageWhiteCodeIcon from './assets/Files/page_white_code.svg?url&no-inline'
import pageWhiteAcrobatIcon from './assets/Files/page_white_acrobat.svg?url&no-inline'
import pageWhiteCompressedIcon from './assets/Files/page_white_compressed.svg?url&no-inline'
import pageWhiteExcelIcon from './assets/Files/page_white_excel.svg?url&no-inline'
import pageWhitePhpIcon from './assets/Files/page_white_php.svg?url&no-inline'
import pageWhitePowerpointIcon from './assets/Files/page_white_powerpoint.svg?url&no-inline'
import pageWhiteTextIcon from './assets/Files/page_white_text.svg?url&no-inline'
import pageWhiteVisualstudioIcon from './assets/Files/page_white_visualstudio.svg?url&no-inline'
import pageWhiteWordIcon from './assets/Files/page_white_word.svg?url&no-inline'
import pageWhiteZipIcon from './assets/Files/page_white_zip.svg?url&no-inline'
import pageWhiteIcon from './assets/Files/page_white.svg?url&no-inline'

interface FileTypeInfo {
  iconSrc: string
  alt: string
}

const EXT_MAP: Record<string, FileTypeInfo> = {
  exe: {
    iconSrc: applicationIcon,
    alt: 'Програма',
  },
  c: {
    iconSrc: pageWhiteCIcon,
    alt: 'Файл C',
  },
  cpp: {
    iconSrc: pageWhiteCplusplusIcon,
    alt: 'Файл C++',
  },
  cs: {
    iconSrc: pageWhiteCsharpIcon,
    alt: 'Файл C#',
  },
  'wmv,mp4,mov,divx,avi,flv,mkv': {
    iconSrc: filmIcon,
    alt: 'Відео',
  },
  'htm,html': {
    iconSrc: htmlIcon,
    alt: 'Файл HTML',
  },
  'bmp,jpg,jpeg,png,gif,tif': {
    iconSrc: pictureIcon,
    alt: 'Зображення',
  },
  'mp3,wma': {
    iconSrc: musicIcon,
    alt: 'Аудіо',
  },
  'java,py': {
    iconSrc: pageWhiteCodeIcon,
    alt: 'Файл із кодом',
  },
  'pdf,ps': {
    iconSrc: pageWhiteAcrobatIcon,
    alt: 'Документ PDF',
  },
  zip: {
    iconSrc: pageWhiteCompressedIcon,
    alt: 'Архів ZIP',
  },
  'xls,xlsx': {
    iconSrc: pageWhiteExcelIcon,
    alt: 'Таблиця Excel',
  },
  php: {
    iconSrc: pageWhitePhpIcon,
    alt: 'Файл PHP',
  },
  'ppt,pptx': {
    iconSrc: pageWhitePowerpointIcon,
    alt: 'Презентація PowerPoint',
  },
  txt: {
    iconSrc: pageWhiteTextIcon,
    alt: 'Текстовий файл',
  },
  sln: {
    iconSrc: pageWhiteVisualstudioIcon,
    alt: 'Проєкт Visual Studio',
  },
  'doc,docx': {
    iconSrc: pageWhiteWordIcon,
    alt: 'Документ Word',
  },
  'tgz,tbz,tb2,taz,tlz,txz,7z,rar': {
    iconSrc: pageWhiteZipIcon,
    alt: 'Архів',
  },
}

const UNKNOWN: FileTypeInfo = {
  iconSrc: pageWhiteIcon,
  alt: 'Файл невідомого типу',
}

export const findFileInfo = (ext: string): FileTypeInfo => {
  const entry = Object.entries(EXT_MAP).find(([e]) =>
    e.split(',').some((e) => e === ext),
  )

  return entry ? entry[1] : UNKNOWN
}
