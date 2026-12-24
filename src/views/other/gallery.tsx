import { AlbumCard } from 'components/gallery/AlbumCard'
import { PageHeader } from 'components/PageHeader'
import { WithSidebar } from 'components/WithSidebar'
import album20160607Cover from '../../assets/gallery/32-news-2016-06-07/small/DSC_0001.JPG?url'
import album20160519Cover from '../../assets/gallery/31-news-2016-05-19/small/img_9645.jpg?url'
import album20130902Cover from '../../assets/gallery/30-news-2013-09-02/small/img_3524.jpg?url'
import album20130808Cover from '../../assets/gallery/29-news-2013-08-08/small/20kh30.jpg?url'
import album20120321Cover from '../../assets/gallery/28-archive-2012-03-21/small/_DSC2000.jpg?url'
import album20111019Cover from '../../assets/gallery/27-archive-2011-10-19/small/SAM_1238.JPG?url'
import album20111007Cover from '../../assets/gallery/26-archive-2011-10-07/small/11.jpg?url'
import album20110930Cover from '../../assets/gallery/25-archive-2011-09-30/small/9.jpg?url'
import album20110914Cover from '../../assets/gallery/24-archive-2011-09-14/small/DSCF3902.JPG?url'
import album20110615Cover from '../../assets/gallery/23-archive-2011-06-15/small/p1277.JPG?url'
import album20101207Cover from '../../assets/gallery/22-archive-2010-12-07/small/PC070029.JPG?url'
import album20101109Cover from '../../assets/gallery/21-archive-2010-11-09/small/PB098066.JPG?url'
import album20101012Cover from '../../assets/gallery/20-archive-2010-10-12/small/PA120332.JPG?url'
import activistsCover from '../../assets/gallery/19-activists/small/P3100012.JPG?url'
import album20100714Cover from '../../assets/gallery/18-archive-2010-07-14/small/IMG_0668.jpg?url'
import album20100429Cover from '../../assets/gallery/17-archive-2010-04-29/small/P4292858.JPG?url'
import album20100303Cover from '../../assets/gallery/16-archive-2010-03-03/small/P3034623.JPG?url'
import album20100204Cover from '../../assets/gallery/15-archive-2010-02-04/small/P2044081.JPG?url'
import album20100101Cover from '../../assets/gallery/14-archive-2010-01-01/small/IMG_0915.JPG?url'
import albumSpecSobCover from '../../assets/gallery/13-archive-spec-sob/small/img_116.jpg?url'
import beautyCover from '../../assets/gallery/12-beauty/small/photo039.jpg?url'
import studLifeCover from '../../assets/gallery/11-stud-life/small/14.jpg?url'
import militaryCover from '../../assets/gallery/10-military/small/IMGP1581.JPG?url'
import studBallsCover from '../../assets/gallery/9-stud-balls/small/222_gazet.jpg?url'
import album20090922Cover from '../../assets/gallery/8-archive-2009-09-22/small/P9222788.JPG?url'
import album20081223Cover from '../../assets/gallery/7-archive-2008-12-23/small/IMG_9345.jpg?url'
import sportLifeCover from '../../assets/gallery/6-sport-life/small/P2234168.JPG?url'
import album20081015Cover from '../../assets/gallery/5-archive-2008-10-15/small/DSC_8533.JPG?url'
import album20080321Cover from '../../assets/gallery/4-archive-2008-03-21/small/DSC02282.JPG?url'
import album20080213Cover from '../../assets/gallery/2-archive-2008-02-13/small/P2130060.JPG?url'
import styles from './gallery.module.scss'

