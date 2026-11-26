<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import PointQuiz from '@/components/PointQuiz.vue'
import PgnGraph, { type PgnGraphDatum } from '@/components/PgnGraph.vue'
import { minIndex, maxIndex } from '@/arrayUtil'
import {
  type QuizPointQuestion,
  NestorCategories,
  QuizPointAnswer,
  getArticleCategoryBySlug,
  getCategoryDisplayName,
  getColor,
} from '@/models/models'
import { faCircleCheck, faTriangleExclamation, faPlay } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { computed, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import type { LikertQuestion } from '@/services/entryTestService'
import { authService } from '@/services/auth'

const route = useRoute()
const step = ref(0)
const points = ref([20, 10, 20, 30]) // This has prefilled values for quick demo, they get overwritten anyways
const resultText = ref(['', '', '', ''])
const allQuestionPoints = ref<number[][]>([[], [], [], []])
const isGuest = authService.isAnonymous()
const entryTestStatus = ref<boolean | null>(null)
const checkingStatus = ref(!isGuest)
const isRequired = computed(() => route.query.required === '1' && entryTestStatus.value === false)
const saveStatus = ref<'saving' | 'saved' | 'failed' | null>(null)
const canContinue = computed(() => isGuest || saveStatus.value === 'saved')

async function checkStatus() {
  checkingStatus.value = true
  entryTestStatus.value = await authService.fetchEntryTestStatus()
  checkingStatus.value = false
}

onMounted(() => {
  if (!isGuest) void checkStatus()
})

const categories = [
  NestorCategories.DIGITAL,
  NestorCategories.FINANCE,
  NestorCategories.SOCIAL,
  NestorCategories.HEALTH,
]
const names = categories.map(getCategoryDisplayName)
const pointsMax = [36, 36, 36, 36]
const graphColors = ['#009ABC', '#D49900', '#54A106', '#e64082']
const graphData = computed<PgnGraphDatum[]>(() =>
  points.value.map((p, i) => ({
    label: names[i]!,
    value: p,
    max: pointsMax[i]!,
    color: graphColors[i]!,
  })),
)

const sortedCards = computed(() =>
  points.value
    .map((p, i) => ({
      points: p,
      category: categories[i]!,
      title: names[i]!,
      route: `/${categories[i]!}`,
      color: getArticleCategoryBySlug(categories[i])?.color,
      text: resultText.value[i]!,
    }))
    .sort((a, b) => a.points - b.points),
)

function advance(questionare: number, result: number[]) {
  const total = result.reduce((s, a) => s + a, 0)
  points.value[questionare] = total
  allQuestionPoints.value[questionare] = result
  step.value++

  if (questionare == 0) resultText.value[0] = getScoreText(digitalResults, total)
  if (questionare == 1) resultText.value[1] = getScoreText(financialReults, total)
  if (questionare == 2) resultText.value[2] = getScoreText(socialResults, total)
  if (questionare == 3) {
    resultText.value[3] = getScoreText(healthResults, total)
    if (!isGuest) void submitEntryTest()
  }
}

async function submitEntryTest() {
  if (saveStatus.value === 'saving' || saveStatus.value === 'saved') return
  saveStatus.value = 'saving'

  const [dg, fg, sg, zg] = allQuestionPoints.value
  const toQuestions = (
    points: number[] | undefined,
    questions: QuizPointQuestion[],
  ): LikertQuestion[] =>
    (points ?? []).map((p, i) => ({ question: questions[i]?.question ?? '', points: p }))

  try {
    await authService.submitEntryTest({
      dgQuestions: toQuestions(dg, digitalQuestions),
      fgQuestions: toQuestions(fg, financialQuestion),
      sgQuestions: toQuestions(sg, socialQuestion),
      zgQuestions: toQuestions(zg, healthQuestion),
    })
    saveStatus.value = 'saved'
  } catch {
    saveStatus.value = 'failed'
  }
}

function getScoreText(texts: { text: string; points: number }[], points: number): string {
  for (const element of texts) {
    if (points >= element.points) return element.text
  }

  return ''
}

const digitalAnwser: QuizPointAnswer[] = [
  {
    points: 0,
    text: 'Nevím, jak to bez pomoci udělat.',
  },
  {
    points: 1,
    text: 'S pomocí to zvládnu.',
  },
  {
    points: 2,
    text: 'Zvládnu to sám/a, to umím.',
  },
  {
    points: 3,
    text: 'Zvládnu to s jistotou, v případě potřeby mohu poradit a pomoct ostatním.',
  },
]

const digitalQuestions: QuizPointQuestion[] = [
  {
    question:
      'Jak dobře rozumíte tomu, jak na internetu vyhledat potřebnou informaci (například jízdní řád, informaci o léku nebo o úřadu) pomocí vyhledávače jako „Seznam“ nebo „Google“?',
    answers: digitalAnwser,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak posoudit, zda je nalezená informace na internetu důvěryhodná (například podle toho, kdo ji zveřejnil - úřad, nemocnice, známá organizace apod.)?',
    answers: digitalAnwser,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak používat e mail - přečíst si ho, odpovědět na něj a případně připojit přílohu (například fotografii nebo dokument)?',
    answers: digitalAnwser,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak používat chat nebo videohovor (například WhatsApp, Messenger, Skype, Zoom) pro kontakt s rodinou, přáteli nebo lékařem?',
    answers: digitalAnwser,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak napsat krátký text v počítači nebo v mobilu (například dopis, poznámku, nákupní seznam) a uložit si ho tak, abyste ho později znovu našel/a?',
    answers: digitalAnwser,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak upravit jednoduchý digitální obsah - například oříznout fotografii, otočit ji, přidat popisek nebo změnit velikost písma v textu?',
    answers: digitalAnwser,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak si zvolit a používat bezpečné heslo (například aby nebylo příliš jednoduché a nebylo stejné pro všechny služby)?',
    answers: digitalAnwser,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak rozpoznat podezřelé zprávy nebo e maily (například když někdo žádá o peníze, hesla nebo osobní údaje) a jak na ně nereagovat?',
    answers: digitalAnwser,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak postupovat při běžném problému s počítačem nebo telefonem (například něco nefunguje) - zkusit restart, zkontrolovat připojení k internetu apod.?',
    answers: digitalAnwser,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak si najít návod nebo požádat o pomoc, když chcete udělat něco nového v digitálním prostředí (například objednat lístky nebo zaplatit složenku on line)?',
    answers: digitalAnwser,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak základně ovládat zařízení, které používáte (mobil, tablet, počítač) - zapnout, vypnout, připojit nabíječku, připojit se k internetu přes Wi Fi nebo data?',
    answers: digitalAnwser,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak si nainstalovat nebo aktualizovat běžnou aplikaci (například bankovní, dopravní nebo lékařskou aplikaci), případně jak si s tím bezpečně nechat pomoci?',
    answers: digitalAnwser,
  },
]

const financialQuestion: QuizPointQuestion[] = [
  {
    question:
      'Dokázal/a byste si sám/a sestavit jednoduchý rodinný rozpočet – přehled příjmů a výdajů – a podle něj hospodařit?',
    answers: digitalAnwser,
  },
  {
    question:
      'Zvládnete samostatně nakoupit zboží přes internet, bezpečně zaplatit a zkontrolovat, zda zásilka dorazila správně?',
    answers: digitalAnwser,
  },
  {
    question:
      'Poznáte, když se vás obchodník nebo prodejce snaží přesvědčit k něčemu, co není ve vašem zájmu? Víte, jak se v takové situaci zachovat?',
    answers: digitalAnwser,
  },
  {
    question:
      'Víte, jak si postupně odkládat finanční rezervu pro nečekané výdaje a kde ji bezpečně uchovávat?',
    answers: digitalAnwser,
  },
  {
    question:
      'Zorientujete se v nabídce spořicích nebo investičních produktů (spořicí účet, stavební spoření, fondy) a dokážete si vybrat ten vhodný?',
    answers: digitalAnwser,
  },
  {
    question:
      'Dovedete posoudit, jestli se vám vyplatí vzít si půjčku nebo úvěr, porovnat podmínky různých nabídek a odhalit skrytá rizika?',
    answers: digitalAnwser,
  },
  {
    question:
      'Dokážete vysvětlit, v čem se liší kreditní karta od debetní, a víte, kdy a jak každou z nich správně použít?',
    answers: digitalAnwser,
  },
  {
    question:
      'Zvládnete samostatně přihlásit se do internetového bankovnictví, provést platbu a zkontrolovat pohyby na účtu?',
    answers: digitalAnwser,
  },
  {
    question:
      'Víte, jak chránit svůj PIN a přihlašovací údaje k bankovnímu účtu tak, aby se k nim nedostal nikdo cizí?',
    answers: digitalAnwser,
  },
  {
    question:
      'Poznáte podvodnou zprávu, e-mail nebo nabídku, která se snaží vylákat vaše peníze nebo osobní údaje? Víte, jak reagovat?',
    answers: digitalAnwser,
  },
  {
    question:
      'Dovedete si přečíst a porozumět smlouvě o finančním produktu nebo službě – například smlouvě o půjčce, pojistce nebo předplatném – a odhalit v ní nevýhodné nebo skryté podmínky?',
    answers: digitalAnwser,
  },
  {
    question:
      'Víte, jaká máte práva jako spotřebitel – například jak reklamovat vadné zboží, jak odstoupit od smlouvy uzavřené přes internet nebo kde hledat pomoc při sporu s obchodníkem?',
    answers: digitalAnwser,
  },
]

const socialQuestion: QuizPointQuestion[] = [
  {
    question:
      'Zvládnete požádat druhého člověka o pomoc – říci jasně, co potřebujete, aniž byste se za to styděl/a nebo to dlouho odkládal/a?',
    answers: digitalAnwser,
  },
  {
    question:
      'Dovedete druhého vyslechnout do konce bez toho, abyste ho přerušili, a dát mu najevo, že mu skutečně rozumíte?',
    answers: digitalAnwser,
  },
  {
    question:
      'Umíte pojmenovat, co cítíte nebo co potřebujete, a sdělit to druhé osobě tak, aby to pochopila bez nedorozumění?',
    answers: digitalAnwser,
  },
  {
    question:
      'Když dojde ke sporu, dokážete hledat řešení, které bude přijatelné pro obě strany, místo abyste trvali jen na svém?',
    answers: digitalAnwser,
  },
  {
    question:
      'Víte, jak si udržovat vztahy s blízkými lidmi tak, aby vás v těžkých chvílích měl kdo podpořit?',
    answers: digitalAnwser,
  },
  {
    question:
      'Cítíte se jistě při jednání na úřadě, u lékaře, v obchodě nebo při využívání veřejné dopravy – víte, jak se v těchto situacích chovat a čeho se domáhat?',
    answers: digitalAnwser,
  },
  {
    question:
      'Dokážete rozpoznat, když se vás někdo snaží ovládat nebo manipulovat, a víte, jak se v takové situaci zachovat a bránit?',
    answers: digitalAnwser,
  },
  {
    question:
      'Víte, jak se zapojit do skupinové nebo komunitní aktivity – jak přijít, jak přispět a jak s ostatními spolupracovat?',
    answers: digitalAnwser,
  },
  {
    question:
      'Dovedete pracovat v týmu nebo skupině s lidmi, kteří mají jiné názory, zvyky nebo hodnoty než vy?',
    answers: digitalAnwser,
  },
  {
    question:
      'Umíte si v každodenním životě nastavit hranice ve vztazích – říci „ne“, vymezit si soukromí a udržet je i tehdy, když to druhý nechce respektovat?',
    answers: digitalAnwser,
  },
  {
    question:
      'Dovedete si obstarat potřebné sociální služby nebo dávky – víte, kde hledat informace, jak podat žádost a jak se zorientovat v systému sociální podpory?',
    answers: digitalAnwser,
  },
  {
    question:
      'Zvládnete se samostatně domluvit s úřadem, lékařem nebo institucí písemně – napsat žádost, stížnost nebo dotaz tak, aby byl srozumitelný a věcný?',
    answers: digitalAnwser,
  },
]

const healthQuestion: QuizPointQuestion[] = [
  {
    question:
      'Zvládnete si pro každý den sestavit jídelníček tak, aby obsahoval alespoň 1 kus ovoce a 2 porce zeleniny?',
    answers: digitalAnwser,
  },
  {
    question:
      'Zvládnete při výběru potravin odlišit potraviny méně průmyslově zpracované (tj. ty, které obsahují jednu složku nebo minimum přidaných látek) od potravin vysoce průmyslově zpracovaných?',
    answers: digitalAnwser,
  },
  {
    question:
      'Zvládnete zvolit vhodný tuk (např. máslo, sádlo, rostlinný olej) pro přípravu pokrmů (resp. pro vaření, smažení, pečení, pro přípravu pokrmů za studena)?',
    answers: digitalAnwser,
  },
  {
    question:
      'Dokážete si v průběhu dne zajistit si dostatečný příjem vhodných tekutin, který odpovídá stavu a potřebám Vašeho organismu?',
    answers: digitalAnwser,
  },
  {
    question:
      'Víte, jak zanechat užívání tabáku nebo jak chránit sebe i své okolí před škodlivými účinky tabákového kouře?',
    answers: digitalAnwser,
  },
  {
    question:
      'Zvládnete do svého denního programu zařadit vhodné pohybové aktivity, které odpovídají Vašemu zdravotnímu stavu – i v případě, že je Váš den nabitý nebo počasí není ideální?',
    answers: digitalAnwser,
  },
  {
    question: 'Víte, jak si udržet přiměřenou tělesnou hmotnost?',
    answers: digitalAnwser,
  },
  {
    question:
      'Zvládnete si nastavit spánkový režim tak, aby se Vám dobře usínalo i vstávalo, nic Vás v průběhu spánku nerušilo a po probuzení jste se cítil/a odpočatý/á?',
    answers: digitalAnwser,
  },
  {
    question: 'Zvládnete poskytnout první pomoc v případě úrazu spojeného s krvácením?',
    answers: digitalAnwser,
  },
  {
    question: 'Zvládnete poskytnout první pomoc v případě, že naleznete člověka v bezvědomí?',
    answers: digitalAnwser,
  },
  {
    question: 'Zvládáte dodržovat režimová opatření spojená s prevencí nádorových onemocnění?',
    answers: digitalAnwser,
  },
  {
    question:
      'Zvládáte dodržovat režimová opatření spojená s prevencí kardiovaskulárních onemocnění?',
    answers: digitalAnwser,
  },
]

const socialResults = [
  {
    points: 21,
    text: 'Jste sociálně velmi gramotný/á, dobře zvládáte komunikaci, vztahy i sociální situace. Tyto dovednosti můžete využít k podpoře a pomoci ostatním, kteří v této oblasti tak silní nejsou.',
  },
  {
    points: 16,
    text: 'Vaše sociální dovednosti jsou na dobré úrovni. Máte dobrý základ a pravděpodobně se vám daří v komunikaci i ve vztazích. Pokračujte ve zlepšování.',
  },
  {
    points: 6,
    text: 'Je vhodné věnovat pozornost některým oblastem vaší sociální gramotnosti. Několik změn a nácviků komunikace může výrazně zlepšit vaše vztahy i životní pohodu',
  },
  {
    points: 0,
    text: 'Máte vážné obtíže v oblasti sociálních dovedností. Doporučuje se začít pracovat na základních komunikačních a vztahových dovednostech. Zlepšení může významně ovlivnit vaši kvalitu života i mezilidské vztahy.',
  },
]

const healthResults = [
  {
    points: 21,
    text: 'Vedete zdravý životní styl a prožíváte radost z výsledků a výhod, které Vám přinášejí. Pomozte dalším lidem, kteří chtějí zlepšit své zdravotní návyky.',
  },
  {
    points: 16,
    text: 'Děláte téměř všechno dobře a jistě se těšíte dobrému zdraví. Pokračujte a dále se snažte obohatit svůj životní styl novými, zdraví prospěšnými návyky.',
  },
  {
    points: 6,
    text: 'Měli byste se váženě zamyslet nad některými svými návyky, které Vám ubírají zdraví a vitalitu. Několik změn by mohlo mít úžasné výsledky. ',
  },
  {
    points: 0,
    text: 'Potřebujete naléhavě změnit svůj životní styl. Bylo by velmi prospěšné začít co nejdříve upravovat svůj životní styl. Současná situace může představovat zvýšenou zátěž pro vaše zdraví a je důležité věnovat mu nyní větší pozornost, aby se předešlo vážnějším potížím.',
  },
]

const financialReults = [
  {
    points: 21,
    text: 'Dosáhli jste velmi dobrého výsledku. Máte solidní znalosti a dovednosti v oblasti osobních financí, umíte s nimi zodpovědně pracovat a dobře se orientujete v moderních finančních nástrojích. Dokážete si tvořit rezervu, přistupujete obezřetně k rizikům a ve většině situací volíte správná řešení. Doporučení: Pokračujte v tom, co děláte, a zvažte další rozvoj zejména v oblasti investic a dlouhodobého finančního plánování.',
  },
  {
    points: 11,
    text: 'Máte dobrý základ pro práci s osobními financemi a umíte využívat běžné finanční služby. V některých situacích ale můžete podcenit rizika nebo důsledky svých rozhodnutí. Práce s rezervou, investování nebo bezpečné online chování mohou být oblasti, které stojí za posílení. Doporučení: Zaměřte se na rozvoj praktických dovedností — například na tvorbu finanční rezervy, bezpečnost na internetu a základní investiční principy.',
  },
  {
    points: 0,
    text: 'Vaše znalosti a dovednosti v oblasti osobních financí jsou zatím omezené. Může být pro vás náročnější vyhodnotit rizika, správně používat finanční produkty nebo plánovat své výdaje. To může zvyšovat riziko finančních potíží nebo naletění podvodným nabídkám. Doporučení: Doporučujeme věnovat finanční gramotnosti zvýšenou pozornost. Pomůže vám cílené vzdělávání, praktické ukázky i individuální podpora při řešení běžných finančních situací.',
  },
]

const digitalResults = [
  {
    points: 18,
    text: 'Expertní úroveň. Gratulujeme! Ovládáte klíčové digitální kompetence a můžete pomáhat ostatním',
  },
  {
    points: 12,
    text: 'Pokročilá úroveň. Doporučení: Rozšiřující kurzy pro konkrétní oblasti (online úřady, pokročilé aplikace)',
  },
  {
    points: 6,
    text: 'Mírně pokročilá úroveň. Doporučení: Kurzy zaměřené na praktické využití internetu, e-mail a komunikaci',
  },
  {
    points: 0,
    text: 'Začátečnická úroveň. Doporučení: Základní kurz digitální gramotnosti zaměřený na ovládání zařízení a bezpečnost',
  },
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Vstupní test', to: `/intro-kviz` },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div v-if="step == 0">
        <h1>Vstupní test</h1>
        <div
          v-if="isRequired"
          class="bg-health-100 text-health-700 rounded-lg p-4 mb-4 flex items-center gap-3"
        >
          <font-awesome-icon :icon="faTriangleExclamation" class="text-2xl shrink-0" />
          <p class="my-1 leading-6">
            Než budete moci prozkoumávat obsah portálu Nestor+, prosím vyplňte tento vstupní test.
            Pomůže nám vám lépe doporučit, na co se zaměřit.
          </p>
        </div>
        <div
          v-if="entryTestStatus === true"
          class="bg-primary-100 text-primary-700 rounded-lg p-4 mb-4 flex items-center gap-3"
        >
          <font-awesome-icon :icon="faCircleCheck" class="text-2xl shrink-0" />
          <div>
            <p class="my-1 leading-6">
              Vstupní test jste již vyplnili. Můžete pokračovat na portál nebo test zopakovat.
            </p>
            <RouterLink to="/" class="underline">Pokračovat na portál</RouterLink>
          </div>
        </div>
        <div class="grid gap-2 md:grid-cols-2">
          <p class="text-center my-auto">
            <span class="font-semibold"
              >Zkuste si, v které oblasti jste nejvíc doma — a kde by vás mohlo zajímat dozvědět se
              víc.</span
            ><br />
            Na konci uvidíte přehledný výsledek a Nestor+ vám doporučí, na co se zaměřit. Test
            můžete kdykoli přerušit a vrátit se k němu později.<br />
            Žádné správné ani špatné odpovědi — záleží jen na vašem vlastním pohledu.
          </p>
          <img src="@/assets/sebereflekt.jpg" alt="Ilustrace senior sedící před počítačem" />
        </div>
        <div class="flex flex-col items-center">
          <p v-if="checkingStatus" role="status">Ověřujeme, zda jste test už vyplnili…</p>
          <template v-else-if="!isGuest && entryTestStatus === null">
            <p role="alert">Nepodařilo se ověřit, zda jste test už vyplnili.</p>
            <button type="button" class="button digital" @click="checkStatus">Zkusit znovu</button>
          </template>
          <button v-else type="button" class="button digital text-lg" @click="step++">
            <font-awesome-icon :icon="faPlay" class="me-2" />Začít
          </button>
        </div>
      </div>
      <PointQuiz
        v-if="step == 1"
        @complete="(p) => advance(0, p)"
        :questions="digitalQuestions"
        :category-slug-override="NestorCategories.DIGITAL"
        quizName="intro-digital"
      />
      <PointQuiz
        v-if="step == 2"
        @complete="(p) => advance(1, p)"
        :questions="financialQuestion"
        :category-slug-override="NestorCategories.FINANCE"
        quizName="intro-finance"
      />
      <PointQuiz
        v-if="step == 3"
        @complete="(p) => advance(2, p)"
        :questions="socialQuestion"
        :category-slug-override="NestorCategories.SOCIAL"
        quizName="intro-social"
      />
      <PointQuiz
        v-if="step == 4"
        @complete="(p) => advance(3, p)"
        :questions="healthQuestion"
        :category-slug-override="NestorCategories.HEALTH"
        quizName="intro-health"
      />
      <div v-if="step == 5">
        <h2>{{ canContinue ? '🎉 Hotovo!' : 'Výsledek vstupního testu' }}</h2>
        <p v-if="saveStatus === 'saving'" role="status">Ukládáme vaše odpovědi…</p>
        <div v-if="saveStatus === 'failed'" class="mb-4">
          <p role="alert">Odpovědi se nepodařilo uložit. Můžete je zkusit uložit znovu.</p>
          <button type="button" class="button digital" @click="submitEntryTest">
            Zkusit uložit znovu
          </button>
        </div>
        <div class="grid md:grid-cols-2">
          <div class="m-4">
            <div class="font-semibold text-xl">Graf zkušeností</div>
            <PgnGraph :data="graphData" :size="360" />
          </div>
          <div>
            <div class="font-semibold text-xl">
              Oblast, kde se můžete nejvíc zlepšit:
              <span
                :class="getColor('text', '500', categories[minIndex(points) ?? 0])"
                class="font-semibold"
                >{{ names[minIndex(points) ?? 0] }}</span
              >
            </div>
            <div class="font-semibold text-xl">
              Vaše nejsilnější oblast:
              <span
                :class="getColor('text', '500', categories[maxIndex(points) ?? 0])"
                class="font-semibold"
                >{{ names[maxIndex(points) ?? 0] }}</span
              >
            </div>
            <Highlight
              v-for="card in sortedCards"
              :key="card.category"
              class="w-full"
              :hideParrot="true"
              :categorySlugOverride="card.category"
            >
              <h4>{{ card.title }}</h4>
              <p :class="getColor('text', '700', card.category)">{{ card.text }}</p>
              <RouterLink v-if="canContinue" :to="card.route" :class="`button ${card.color}`"
                >Spustit výuku</RouterLink
              >
            </Highlight>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
