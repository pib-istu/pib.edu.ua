import { ApplyLink } from 'components/ActionLink'
export default () => {
  return (
    <div className="other-wrapper">
      <div id="ready-apply" className="highlight">
        <div className="header bold float-left">
          Вже вирішив?
          <br />
          Подай заявку на вступ в режимі онлайн!
        </div>
        <div className="apply float-left">
          <ApplyLink />
        </div>
      </div>
    </div>
  )
}
