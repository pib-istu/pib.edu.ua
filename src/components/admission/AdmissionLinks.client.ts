import { choices } from './AdmissionChoices.client'
import { details } from './AdmissionDetails.client'

/** The browser can't scroll to a target inside of closed content, so it has to open first */
const openTarget = () => {
  const target = document.getElementById(location.hash.slice(1))
  const targetChoice = choices.find(({ content }) => content.contains(target))

  if (!target || !targetChoice) return

  // At once, because the target would move while they slide
  choices.forEach((choice) => choice.setOpen(choice === targetChoice))
  details
    .filter(({ content }) => content.contains(target))
    .forEach((item) => item.setOpen(true))

  target.scrollIntoView()
}

openTarget()
window.addEventListener('hashchange', openTarget)
