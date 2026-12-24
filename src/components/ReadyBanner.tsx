import { ApplyLink } from 'components/ActionLink'
export default () => {
  return (
    <div className="custom">
      <div id="ready-apply-other" className="highlight">
        <div className="header bold float-left">
          Вже вирішив?
          <br />
          Подай заявку на вступ!
        </div>
        <div className="apply float-left">
          <ApplyLink />
        </div>
      </div>
    </div>
  )
}
