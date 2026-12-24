import { AlbumCard } from 'components/gallery/AlbumCard'
import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import album20160607Cover from '../../assets/gallery/32-news-2016-06-07/DSC_0001.JPG?square-preview'
import album20160519Cover from '../../assets/gallery/31-news-2016-05-19/img_9645.jpg?square-preview'
import album20130902Cover from '../../assets/gallery/30-news-2013-09-02/img_3524.jpg?square-preview'
import album20130808Cover from '../../assets/gallery/29-news-2013-08-08/20kh30.jpg?square-preview'
import album20120321Cover from '../../assets/gallery/28-archive-2012-03-21/_DSC2000.jpg?square-preview'
import album20111019Cover from '../../assets/gallery/27-archive-2011-10-19/SAM_1238.JPG?square-preview'
import album20111007Cover from '../../assets/gallery/26-archive-2011-10-07/11.jpg?square-preview'
import album20110930Cover from '../../assets/gallery/25-archive-2011-09-30/9.jpg?square-preview'
import album20110914Cover from '../../assets/gallery/24-archive-2011-09-14/DSCF3902.JPG?square-preview'
import album20110615Cover from '../../assets/gallery/23-archive-2011-06-15/p1277.JPG?square-preview'
import album20101207Cover from '../../assets/gallery/22-archive-2010-12-07/PC070029.JPG?square-preview'
import album20101109Cover from '../../assets/gallery/21-archive-2010-11-09/PB098066.JPG?square-preview'
import album20101012Cover from '../../assets/gallery/20-archive-2010-10-12/PA120332.JPG?square-preview'
import activistsCover from '../../assets/gallery/19-activists/P3100012.JPG?square-preview'
import album20100714Cover from '../../assets/gallery/18-archive-2010-07-14/IMG_0668.jpg?square-preview'
import album20100429Cover from '../../assets/gallery/17-archive-2010-04-29/P4292858.JPG?square-preview'
import album20100303Cover from '../../assets/gallery/16-archive-2010-03-03/P3034623.JPG?square-preview'
import album20100204Cover from '../../assets/gallery/15-archive-2010-02-04/P2044081.JPG?square-preview'
import album20100101Cover from '../../assets/gallery/14-archive-2010-01-01/IMG_0915.JPG?square-preview'
import albumSpecSobCover from '../../assets/gallery/13-archive-spec-sob/img_116.jpg?square-preview'
import beautyCover from '../../assets/gallery/12-beauty/photo039.jpg?square-preview'
import studLifeCover from '../../assets/gallery/11-stud-life/14.jpg?square-preview'
import militaryCover from '../../assets/gallery/10-military/IMGP1581.JPG?square-preview'
import studBallsCover from '../../assets/gallery/9-stud-balls/222_gazet.jpg?square-preview'
import album20090922Cover from '../../assets/gallery/8-archive-2009-09-22/P9222788.JPG?square-preview'
import album20081223Cover from '../../assets/gallery/7-archive-2008-12-23/IMG_9345.jpg?square-preview'
import sportLifeCover from '../../assets/gallery/6-sport-life/P2234168.JPG?square-preview'
import album20081015Cover from '../../assets/gallery/5-archive-2008-10-15/DSC_8533.JPG?square-preview'
import album20080321Cover from '../../assets/gallery/4-archive-2008-03-21/DSC02282.JPG?square-preview'
import album20080213Cover from '../../assets/gallery/2-archive-2008-02-13/P2130060.JPG?square-preview'
import { PHOTO_NAMES as album20160607Photos } from './gallery/category/32-news-2016-06-07.photos'
import { PHOTO_NAMES as album20160519Photos } from './gallery/category/31-news-2016-05-19.photos'
import { PHOTO_NAMES as album20130902Photos } from './gallery/category/30-news-2013-09-02.photos'
import { PHOTO_NAMES as album20130808Photos } from './gallery/category/29-news-2013-08-08.photos'
import { PHOTO_NAMES as album20120321Photos } from './gallery/category/28-archive-2012-03-21.photos'
import { PHOTO_NAMES as album20111019Photos } from './gallery/category/27-archive-2011-10-19.photos'
import { PHOTO_NAMES as album20111007Photos } from './gallery/category/26-archive-2011-10-07.photos'
import { PHOTO_NAMES as album20110930Photos } from './gallery/category/25-archive-2011-09-30.photos'
import { PHOTO_NAMES as album20110914Photos } from './gallery/category/24-archive-2011-09-14.photos'
import { PHOTO_NAMES as album20110615Photos } from './gallery/category/23-archive-2011-06-15.photos'
import { PHOTO_NAMES as album20101207Photos } from './gallery/category/22-archive-2010-12-07.photos'
import { PHOTO_NAMES as album20101109Photos } from './gallery/category/21-archive-2010-11-09.photos'
import { PHOTO_NAMES as album20101012Photos } from './gallery/category/20-archive-2010-10-12.photos'
import { PHOTO_NAMES as activistsPhotos } from './gallery/category/19-activists.photos'
import { PHOTO_NAMES as album20100714Photos } from './gallery/category/18-archive-2010-07-14.photos'
import { PHOTO_NAMES as album20100429Photos } from './gallery/category/17-archive-2010-04-29.photos'
import { PHOTO_NAMES as album20100303Photos } from './gallery/category/16-archive-2010-03-03.photos'
import { PHOTO_NAMES as album20100204Photos } from './gallery/category/15-archive-2010-02-04.photos'
import { PHOTO_NAMES as album20100101Photos } from './gallery/category/14-archive-2010-01-01.photos'
import { PHOTO_NAMES as albumSpecSobPhotos } from './gallery/category/13-archive-spec-sob.photos'
import { PHOTO_NAMES as beautyPhotos } from './gallery/category/12-beauty.photos'
import { PHOTO_NAMES as studLifePhotos } from './gallery/category/11-stud-life.photos'
import { PHOTO_NAMES as militaryPhotos } from './gallery/category/10-military.photos'
import { PHOTO_NAMES as studBallsPhotos } from './gallery/category/9-stud-balls.photos'
import { PHOTO_NAMES as album20090922Photos } from './gallery/category/8-archive-2009-09-22.photos'
import { PHOTO_NAMES as album20081223Photos } from './gallery/category/7-archive-2008-12-23.photos'
import { PHOTO_NAMES as sportLifePhotos } from './gallery/category/6-sport-life.photos'
import { PHOTO_NAMES as album20081015Photos } from './gallery/category/5-archive-2008-10-15.photos'
import { PHOTO_NAMES as album20080321Photos } from './gallery/category/4-archive-2008-03-21.photos'
import { PHOTO_NAMES as album20080213Photos } from './gallery/category/2-archive-2008-02-13.photos'
import styles from './gallery.module.scss'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів'

