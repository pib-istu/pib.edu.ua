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
    alt: 'An executable file',
  },
  c: {
    iconSrc: pageWhiteCIcon,
    alt: 'A C file',
  },
  cpp: {
    iconSrc: pageWhiteCplusplusIcon,
    alt: 'A C plus plus file',
  },
  cs: {
    iconSrc: pageWhiteCsharpIcon,
    alt: 'A C sharp file',
  },
  'wmv,mp4,mov,divx,avi,flv,mkv': {
    iconSrc: filmIcon,
    alt: 'A video file',
  },
  'htm,html': {
    iconSrc: htmlIcon,
    alt: 'An html file',
  },
  'bmp,jpg,jpeg,png,gif,tif': {
    iconSrc: pictureIcon,
    alt: 'An image file',
  },
  'mp3,wma': {
    iconSrc: musicIcon,
    alt: 'A music file',
  },
  'java,py': {
    iconSrc: pageWhiteCodeIcon,
    alt: 'A code file',
  },
  'pdf,ps': {
    iconSrc: pageWhiteAcrobatIcon,
    alt: 'An Adobe Acrobat file',
  },
  zip: {
    iconSrc: pageWhiteCompressedIcon,
    alt: 'A compressed ZIP file',
  },
  swf: {
    iconSrc: pageWhiteFlashIcon,
    alt: 'A flash SWF file',
  },
  'xls,xlsx': {
    iconSrc: pageWhiteExcelIcon,
    alt: 'A Microsoft Excel file',
  },
  php: {
    iconSrc: pageWhitePhpIcon,
    alt: 'A PHP file',
  },
  'ppt,pptx': {
    iconSrc: pageWhitePowerpointIcon,
    alt: 'A Microsoft Powerpoint file',
  },
  txt: {
    iconSrc: pageWhiteTextIcon,
    alt: 'A Text file',
  },
  sln: {
    iconSrc: pageWhiteVisualstudioIcon,
    alt: 'A Visual Studio Solution file',
  },
  'doc,docx': {
    iconSrc: pageWhiteWordIcon,
    alt: 'A Microsoft Word file',
  },
  'tar.gz,tgz,tbz,tb2,tar.bz2,taz,tar.Z,tlz,tar.lz,txz,tar.xz,7z,rar': {
    iconSrc: pageWhiteZipIcon,
    alt: 'A Compressed file',
  },
}

const UNKNOWN: FileTypeInfo = {
  iconSrc: pageWhiteIcon,
  alt: 'A file of unknown type',
}

export const findFileInfo = (ext: string): FileTypeInfo => {
  const entry = Object.entries(EXT_MAP).find(([e]) =>
    e.split(',').some((e) => e === ext),
  )

  return entry ? entry[1] : UNKNOWN
}
