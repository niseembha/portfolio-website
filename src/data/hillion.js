import title from '../../assets/hillion/web/title-screen.webp'
import titleSmall from '../../assets/hillion/web/title-screen-small.webp'
import field from '../../assets/hillion/web/field-north-renders.webp'
import vsi from '../../assets/hillion/web/vsi-renders.webp'
import walk from '../../assets/hillion/web/first-clue-walk.mp4'
import walkPoster from '../../assets/hillion/web/first-clue-walk.webp'
import clue from '../../assets/hillion/web/timed-clue.webp'
import yearbook from '../../assets/hillion/web/my-yearbook.webp'

export const hillion = {
  title: 'Hillion',
  caseStudyHref: '#/projects/hillion',
  playHref: 'https://hillion.app/',
  tagline: 'My high school, reimagined as a daily 3D mystery game.',
  summary: 'Every school day, players follow seven clues across a virtual Greenhill campus to identify a mystery senior.',
  stack: ['Three.js', 'JavaScript', 'WebGL2', 'Cloudflare Workers', 'D1', 'R2', 'Web Audio API'],
  media: { title, titleSmall, field, vsi, walk, walkPoster, clue, yearbook },
}

export const hillionAnalytics = {
  date: '2026-12-13',
  filters: 'All-time · All Editions · All Rules',
  metrics: [
    { value: '480', label: 'Unique players', scope: 'Distinct browser identities' },
    { value: '1,980', label: 'Games completed' },
    { value: '653', label: 'Archived games completed', scope: 'After entering via My Yearbook' },
    { value: '261', label: 'Returning players', scope: 'Active on at least two different days' },
  ],
}

export const campusStops = [
  'Brinkmann Field',
  'Phillips Athletic Entrance',
  'VSI / STEM + Innovation Center',
  'Briggs Clocktower',
  'Foote Quadrangle',
  'Fulton Upper School',
  'Marshall Performing Arts Center',
]
