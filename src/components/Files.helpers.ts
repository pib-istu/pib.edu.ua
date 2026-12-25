import applicationIcon from './assets/Files/application.png?url'
import pageWhiteCIcon from './assets/Files/page_white_c.png?url'
import pageWhiteCplusplusIcon from './assets/Files/page_white_cplusplus.png?url'
import pageWhiteCsharpIcon from './assets/Files/page_white_csharp.png?url'
import filmIcon from './assets/Files/film.png?url'
import htmlIcon from './assets/Files/html.png?url'
import pictureIcon from './assets/Files/picture.png?url'
import musicIcon from './assets/Files/music.png?url'
import pageWhiteCodeIcon from './assets/Files/page_white_code.png?url'
import pageWhiteAcrobatIcon from './assets/Files/page_white_acrobat.png?url'
import pageWhiteCompressedIcon from './assets/Files/page_white_compressed.png?url'
import pageWhiteFlashIcon from './assets/Files/page_white_flash.png?url'
import pageWhiteExcelIcon from './assets/Files/page_white_excel.png?url'
import pageWhitePhpIcon from './assets/Files/page_white_php.png?url'
import pageWhitePowerpointIcon from './assets/Files/page_white_powerpoint.png?url'
import pageWhiteTextIcon from './assets/Files/page_white_text.png?url'
import pageWhiteVisualstudioIcon from './assets/Files/page_white_visualstudio.png?url'
import pageWhiteWordIcon from './assets/Files/page_white_word.png?url'
import pageWhiteZipIcon from './assets/Files/page_white_zip.png?url'
import pageWhiteIcon from './assets/Files/page_white.png?url'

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
  swf: {
    iconSrc: pageWhiteFlashIcon,
    alt: 'Файл Flash',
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
  'tar.gz,tgz,tbz,tb2,tar.bz2,taz,tar.Z,tlz,tar.lz,txz,tar.xz,7z,rar': {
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
