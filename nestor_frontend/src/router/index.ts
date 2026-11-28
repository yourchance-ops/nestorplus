import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalized,
  type RouteRecordRaw,
} from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MainView from '@/views/MainView.vue'
import { telemetryService } from '@/services/telemetryService'
import { authService } from '@/services/auth'
import { digitalCourseRoutes } from './digitalCourses'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: HomeView,
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('../pages/HomePage.vue'),
      },
      {
        path: 'simulatory',
        name: 'Simulatory',
        component: () => import('../pages/SimulatorPreview.vue'),
      },
      {
        path: ':category/simulatory',
        name: 'SimulatorPreviewCategory',
        component: () => import('../pages/SimulatorPreviewCategory.vue'),
      },
    ],
  },
  {
    path: '/onboarding',
    component: null,
    children: [
      {
        path: '/login',
        name: 'OnboardingLogin',
        component: () => import('../pages/Onboarding/Login.vue'),
      },
      {
        path: '/register',
        name: 'OnboardingRegister',
        component: () => import('../pages/Onboarding/Register.vue'),
      },
      {
        path: '/zapomenute-heslo',
        name: 'ForgotPassword',
        component: () => import('../pages/Onboarding/ForgotPassword.vue'),
      },
      {
        path: '/obnoveni-hesla',
        name: 'ResetPassword',
        component: () => import('../pages/Onboarding/ResetPassword.vue'),
      },
    ],
  },
  {
    path: '/',
    component: MainView,
    children: [
      // Specific articles
      {
        path: '/zdravotni',
        name: 'Rozcestník zdraví',
        component: () => import('../pages/Health/Navigation.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/zdravotni/prevence',
        name: 'Rozcestník prevence',
        component: () => import('../pages/Health/Prevence/PrevenceNav.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/zdravotni/prevence/prohlidky-vyznam',
        name: 'ProhlidkyVyznam',
        component: () => import('../pages/Health/Prevence/ProhlidkyVyznam.vue'),
        meta: { title: 'Význam prohlídek', requiresAuth: true },
      },
      {
        path: '/zdravotni/prevence/prohlidky-praktik',
        name: 'ProhlidkyPraktik',
        component: () => import('../pages/Health/Prevence/ProhlidkaPraktik.vue'),
        meta: { title: 'Preventivní prohlídky u praktického lékaře', requiresAuth: true },
      },
      {
        path: '/zdravotni/prevence/pece-o-dolni-koncetiny',
        name: 'PeceODolniKoncetiny',
        component: () => import('../pages/Health/Prevence/PeceODolniKoncetiny.vue'),
        meta: { title: 'Péče o dolní končetiny', requiresAuth: true },
      },
      {
        path: '/zdravotni/prevence/aktivni-stari',
        name: 'AktivniStari',
        component: () => import('../pages/Health/Prevence/AktivniStari.vue'),
        meta: { title: 'Aktivní stáří a stárnutí', requiresAuth: true },
      },
      {
        path: '/zdravotni/prevence/dusevni-hygiena',
        name: 'DusevniHygiena',
        component: () => import('../pages/Health/Prevence/DusevniHygiena.vue'),
        meta: { title: 'Duševní hygiena a prevence stresu', requiresAuth: true },
      },
      {
        path: '/zdravotni/prevence/kviz',
        name: 'PrevenceKviz',
        component: () => import('../pages/Health/Prevence/PrevenceKviz.vue'),
        meta: { title: 'Jak jste na tom s prevencí?', requiresAuth: true },
      },
      {
        path: '/zdravotni/nejcastejsi-onemocneni',
        name: 'NejcastejsiOnemocneni',
        component: () =>
          import('../pages/Health/NejcastejsiOnemocneni/NejcastejsiOnemocneniNav.vue'),
        meta: { title: 'Nejčastější onemocnění', requiresAuth: true },
      },
      {
        path: '/zdravotni/nejcastejsi-onemocneni/kviz',
        name: 'NejcastejsiOnemocneniKviz',
        component: () => import('../pages/Health/NejcastejsiOnemocneni/Kviz.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/zdravotni/nejcastejsi-onemocneni/prevence-srdce',
        name: 'PrevenceSrdce',
        component: () => import('../pages/Health/NejcastejsiOnemocneni/PrevenceSrdce.vue'),
        meta: { title: 'Prevence srdečních onemocnění', requiresAuth: true },
      },
      {
        path: '/zdravotni/nejcastejsi-onemocneni/nadvaha-obezita',
        name: 'NadvahaObezita',
        component: () => import('../pages/Health/NejcastejsiOnemocneni/NadvahaObezita.vue'),
        meta: { title: 'Nadváha a obezita', requiresAuth: true },
      },
      {
        path: '/zdravotni/nejcastejsi-onemocneni/zacpa',
        name: 'Zacpa',
        component: () => import('../pages/Health/NejcastejsiOnemocneni/Zacpa.vue'),
        meta: { title: 'Zácpa', requiresAuth: true },
      },
      {
        path: '/zdravotni/nejcastejsi-onemocneni/bezpecne-uzivani-leku',
        name: 'BezpecneUzivaniLeku',
        component: () => import('../pages/Health/NejcastejsiOnemocneni/BezpecneUzivaniLeku.vue'),
        meta: { title: 'Bezpečné užívání léků', requiresAuth: true },
      },
      {
        path: '/zdravotni/vyziva',
        name: 'Rozcestník výživy',
        component: () => import('../pages/Health/Vyziva/VyzivaNav.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/zdravotni/vyziva/zelenina-ovoce',
        name: 'VyzivaZeleninaOvoce',
        component: () => import('../pages/Health/Vyziva/ZeleninaOvoce.vue'),
        meta: { title: 'Zelenina a ovoce', requiresAuth: true },
      },
      {
        path: '/zdravotni/vyziva/pitny-rezim',
        name: 'VyzivaPitnyRezim',
        component: () => import('../pages/Health/Vyziva/PitnyRezim.vue'),
        meta: { title: 'Pitný režim', requiresAuth: true },
      },
      {
        path: '/zdravotni/vyziva/bilkoviny',
        name: 'VyzivaBilkoviny',
        component: () => import('../pages/Health/Vyziva/Bilkoviny.vue'),
        meta: { title: 'Bílkoviny', requiresAuth: true },
      },
      {
        path: '/zdravotni/vyziva/pecivo-vlaknina',
        name: 'VyzivaPecivoVlaknina',
        component: () => import('../pages/Health/Vyziva/PecivoAVlaknina.vue'),
        meta: { title: 'Pečivo a vláknina', requiresAuth: true },
      },
      {
        path: '/zdravotni/vyziva/tuky-orechy-seminka',
        name: 'VyzivaTukyOrechySeminka',
        component: () => import('../pages/Health/Vyziva/TukyOrechySeminka.vue'),
        meta: { title: 'Tuky, ořechy a semínka', requiresAuth: true },
      },
      {
        path: '/zdravotni/vyziva/masne-vyrobky',
        name: 'VyzivaMasneVyrobky',
        component: () => import('../pages/Health/Vyziva/MasneVyrobky.vue'),
        meta: { title: 'Masné výrobky', requiresAuth: true },
      },
      {
        path: '/zdravotni/vyziva/vitaminy-mikroziviny',
        name: 'VyzivaVitaminyMikroziviny',
        component: () => import('../pages/Health/Vyziva/VitaminyMikroziviny.vue'),
        meta: { title: 'Vitamíny a mikroživiny', requiresAuth: true },
      },
      {
        path: '/zdravotni/pohyb',
        name: 'Pohyb',
        component: () => import('../pages/Health/Pohyb.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/zdravotni/zdravotne-socialni-sluzby',
        name: 'SocialniSluzby',
        component: () => import('../pages/Health/SocialniSluzby/SocialniSluzbyNav.vue'),
        meta: { title: 'Zdravotně sociální služby', requiresAuth: true },
      },
      {
        path: '/zdravotni/zdravotne-socialni-sluzby/pece-doma',
        name: 'PeceDoma',
        component: () => import('../pages/Health/SocialniSluzby/PeceDoma.vue'),
        meta: { title: ' Péče, která Vám pomáhá zůstat doma ', requiresAuth: true },
      },
      {
        path: '/zdravotni/zdravotne-socialni-sluzby/podpurna-ulevova-pece',
        name: 'PodpurnaAUlevovaPece',
        component: () => import('../pages/Health/SocialniSluzby/PodpurnaAUlevovaPece.vue'),
        meta: { title: 'Podpůrná a úlevová péče při vážném onemocnění', requiresAuth: true },
      },
      {
        path: '/zdravotni/zdravotne-socialni-sluzby/system-podpory-senioru',
        name: 'SystemPodporySenioru',
        component: () => import('../pages/Health/SocialniSluzby/SystemPodporySenioru.vue'),
        meta: { title: 'Systém podpory seniorů', requiresAuth: true },
      },
      {
        path: '/zdravotni/prvni-pomoc',
        name: 'PrvniPomoc',
        component: () => import('../pages/Health/PrvniPomoc/PrvniPomocNav.vue'),
        meta: { title: 'První pomoc', requiresAuth: true },
      },
      {
        path: '/zdravotni/prvni-pomoc/zakladni-informace',
        name: 'PrvniPomocZakladniInformace',
        component: () => import('../pages/Health/PrvniPomoc/ZakladniInformace.vue'),
        meta: { title: 'Základní informace o první pomoci', requiresAuth: true },
      },
      {
        path: '/zdravotni/prvni-pomoc/uraz-elektrickym-proudem',
        name: 'PrvniPomocUrazElektrickymProudem',
        component: () => import('../pages/Health/PrvniPomoc/UrazElektrickymProudem.vue'),
        meta: { title: 'Úraz elektrickým proudem', requiresAuth: true },
      },
      {
        path: '/zdravotni/prvni-pomoc/popaleniny-a-omrzliny',
        name: 'PrvniPomocPopaleninyOmrzliny',
        component: () => import('../pages/Health/PrvniPomoc/PopaleninyOmrzliny.vue'),
        meta: { title: 'Popáleniny a omrzliny', requiresAuth: true },
      },
      {
        path: '/zdravotni/prvni-pomoc/zlomeniny',
        name: 'PrvniPomocZlomeniny',
        component: () => import('../pages/Health/PrvniPomoc/Zlomeniny.vue'),
        meta: { title: 'Zlomeniny', requiresAuth: true },
      },
      {
        path: '/zdravotni/prvni-pomoc/otravy',
        name: 'PrvniPomocOtravy',
        component: () => import('../pages/Health/PrvniPomoc/Otravy.vue'),
        meta: { title: 'Otravy', requiresAuth: true },
      },
      {
        path: '/zdravotni/prvni-pomoc/kpr',
        name: 'PrvniPomocKpr',
        component: () => import('../pages/Health/PrvniPomoc/Kpr.vue'),
        meta: { title: 'Kardiopulmonální resuscitace', requiresAuth: true },
      },

      {
        path: '/financni',
        name: 'Finance',
        component: () => import('../pages/Finance/Navigation.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/zaklady',
        name: 'Základy financí',
        component: () => import('../pages/Finance/Zaklady.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/zaklady/test',
        name: 'FinanceZakladyTest',
        component: () => import('../pages/Finance/ZakladyTest.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/planovani',
        name: 'Plánování financí',
        component: () => import('../pages/Finance/Planovani.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/planovani/test',
        name: 'FinancePlanovaniTest',
        component: () => import('../pages/Finance/PlanovaniTest.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/uverove-produkty',
        name: 'FinanceUver',
        component: () => import('../pages/Finance/Uver.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/uverove-produkty/test',
        name: 'FinanceUverTest',
        component: () => import('../pages/Finance/UverTest.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/online',
        name: 'Finance online',
        component: () => import('../pages/Finance/Komunikace.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/online/test',
        name: 'FinanceOnlineTest',
        component: () => import('../pages/Finance/KomunikaceTest.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/bezpecnost',
        name: 'FinanceBezpecnost',
        component: () => import('../pages/Finance/Bezpecnost.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/bezpecnost/test',
        name: 'FinanceBezpecnostTest',
        component: () => import('../pages/Finance/BezpecnostTest.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/investice',
        name: 'FinanceInvestive',
        component: () => import('../pages/Finance/Investice.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/investice/test',
        name: 'FinanceInvesticeTest',
        component: () => import('../pages/Finance/InvesticeTest.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/krizove-situace',
        name: 'FinanceKrizoveSituace',
        component: () => import('../pages/Finance/KrizoveSituace.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/financni/krizove-situace/test',
        name: 'FinanceKrizoveSituaceTest',
        component: () => import('../pages/Finance/KrizoveSituaceTest.vue'),
        meta: { requiresAuth: true },
      },

      {
        path: '/digitalni',
        name: 'Rozcestník digisvěta',
        component: () => import('../pages/Digital/Navigation.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/digitalni/kviz',
        name: 'DigitalKviz',
        component: () => import('../pages/Digital/VstupniKviz.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/digitalni/slovnik-pojmu',
        name: 'Slovník pojmů',
        component: () => import('../pages/Digital/Dictionary.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/digitalni/desatero',
        name: 'Digitální desatero',
        component: () => import('../pages/Digital/Desatero.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/digitalni/digcomp',
        name: 'Digcomp',
        component: () => import('../pages/Digital/Digcomp.vue'),
        meta: { title: 'Jak na počítače a internet', requiresAuth: true },
      },
      ...digitalCourseRoutes,
      {
        path: '/digitalni/online-nakupy',
        name: 'OnlineNakupy',
        component: () => import('../pages/Digital/OnlineNakupy.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/digitalni/kontakt',
        name: 'OnlineKontakt',
        component: () => import('../pages/Digital/Kontakt.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/digitalni/digisvet-efekt',
        name: 'DigisvetEfekt',
        component: () => import('../pages/Digital/DigisvetEfekt.vue'),
        meta: { requiresAuth: true },
      },

      {
        path: '/socialni',
        name: 'Sociální gramotnost',
        component: () => import('../pages/Social/Navigation.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/socialni/asertivita',
        name: 'Asertivita',
        component: () => import('../pages/Social/Asertivita.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/socialni/caste-chyby',
        name: 'CasteChyby',
        component: () => import('../pages/Social/CasteChyby.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/socialni/konfliktni-situace',
        name: 'KonfliktniSituace',
        component: () => import('../pages/Social/KonfliktniSituace.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/socialni/manipulace',
        name: 'Manipulace',
        component: () => import('../pages/Social/Manipulace.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/socialni/napeti-a-stres',
        name: 'NapetiAStres',
        component: () => import('../pages/Social/NapetiAStres.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/socialni/pravidla-komunikace',
        name: 'PravidlaKomunikace',
        component: () => import('../pages/Social/PravidlaKomunikace.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/socialni/reseni-stiznosti-a-namitek',
        name: 'ReseniStiznostiANamitek',
        component: () => import('../pages/Social/ReseniStiznostiANamitek.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/socialni/ruzne-socialni-situace',
        name: 'RuzneSocialniSituace',
        component: () => import('../pages/Social/RuzneSocialniSituace.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/socialni/socialni-a-emocni-inteligence',
        name: 'SocialniAEmocniInteligence',
        component: () => import('../pages/Social/SocialniAEmocniInteligence.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/socialni/well-being',
        name: 'WellBeing',
        component: () => import('../pages/Social/WellBeing.vue'),
        meta: { requiresAuth: true },
      },

      // Misc
      {
        path: '/abeceda',
        name: 'Alphabet',
        component: () => import('../pages/Alphabet.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/abeceda/pexeso',
        name: 'Pexeso',
        component: () => import('../pages/Pexeso.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/poslani-projektu',
        name: 'PoslaniProjektu',
        component: () => import('../pages/TopBar/PoslaniProjektu.vue'),
      },
      {
        path: '/ochrana-osobnich-udaju',
        name: 'OchranaUdaju',
        component: () => import('../pages/TopBar/OchranaUdaju.vue'),
      },
      {
        path: '/nas-tym',
        name: 'NasTym',
        component: () => import('../pages/TopBar/NasTym.vue'),
      },
      {
        path: '/nas-tym/jcu',
        name: 'NasTymJCU',
        redirect: '/nas-tym',
      },
      {
        path: '/nas-tym/yourchance',
        name: 'NasTymYourchance',
        redirect: '/nas-tym',
      },
      {
        path: '/nas-tym/ledax',
        name: 'NasTymLedax',
        component: () => import('../pages/TopBar/NasTymGarant.vue'),
      },
      {
        path: '/vystupy/publikace',
        name: 'Publikace',
        component: () => import('../pages/TopBar/PublikacniVystupy.vue'),
      },
      {
        path: '/vystupy/konference',
        name: 'Koference',
        component: () => import('../pages/TopBar/KonferencniVystupy.vue'),
      },
      {
        path: '/vystupy/veda-a-vyzkum',
        name: 'ResearchData',
        component: () => import('../pages/TopBar/ResearchData.vue'),
        beforeEnter: () => {
          if (!authService.isLoggedIn()) {
            return { name: 'OnboardingLogin', query: { from: 'research' } }
          }
        },
      },
      {
        path: '/pracovni-listy',
        name: 'PracovniListy',
        component: () => import('../pages/TopBar/PracovniListy.vue'),
      },
      {
        path: '/zeptejte-se-odbornika',
        name: 'ExpertQuestion',
        component: () => import('../pages/TopBar/ExpertQuestion.vue'),
      },
      {
        path: '/intro-kviz',
        name: 'IntroKviz',
        component: () => import('../pages/IntroKviz.vue'),
        meta: { requiresAuth: true },
      },
      // Education pages are kept for possible reactivation.
      // {
      //   path: '/vzdelavaci-akce',
      //   name: 'VzdelavaciAkce',
      //   component: () => import('../pages/TopBar/VzdelavaciAkce.vue'),
      // },
      // {
      //   path: '/webinare',
      //   name: 'Webinare',
      //   component: () => import('../pages/TopBar/Webinare.vue'),
      // },
      {
        path: '/profil',
        name: 'Profil',
        component: () => import('../pages/Profile.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/:catchAll(.*)*',
        component: () => import('../pages/NotFound.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
  scrollBehavior: function (to) {
    if (to.hash && to.name !== 'ResetPassword') {
      return {
        selector: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0, left: 0 } // Go to the top of the page if no hash
  },
})

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth || authService.isAnonymous()) return
  if (!authService.isLoggedIn()) return '/'
  if (to.name === 'IntroKviz' || to.name === 'Profil') return

  const completed = await authService.fetchEntryTestStatus()
  if (!authService.isLoggedIn()) return false
  if (completed === false) return { name: 'IntroKviz', query: { required: '1' } }
})

router.afterEach((to: RouteLocationNormalized) => {
  // Recovery links contain credentials. Never send them to analytics, even for logged-in users.
  if (to.name === 'ResetPassword' || to.name === 'ForgotPassword') return
  telemetryService.sendEvent('pageNavigation', { pageName: to.fullPath })
})

export default router
