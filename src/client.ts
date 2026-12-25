// Behaviour of components in the browser. Every page except 404 loads all modules, so each checks that its elements exist.
// An error in one module stops the modules after it.
import 'components/Schedule.client'
import 'components/layout/TopBar.client'
import 'components/home/HomeTeaserSlider.client'
import 'components/Opinion.client'
import 'components/home/HomeOpinions.client'
import 'components/admission/AdmissionChoices.client'
import 'components/admission/AdmissionDetails.client'
import 'components/admission/AdmissionLinks.client'
import 'components/layout/Footer.client'
import 'components/layout/Nav.client'

// Has to stay last: without it, `pages/[...path].astro` decides that the script is broken and shows closed content
document.documentElement.dataset.hasClientScript = ''
