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
          <div id="phocagallery-categories-detail">
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/32-news-2016-06-07">
                            <img
                              src={album20160607Cover}
                              alt="Чемпіонат з міні-футболу 2016"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/32-news-2016-06-07"
                      className="category"
                    >
                      Чемпіонат з міні-футболу 2016
                    </a>{' '}
                    <span className="small">(13)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/31-news-2016-05-19">
                            <img
                              src={album20160519Cover}
                              alt="Конференція 2016 «Актуальні проблеми розвитку сучасної науки»"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/31-news-2016-05-19"
                      className="category"
                    >
                      Конференція 2016 «Актуальні проблеми розвитку сучасної
                      науки»
                    </a>{' '}
                    <span className="small">(13)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/30-news-2013-09-02">
                            <img
                              src={album20130902Cover}
                              alt="День знань 2013"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/30-news-2013-09-02"
                      className="category"
                    >
                      День знань 2013
                    </a>{' '}
                    <span className="small">(4)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/29-news-2013-08-08">
                            <img
                              src={album20130808Cover}
                              alt="Чемпіонат світу з  підводного спорту 2013"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/29-news-2013-08-08"
                      className="category"
                    >
                      Чемпіонат світу з підводного спорту 2013
                    </a>{' '}
                    <span className="small">(9)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/28-archive-2012-03-21">
                            <img
                              src={album20120321Cover}
                              alt="Змагання з боулінгу 2012"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/28-archive-2012-03-21"
                      className="category"
                    >
                      Змагання з боулінгу 2012
                    </a>{' '}
                    <span className="small">(14)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/27-archive-2011-10-19">
                            <img
                              src={album20111019Cover}
                              alt="Які чарівні очі у казок! 2012"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/27-archive-2011-10-19"
                      className="category"
                    >
                      Які чарівні очі у казок! 2012
                    </a>{' '}
                    <span className="small">(19)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/26-archive-2011-10-07">
                            <img
                              src={album20111007Cover}
                              alt="День юриста 2011"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/26-archive-2011-10-07"
                      className="category"
                    >
                      День юриста 2011
                    </a>{' '}
                    <span className="small">(7)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/25-archive-2011-09-30">
                            <img
                              src={album20110930Cover}
                              alt="Екскурсія до Полтавського краєзнавчого музею 2011"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/25-archive-2011-09-30"
                      className="category"
                    >
                      Екскурсія до Полтавського краєзнавчого музею 2011
                    </a>{' '}
                    <span className="small">(10)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/24-archive-2011-09-14">
                            <img
                              src={album20110914Cover}
                              alt="Екскурсія до ботанічного саду ПДПУ ім. В.Г. Короленка 2011"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/24-archive-2011-09-14"
                      className="category"
                    >
                      Екскурсія до ботанічного саду ПДПУ ім. В.Г. Короленка 2011
                    </a>{' '}
                    <span className="small">(135)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/23-archive-2011-06-15">
                            <img
                              src={album20110615Cover}
                              alt="Вручення дипломів 2011"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/23-archive-2011-06-15"
                      className="category"
                    >
                      Вручення дипломів 2011
                    </a>{' '}
                    <span className="small">(86)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/22-archive-2010-12-07">
                            <img
                              src={album20101207Cover}
                              alt="Зустріч з отаманом 2010"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/22-archive-2010-12-07"
                      className="category"
                    >
                      Зустріч з отаманом 2010
                    </a>{' '}
                    <span className="small">(4)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/21-archive-2010-11-09">
                            <img
                              src={album20101109Cover}
                              alt="Благодійна акція-зустріч з дітьми-сиротами"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/21-archive-2010-11-09"
                      className="category"
                    >
                      Благодійна акція-зустріч з дітьми-сиротами
                    </a>{' '}
                    <span className="small">(19)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/20-archive-2010-10-12">
                            <img
                              src={album20101012Cover}
                              alt="Вручення дипломів 2010"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/20-archive-2010-10-12"
                      className="category"
                    >
                      Вручення дипломів 2010
                    </a>{' '}
                    <span className="small">(180)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/19-activists">
                            <img
                              src={activistsCover}
                              alt="Наші активісти"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/19-activists"
                      className="category"
                    >
                      Наші активісти
                    </a>{' '}
                    <span className="small">(42)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/18-archive-2010-07-14">
                            <img
                              src={album20100714Cover}
                              alt="День міста 2011"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/18-archive-2010-07-14"
                      className="category"
                    >
                      День міста 2011
                    </a>{' '}
                    <span className="small">(6)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/17-archive-2010-04-29">
                            <img
                              src={album20100429Cover}
                              alt="З вдячністю за подвиг 2011"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/17-archive-2010-04-29"
                      className="category"
                    >
                      З вдячністю за подвиг 2011
                    </a>{' '}
                    <span className="small">(17)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/16-archive-2010-03-03">
                            <img
                              src={album20100303Cover}
                              alt="Отакі ми розумні!"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/16-archive-2010-03-03"
                      className="category"
                    >
                      Отакі ми розумні!
                    </a>{' '}
                    <span className="small">(17)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/15-archive-2010-02-04">
                            <img
                              src={album20100204Cover}
                              alt="Пропагуємо здоровий спосіб життя"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/15-archive-2010-02-04"
                      className="category"
                    >
                      Пропагуємо здоровий спосіб життя
                    </a>{' '}
                    <span className="small">(7)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/14-archive-2010-01-01">
                            <img
                              src={album20100101Cover}
                              alt="Поїздка до Диканьки"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/14-archive-2010-01-01"
                      className="category"
                    >
                      Поїздка до Диканьки
                    </a>{' '}
                    <span className="small">(41)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/13-archive-spec-sob">
                            <img
                              src={albumSpecSobCover}
                              alt="Спеціалізація Безпека підприємницької діяльності"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/13-archive-spec-sob"
                      className="category"
                    >
                      Спеціалізація Безпека підприємницької діяльності
                    </a>{' '}
                    <span className="small">(38)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/12-beauty">
                            <img
                              src={beautyCover}
                              alt="Красуні ПІБ МНТУ"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/12-beauty"
                      className="category"
                    >
                      Красуні ПІБ МНТУ
                    </a>{' '}
                    <span className="small">(40)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/11-stud-life">
                            <img
                              src={studLifeCover}
                              alt="Студентське життя"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/11-stud-life"
                      className="category"
                    >
                      Студентське життя
                    </a>{' '}
                    <span className="small">(20)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/10-military">
                            <img
                              src={militaryCover}
                              alt="Навчання на військовій кафедрі"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/10-military"
                      className="category"
                    >
                      Навчання на військовій кафедрі
                    </a>{' '}
                    <span className="small">(12)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/9-stud-balls">
                            <img
                              src={studBallsCover}
                              alt="Студентські бали"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/9-stud-balls"
                      className="category"
                    >
                      Студентські бали
                    </a>{' '}
                    <span className="small">(72)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/8-archive-2009-09-22">
                            <img
                              src={album20090922Cover}
                              alt="День міста 2009"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/8-archive-2009-09-22"
                      className="category"
                    >
                      День міста 2009
                    </a>{' '}
                    <span className="small">(63)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/7-archive-2008-12-23">
                            <img
                              src={album20081223Cover}
                              alt="А так ми танцюємо :)"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/7-archive-2008-12-23"
                      className="category"
                    >
                      А так ми танцюємо :)
                    </a>{' '}
                    <span className="small">(28)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/6-sport-life">
                            <img
                              src={sportLifeCover}
                              alt="Спортивне життя"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/6-sport-life"
                      className="category"
                    >
                      Спортивне життя
                    </a>{' '}
                    <span className="small">(267)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/5-archive-2008-10-15">
                            <img
                              src={album20081015Cover}
                              alt="10-річний ювілей! Вручення дипломів 2009"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/5-archive-2008-10-15"
                      className="category"
                    >
                      10-річний ювілей! Вручення дипломів 2009
                    </a>{' '}
                    <span className="small">(192)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/4-archive-2008-03-21">
                            <img
                              src={album20080321Cover}
                              alt="Вручення дипломів 2008"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/4-archive-2008-03-21"
                      className="category"
                    >
                      Вручення дипломів 2008
                    </a>{' '}
                    <span className="small">(13)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pg-cats-box-float">
              <div className="pg-cat-img-detail small">
                <div className="pg-cat-img-detail-box">
                  <table
                    style={{ border: '0' }}
                    cellPadding={0}
                    cellSpacing={0}
                  >
                    <tbody>
                      <tr>
                        <td style={{ width: '139px', textAlign: 'center' }}>
                          <a href="/other/gallery/category/2-archive-2008-02-13">
                            <img
                              src={album20080213Cover}
                              alt="Свято юридичного факультету 2008"
                              style={{}}
                            />
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginRight: '5px', marginLeft: '159px' }}>
                  <div style={{ paddingTop: '5px' }}>
                    <a
                      href="/other/gallery/category/2-archive-2008-02-13"
                      className="category"
                    >
                      Свято юридичного факультету 2008
                    </a>{' '}
                    <span className="small">(28)</span>
                  </div>
                </div>
              </div>
            </div>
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
