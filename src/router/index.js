import { createRouter, createWebHistory } from 'vue-router'
import AboutMe from '@/components/AboutMe.vue'
import Research from '@/components/Research.vue'
import ResearchDetail from '@/components/ResearchDetail.vue'
import CvView from '@/components/CvView.vue'
import { projects } from '@/data/projects'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/design', component: () => import('@/components/DesignArchive.vue'), meta: { title: 'Design archive — Yuan Zhang' } },
    { path: '/', name: 'home', component: AboutMe, meta: { title: 'Yuan Zhang — Human–Computer Interaction' } },
    { path: '/projects', name: 'projects', component: Research, meta: { title: 'Projects and Publications — Yuan Zhang' } },
    { path: '/projects/:slug', name: 'project', component: ResearchDetail },
    { path: '/research-interests', redirect: '/#research-interests' },
    { path: '/cv', component: CvView, meta: { title: 'CV — Yuan Zhang' } },
    { path: '/research', redirect: '/projects' },
    { path: '/research/:id', redirect: to => /^\d$/.test(to.params.id) && projects[Number(to.params.id)] ? '/projects/' + projects[Number(to.params.id)].slug : '/projects' },
    { path: '/dev', redirect: '/projects' },
    { path: '/:pathMatch(.*)*', redirect: '/projects' },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
})
router.beforeEach(to => {
  if (to.name === 'project' && !projects.some(project => project.slug === to.params.slug)) return '/projects'
})
const description = document.querySelector('meta[name="description"]')
const defaultDescription = description.dataset.default || description.content
router.afterEach(to => {
  const project = projects.find(project => project.slug === to.params.slug)
  document.title = project ? project.title + ' — Yuan Zhang' : to.meta.title || 'Yuan Zhang'
  document.querySelector('meta[property="og:title"]').content = document.title
  description.content = project?.description || defaultDescription
  document.querySelector('meta[property="og:description"]').content = description.content
})
export default router