export default () => {
  return (
    <PageContent shouldShowSidebar={false}>
      <PageHeading>Фотоархів</PageHeading>
      <div className={styles.albums}>
        <AlbumCard
          href="/other/gallery/category/32-news-2016-06-07"
          title="Чемпіонат з міні-футболу 2016"
          coverSrc={album20160607Cover}
          photoCount={album20160607Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/31-news-2016-05-19"
          title="Конференція 2016 «Актуальні проблеми розвитку сучасної науки»"
          coverSrc={album20160519Cover}
          photoCount={album20160519Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/30-news-2013-09-02"
          title="День знань 2013"
          coverSrc={album20130902Cover}
          photoCount={album20130902Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/29-news-2013-08-08"
          title="Чемпіонат світу з підводного спорту 2013"
          coverSrc={album20130808Cover}
          photoCount={album20130808Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/28-archive-2012-03-21"
          title="Змагання з боулінгу 2012"
          coverSrc={album20120321Cover}
          photoCount={album20120321Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/27-archive-2011-10-19"
          title="Які чарівні очі у казок! 2012"
          coverSrc={album20111019Cover}
          photoCount={album20111019Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/26-archive-2011-10-07"
          title="День юриста 2011"
          coverSrc={album20111007Cover}
          photoCount={album20111007Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/25-archive-2011-09-30"
          title="Екскурсія до Полтавського краєзнавчого музею 2011"
          coverSrc={album20110930Cover}
          photoCount={album20110930Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/24-archive-2011-09-14"
          title="Екскурсія до ботанічного саду ПДПУ ім. В.Г. Короленка 2011"
          coverSrc={album20110914Cover}
          photoCount={album20110914Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/23-archive-2011-06-15"
          title="Вручення дипломів 2011"
          coverSrc={album20110615Cover}
          photoCount={album20110615Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/22-archive-2010-12-07"
          title="Зустріч з отаманом 2010"
          coverSrc={album20101207Cover}
          photoCount={album20101207Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/21-archive-2010-11-09"
          title="Благодійна акція-зустріч з дітьми-сиротами"
          coverSrc={album20101109Cover}
          photoCount={album20101109Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/20-archive-2010-10-12"
          title="Вручення дипломів 2010"
          coverSrc={album20101012Cover}
          photoCount={album20101012Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/19-activists"
          title="Наші активісти"
          coverSrc={activistsCover}
          photoCount={activistsPhotos.length}
        />
        <AlbumCard
          href="/other/gallery/category/18-archive-2010-07-14"
          title="День міста 2011"
          coverSrc={album20100714Cover}
          photoCount={album20100714Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/17-archive-2010-04-29"
          title="З вдячністю за подвиг 2011"
          coverSrc={album20100429Cover}
          photoCount={album20100429Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/16-archive-2010-03-03"
          title="Отакі ми розумні!"
          coverSrc={album20100303Cover}
          photoCount={album20100303Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/15-archive-2010-02-04"
          title="Пропагуємо здоровий спосіб життя"
          coverSrc={album20100204Cover}
          photoCount={album20100204Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/14-archive-2010-01-01"
          title="Поїздка до Диканьки"
          coverSrc={album20100101Cover}
          photoCount={album20100101Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/13-archive-spec-sob"
          title="Спеціалізація Безпека підприємницької діяльності"
          coverSrc={albumSpecSobCover}
          photoCount={albumSpecSobPhotos.length}
        />
        <AlbumCard
          href="/other/gallery/category/12-beauty"
          title="Красуні ПІБ МНТУ"
          coverSrc={beautyCover}
          photoCount={beautyPhotos.length}
        />
        <AlbumCard
          href="/other/gallery/category/11-stud-life"
          title="Студентське життя"
          coverSrc={studLifeCover}
          photoCount={studLifePhotos.length}
        />
        <AlbumCard
          href="/other/gallery/category/10-military"
          title="Навчання на військовій кафедрі"
          coverSrc={militaryCover}
          photoCount={militaryPhotos.length}
        />
        <AlbumCard
          href="/other/gallery/category/9-stud-balls"
          title="Студентські бали"
          coverSrc={studBallsCover}
          photoCount={studBallsPhotos.length}
        />
        <AlbumCard
          href="/other/gallery/category/8-archive-2009-09-22"
          title="День міста 2009"
          coverSrc={album20090922Cover}
          photoCount={album20090922Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/7-archive-2008-12-23"
          title="А так ми танцюємо :)"
          coverSrc={album20081223Cover}
          photoCount={album20081223Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/6-sport-life"
          title="Спортивне життя"
          coverSrc={sportLifeCover}
          photoCount={sportLifePhotos.length}
        />
        <AlbumCard
          href="/other/gallery/category/5-archive-2008-10-15"
          title="10-річний ювілей! Вручення дипломів 2009"
          coverSrc={album20081015Cover}
          photoCount={album20081015Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/4-archive-2008-03-21"
          title="Вручення дипломів 2008"
          coverSrc={album20080321Cover}
          photoCount={album20080321Photos.length}
        />
        <AlbumCard
          href="/other/gallery/category/2-archive-2008-02-13"
          title="Свято юридичного факультету 2008"
          coverSrc={album20080213Cover}
          photoCount={album20080213Photos.length}
        />
      </div>
    </PageContent>
  )
}
