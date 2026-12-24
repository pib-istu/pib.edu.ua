// Behaviour of components in the browser. Every page loads all modules, so each checks that its elements exist.
// An error in one module stops the modules after it.
import 'components/Schedule.client'
import 'components/layout/HeaderPseudo.client'
import 'components/home/FrontTeaser.client'
import 'components/home/FrontOpinions.client'
import 'components/admission/EntranceChoices.client'
import 'components/admission/EntranceDetails.client'
import 'components/layout/Footer.client'

// Has to stay last: without it, `pages/[...path].astro` decides that the script is broken and shows closed content
document.documentElement.dataset.hasClientScript = ''
