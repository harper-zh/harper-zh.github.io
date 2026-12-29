import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { projects } from '@/data/projects'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...['design', 'projects', 'sketch'].map(id => ({ path: '/' + id, redirect: '/#' + id })),
    { path: '/', name: 'home', component: HomeView, meta: { title: 'Yuan Zhang — Human–Computer Interaction' } },
    { path: '/projects/semantic-reading', component: () => import('@/components/SemanticReading.vue'), meta: { title: 'Semantic Reading for Zotero — Yuan Zhang' } },
    { path: '/projects/:slug', name: 'project', component: () => import('@/components/ResearchDetail.vue') },
    { path: '/research-interests', redirect: '/#research-interests' },
    { path: '/cv', component: () => import('@/components/CvView.vue'), meta: { title: 'CV — Yuan Zhang' } },
    { path: '/research', redirect: '/projects' },
    { path: '/research/:id', redirect: to => /^\d$/.test(to.params.id) && projects[Number(to.params.id)] ? '/projects/' + projects[Number(to.params.id)].slug : '/projects' },
    { path: '/dev', redirect: '/projects' },
    { path: '/:pathMatch(.*)*', redirect: '/projects' },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash && document.getElementById(to.hash.slice(1))) {
      const smooth = from.path === '/' && from.matched.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return { el: to.hash, top: document.querySelector('.site-header').offsetHeight, behavior: smooth ? 'smooth' : 'instant' }
    }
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