export { default as Head } from 'components/GalleryLegacyStyles'
export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={false}>
      <div id="phocagallery" className="pg-categories-view">
        <PageHeader>Фотоархів</PageHeader>
        <div id="pg-icons" />
        <div style={{ clear: 'both' }} />
        <form
          action="https://pib.edu.ua/other/gallery"
          method="post"
          name="adminForm"
        >
          <div id="phocagallery-categories-detail" className={styles.albums}>
            <AlbumCard
              href="/other/gallery/category/32-news-2016-06-07"
              title="Чемпіонат з міні-футболу 2016"
              coverSrc={album20160607Cover}
              photoCount={13}
            />
            <AlbumCard
              href="/other/gallery/category/31-news-2016-05-19"
              title="Конференція 2016 «Актуальні проблеми розвитку сучасної науки»"
              coverSrc={album20160519Cover}
              photoCount={13}
            />
            <AlbumCard
              href="/other/gallery/category/30-news-2013-09-02"
              title="День знань 2013"
              coverSrc={album20130902Cover}
              photoCount={4}
            />
            <AlbumCard
              href="/other/gallery/category/29-news-2013-08-08"
              title="Чемпіонат світу з підводного спорту 2013"
              coverSrc={album20130808Cover}
              photoCount={9}
            />
            <AlbumCard
              href="/other/gallery/category/28-archive-2012-03-21"
              title="Змагання з боулінгу 2012"
              coverSrc={album20120321Cover}
              photoCount={14}
            />
            <AlbumCard
              href="/other/gallery/category/27-archive-2011-10-19"
              title="Які чарівні очі у казок! 2012"
              coverSrc={album20111019Cover}
              photoCount={19}
            />
            <AlbumCard
              href="/other/gallery/category/26-archive-2011-10-07"
              title="День юриста 2011"
              coverSrc={album20111007Cover}
              photoCount={7}
            />
            <AlbumCard
              href="/other/gallery/category/25-archive-2011-09-30"
              title="Екскурсія до Полтавського краєзнавчого музею 2011"
              coverSrc={album20110930Cover}
              photoCount={10}
            />
            <AlbumCard
              href="/other/gallery/category/24-archive-2011-09-14"
              title="Екскурсія до ботанічного саду ПДПУ ім. В.Г. Короленка 2011"
              coverSrc={album20110914Cover}
              photoCount={135}
            />
            <AlbumCard
              href="/other/gallery/category/23-archive-2011-06-15"
              title="Вручення дипломів 2011"
              coverSrc={album20110615Cover}
              photoCount={86}
            />
            <AlbumCard
              href="/other/gallery/category/22-archive-2010-12-07"
              title="Зустріч з отаманом 2010"
              coverSrc={album20101207Cover}
              photoCount={4}
            />
            <AlbumCard
              href="/other/gallery/category/21-archive-2010-11-09"
              title="Благодійна акція-зустріч з дітьми-сиротами"
              coverSrc={album20101109Cover}
              photoCount={19}
            />
            <AlbumCard
              href="/other/gallery/category/20-archive-2010-10-12"
              title="Вручення дипломів 2010"
              coverSrc={album20101012Cover}
              photoCount={180}
            />
            <AlbumCard
              href="/other/gallery/category/19-activists"
              title="Наші активісти"
              coverSrc={activistsCover}
              photoCount={42}
            />
            <AlbumCard
              href="/other/gallery/category/18-archive-2010-07-14"
              title="День міста 2011"
              coverSrc={album20100714Cover}
              photoCount={6}
            />
            <AlbumCard
              href="/other/gallery/category/17-archive-2010-04-29"
              title="З вдячністю за подвиг 2011"
              coverSrc={album20100429Cover}
              photoCount={17}
            />
            <AlbumCard
              href="/other/gallery/category/16-archive-2010-03-03"
              title="Отакі ми розумні!"
              coverSrc={album20100303Cover}
              photoCount={17}
            />
            <AlbumCard
              href="/other/gallery/category/15-archive-2010-02-04"
              title="Пропагуємо здоровий спосіб життя"
              coverSrc={album20100204Cover}
              photoCount={7}
            />
            <AlbumCard
              href="/other/gallery/category/14-archive-2010-01-01"
              title="Поїздка до Диканьки"
              coverSrc={album20100101Cover}
              photoCount={41}
            />
            <AlbumCard
              href="/other/gallery/category/13-archive-spec-sob"
              title="Спеціалізація Безпека підприємницької діяльності"
              coverSrc={albumSpecSobCover}
              photoCount={38}
            />
            <AlbumCard
              href="/other/gallery/category/12-beauty"
              title="Красуні ПІБ МНТУ"
              coverSrc={beautyCover}
              photoCount={40}
            />
            <AlbumCard
              href="/other/gallery/category/11-stud-life"
              title="Студентське життя"
              coverSrc={studLifeCover}
              photoCount={20}
            />
            <AlbumCard
              href="/other/gallery/category/10-military"
              title="Навчання на військовій кафедрі"
              coverSrc={militaryCover}
              photoCount={12}
            />
            <AlbumCard
              href="/other/gallery/category/9-stud-balls"
              title="Студентські бали"
              coverSrc={studBallsCover}
              photoCount={72}
            />
            <AlbumCard
              href="/other/gallery/category/8-archive-2009-09-22"
              title="День міста 2009"
              coverSrc={album20090922Cover}
              photoCount={63}
            />
            <AlbumCard
              href="/other/gallery/category/7-archive-2008-12-23"
              title="А так ми танцюємо :)"
              coverSrc={album20081223Cover}
              photoCount={28}
            />
            <AlbumCard
              href="/other/gallery/category/6-sport-life"
              title="Спортивне життя"
              coverSrc={sportLifeCover}
              photoCount={267}
            />
            <AlbumCard
              href="/other/gallery/category/5-archive-2008-10-15"
              title="10-річний ювілей! Вручення дипломів 2009"
              coverSrc={album20081015Cover}
              photoCount={192}
            />
            <AlbumCard
              href="/other/gallery/category/4-archive-2008-03-21"
              title="Вручення дипломів 2008"
              coverSrc={album20080321Cover}
              photoCount={13}
            />
            <AlbumCard
              href="/other/gallery/category/2-archive-2008-02-13"
              title="Свято юридичного факультету 2008"
              coverSrc={album20080213Cover}
              photoCount={28}
            />
            <div style={{ clear: 'both' }} />
          </div>
          <div className="pg-center">
            <div className="pagination" />
          </div>
        </form>
      </div>
    </WithSidebar>
  )
}
