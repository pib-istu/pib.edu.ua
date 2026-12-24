import { ActionLink } from 'components/ActionLink'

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
          <ActionLink
            variant="wide"
            href="/entrant/apply"
            className="button-apply"
          >
            Подати заявку на вступ
          </ActionLink>
        </div>
      </div>
    </div>
  )
}
