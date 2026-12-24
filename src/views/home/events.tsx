// $prev_title: "ПІБ МНТУ - Полтавський інститут Бізнесу - Розклад подій"

import { BlogDate } from 'components/BlogDate'
import { WithSidebar } from 'components/WithSidebar'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <div className="blog_blog">
        <div id="page-header">
          <h1 className="text">Розклад подій </h1>
        </div>

        <div className="blog-item-header">
          <BlogDate>11.12.2013</BlogDate>
          <h2>
            {' '}
            <a href="/home/events/70-event-2013-12-11">
              Конференція на тему «Сучасні тенденції розвитку українського
              суспільства в ХXІ столітті: погляд молоді»
            </a>
          </h2>
          <div className="clear-both" />
        </div>
        <div className="blog-item-header">
          <BlogDate>28.10.2013</BlogDate>
          <h2>
            {' '}
            <a href="/home/events/71-event-2013-10-28">
              Тиждень іноземної мови
            </a>
          </h2>
          <div className="clear-both" />
        </div>
      </div>
    </WithSidebar>
  )
}
