// Behaviour of components in the browser. Every page loads all modules, so each checks that its elements exist.
// An error in one module stops the modules after it.
import 'components/Schedule.client'
import 'components/HeaderPseudo.client'
import 'components/FrontTeaser.client'
import 'components/FrontOpinions.client'
import 'components/entrant/entrance/EntranceChoices.client'
import 'components/entrant/entrance/EntranceDetails.client'
import 'components/Footer.client'

// Has to stay last: without it, `pages/[...path].astro` decides that the script is broken and shows closed content
document.documentElement.dataset.hasClientScript = ''
