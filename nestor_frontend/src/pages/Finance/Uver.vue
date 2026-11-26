<script setup lang="ts">
import DecisionActivity from '@/components/DecisionActivity.vue'
import type { DecisionQuestion } from '@/models/decisionActivity'
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import { TextDragSpan, TextDragSpanType } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBook,
  faBrain,
  faExclamationTriangle,
  faLifeRing,
  faLightbulb,
  faPuzzlePiece,
  faVideo,
} from '@fortawesome/free-solid-svg-icons'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import videoSrc from '@/assets/finance/Nestor_3.mp4'
import ImgLightbox from '@/components/ImgLightbox.vue'
import imgBlokace from '@/assets/finance/l3/L3-infogr1_blokace-karty.png'
import SimulatorComponent from '@/pages/Finance/SimulatorComponent.vue'
import { activitiesByCategory } from '@/models/quizzes.ts'

const loanSimulator = activitiesByCategory.financni?.find(({ id }) => id === 'FG-SIM-05')

const missingWords = ['ÚVĚR', 'SPLÁTKA', 'RPSN', 'ÚROK', 'DEBETNÍ', 'KREDITNÍ', 'POPLATEK']
const spans = [
  new TextDragSpan('Půjčené peníze se nazývají', TextDragSpanType.AFTER),
  new TextDragSpan('Když mám půjčku, každý měsíc platím', TextDragSpanType.AFTER),
  new TextDragSpan('Celkovou cenu půjčky ukazuje', TextDragSpanType.AFTER),
  new TextDragSpan('Cena za půjčení peněz je', TextDragSpanType.AFTER),
  new TextDragSpan('Když platím svými penězi z účtu, mám kartu', TextDragSpanType.AFTER),
  new TextDragSpan('Když platím půjčenými penězi, mám kartu', TextDragSpanType.AFTER),
  new TextDragSpan('Za některé služby platím', TextDragSpanType.AFTER),
]

const decision1: DecisionQuestion = {
  id: 'finance-uver-kreditni-karta',
  question:
    'Paní Anna chce kreditní kartu na občasné nákupy. Která nabídka je nejvýhodnější při občasném splácení se zpožděním?',
  explanation: 'Nižší úrok a delší bezúročné období jsou důležitější než nulový poplatek.',
  options: [
    {
      id: 'moznost-1',
      text: 'Nabídka A\nRoční poplatek: 0 Kč\nÚrok: 24 %\nBezúročné období: 45 dní',
      isCorrect: false,
    },
    {
      id: 'moznost-2',
      text: 'Nabídka B\nRoční poplatek: 500 Kč\nÚrok: 18 %\nBezúročné období: 55 dní',
      isCorrect: true,
    },
    {
      id: 'moznost-3',
      text: 'Nabídka C\nRoční poplatek: 0 Kč\nÚrok: 29 %\nBezúročné období: 30 dní',
      isCorrect: false,
    },
  ],
}

const decision2: DecisionQuestion = {
  id: 'finance-uver-spotrebitelsky-uver',
  question:
    'Pan Karel si chce půjčit 50 000 Kč na novou lednici. Která nabídka je celkově nejlevnější?',
  explanation: 'Nejnižší RPSN a kratší doba splácení = menší celková částka.',
  options: [
    {
      id: 'moznost-1',
      text: 'Nabídka A\nSplátka: 1 500 Kč\nDoba: 48 měsíců\nRPSN: 22 %',
      isCorrect: false,
    },
    {
      id: 'moznost-2',
      text: 'Nabídka B\nSplátka: 1 900 Kč\nDoba: 36 měsíců\nRPSN: 14 %',
      isCorrect: true,
    },
    {
      id: 'moznost-3',
      text: 'Nabídka C\nSplátka: 1 300 Kč\nDoba: 60 měsíců\nRPSN: 28 %',
      isCorrect: false,
    },
  ],
}

const decision3: DecisionQuestion = {
  id: 'finance-uver-kontokorent',
  question:
    'Paní Eva chce kontokorent jako rezervu. Která nabídka je nejlepší při občasném využití?',
  explanation: 'Bez ročního poplatku a rozumný úrok.',
  options: [
    {
      id: 'moznost-1',
      text: 'Nabídka A\nÚrok: 18 %\nBez poplatku',
      isCorrect: true,
    },
    {
      id: 'moznost-2',
      text: 'Nabídka B\nÚrok: 12 %\nPoplatek: 600 Kč ročně',
      isCorrect: false,
    },
    {
      id: 'moznost-3',
      text: 'Nabídka C\nÚrok: 25 %\nBez poplatku',
      isCorrect: false,
    },
  ],
}
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/financni' },
          { name: 'Úvěrové produkty a platební karty', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Úvěrové produkty a platební karty</h1>
        <p>
          Tato kapitola vysvětluje, jak fungují úvěrové produkty, včetně rozdílů mezi debetními a
          kreditními kartami. Dozvíte se, jak vyhodnocovat úvěrové nabídky a chránit se před
          nevýhodnými půjčkami.
        </p>
        <div>Obsah zahrnuje:</div>
        <ul class="list-disc ml-4">
          <li>
            Typy úvěrových produktů: kontokorent, kreditní karta, spotřebitelský úvěr, hypotéka.
          </li>
          <li>Klíčové pojmy: RPSN, úroková sazba, splátkový kalendář.</li>
          <li>Rozdíly mezi debetní a kreditní kartou.</li>
          <li>Jak se vyhnout dluhové pasti a jak správně používat kreditní kartu.</li>
          <li>Praktická cvičení: Srovnání úvěrových nabídek a jejich výhodnost.</li>
        </ul>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faVideo"></font-awesome-icon> VIDEO:
          Úvěrové produkty
        </h2>
        <VideoWithTelemetry :src="videoSrc" video-id="finance-uver" />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faBook"></font-awesome-icon> Zopakování
          pojmů / shrnutí
        </h2>
        <div class="term-grid md:grid-cols-2 finance">
          <div>
            <div>Platební karta</div>
            <div>
              Dostáváme ji od banky nebo nebankovní instituce a slouží
              <b>k výběru z bankomatů a k platbě v obchodě či na internetu</b>. K běžnému účtu v
              bance je vydávána (většinou automaticky) debetní karta, se kterou utrácíme vlastní
              peníze na účtu. <b>Kreditní</b> kartu můžeme získat (na vyžádání) od banky nebo od
              nebankovních institucí jako formu úvěru. Karta dnes může být také tzv.
              <b>virtuální</b>, kdy existuje pouze v digitální podobě – ta slouží pouze k platbám
              (přes mobil nebo na internetu).
            </div>
          </div>
          <div>
            <div>Úvěr, bonita klienta a registry</div>
            <div>
              Úvěr neboli půjčku můžeme získat <b>od banky</b> nebo
              <b>nebankovní úvěrové společnosti</b>, které nejdříve vyhodnotí naši
              <b>„bonitu“</b> (dívají se do <b>registrů</b>, zda máme další závazky, zda platíme vše
              včas a řádně atd.). Při některých typech úvěrů si banka může chtít ověřit i další
              informace – zejména potvrdit příjem apod. Výše půjčené částky a úroková míra se řídí
              právě ověřenou bonitou klienta. Pozor na krátkodobé úvěry od nebankovních institucí
              „bez registrů“ se splatností do 1 měsíce – bývají velmi drahé.
            </div>
          </div>
          <div>
            <div>Typy úvěrů</div>
            <div>
              <ul class="list-disc ml-4">
                <li>
                  <b>Hypotéka</b> nebo <b>úvěr ze stavebního spoření</b> – na bydlení (rekonstrukce,
                  stavba...); senioři mohou využít i tzv. reverzní (zpětnou) hypotéku, kdy zastaví
                  svou nemovitost a banka jim vyplácí rentu
                </li>
                <li>
                  <b>Účelový spotřebitelský úvěr</b> – na konkrétní věc, tzv. „na splátky“ – např.
                  na auto, domácí spotřebič, elektroniku apod.
                </li>
                <li><b>Neúčelový spotřebitelský úvěr</b> – tzv. „půjčka na cokoliv“</li>
                <li><b>Kontokorent</b> – služba k bankovnímu účtu, kdy můžeme jít do mínusu</li>
                <li>
                  <b>Kreditní karta / revolvingový úvěr</b> – můžeme čerpat určitou částku a
                  získávat výhody, pokud jsme schopni splatit půjčenou částku v bezúročném období
                </li>
              </ul>
            </div>
          </div>
          <div>
            <div>Úrok a RPSN</div>
            <div>
              Úrok je cena za půjčku, odměna tomu, kdo nám půjčuje. Je vyjádřen v procentech jako
              úroková míra (nebo sazba) za určité období – nejčastěji rok (p.a.), popř. měsíc
              (p.m.). <b>Úroková míra</b> udává, o kolik % se navýší dlužná částka. Důležitější než
              na úrok je však důležité podívat se na <b>RPSN</b> = roční procentní sazbu nákladů,
              která vyjadřuje skutečnou celkovou cenu úvěru.
            </div>
          </div>
          <div>
            <div>Splátky</div>
            <div>
              K úvěru dostaneme <b>splátkový kalendář</b>, který ukazuje, kolik a kdy máme splácet.
              Každá splátka se skládá z jistiny (původní základní částky dluhu) a úroku.
            </div>
          </div>
          <div>
            <div>Dluhová past (spirála)</div>
            <div>
              Krizová situace, kdy je člověk nebo domácnost natolik předlužena, že není schopna
              platit své závazky z úvěrů a musí to řešit další půjčkou – vytlouká tzv. klín klínem,
              přičemž nový úvěr může mít horší podmínky než ten původní.
            </div>
          </div>
        </div>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          Doplňovačka - Znáte pojmy spojené s úvěry?
        </h2>
        <TextDragActivity
          activity-id="finance-uver-doplnovani"
          :textSpans="spans"
          :missingWords="missingWords"
          :category-slug-override="'finance'"
        />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faLightbulb"></font-awesome-icon>
          PRAKTICKÉ TIPY
        </h2>
        <div>Desatero odpovědného zadlužování</div>
        <div class="italic">Zdroj: Czech Credit Bureau</div>
        <ol id="tip-list" class="list-decimal ml-4">
          <li>
            <div class="font-bold text-lg">NEPŮJČUJI SI NA ZBYTEČNOSTI</div>
            <div>
              Vždy si nejdříve rozmyslím, zda předmět nebo služba, které si chci s pomocí úvěru
              pořídit, v současné době skutečně potřebuji. Nekupuji si novou televizi jen proto, že
              ji mají sousedé. Za vlastní mohu chtít, za půjčené musím potřebovat.
            </div>
          </li>
          <li>
            <div class="font-bold text-lg">NEPŘEPLÁCÍM ŽIVOTNOST</div>
            <div>
              Nekupuji si na úvěr žádný produkt nebo službu, které budu splácet delší dobu, než je
              budu reálně užívat. Nebudu například splácet rok čtrnáctidenní dovolenou.
            </div>
          </li>
          <li>
            <div class="font-bold text-lg">NERISKUJI BANKROT</div>
            <div>
              Propočítám si, kolik korun měsíčně si mohu vzhledem ke své ekonomické situaci dovolit
              splácet. Vždy myslím i na zadní vrátka v podobě finanční rezervy na horší časy.
            </div>
          </li>
          <li>
            <div class="font-bold text-lg">NEDŮVĚŘUJI VŠEM</div>
            <div>
              Pečlivě si prověřím subjekt, který mi úvěr nabízí. Vždy myslím na to, že půjčky může
              poskytovat v podstatě kdokoliv. Společnosti, které neprověřují žadatele v úvěrových
              registrech, si kompenzují riziko výší úroků nebo jinými sankcemi.
            </div>
          </li>
          <li>
            <div class="font-bold text-lg">NEJSEM UNÁHLENÝ</div>
            <div>
              Neberu automaticky první nabídku úvěru, kterou dostanu. Pečlivě zvážím, který typ
              úvěru je pro mé potřeby nejvhodnější. Nechvátám s výběrem a porovnávám různé podmínky.
            </div>
          </li>
          <li>
            <div class="font-bold text-lg">NEPOROVNÁVÁM POUZE ÚROKY</div>
            <div>
              Vždy si zjistím, kolik mě bude úvěr reálně stát včetně všech poplatků za správu úvěru,
              uzavření smlouvy a dalších. Neporovnávám úrokové sazby, ale sazby RPSN a celkový objem
              peněz, které zaplatím.
            </div>
          </li>
          <li>
            <div class="font-bold text-lg">NEPODEPISUJI NEZNÁMÉ</div>
            <div>
              Vždy se podrobně seznámím se smlouvou a úvěrovými podmínkami včetně případných sankcí
              či pokut. Nepodepisuji nic, čemu nerozumím. V případě potřeby se poradím s odborníky.
            </div>
          </li>
          <li>
            <div class="font-bold text-lg">NEMYSLÍM JEN NA SOUČASNOST</div>
            <div>
              Své závazky splácím řádně a včas a tím si buduji pozitivní úvěrovou historii do
              budoucna. V případě potřeby se pojistím pro případ neschopnosti splácet v budoucnu.
            </div>
          </li>
          <li>
            <div class="font-bold text-lg">NEPŮJČUJI SI NA PŮJČKU</div>
            <div>
              Pokud přes všechna opatření nastane situace, kdy nejsem schopný úvěr splácet,
              nepůjčuji si další peníze na vyrovnání dluhu. Snažím se domluvit řešení přímo s
              věřitelem.
            </div>
          </li>
          <li>
            <div class="font-bold text-lg">NEVĚŘÍM NA ZÁZRAKY</div>
            <div>
              Pokud jsem u seriózní finanční instituce se žádostí o úvěr odmítnut, zamyslím se znovu
              nad svou ekonomickou situací dříve, než budu jinde žádat o dražší úvěr. Pamatuji na
              to, že tím nechrání jen sebe, ale i mě.
            </div>
          </li>
        </ol>
        <img-lightbox class="mx-auto sm:min-w-[600px]" :src="imgBlokace" />
        <h2>Jak číst nabídky úvěrů <span class="font-regular">(na co si dát pozor)</span></h2>
        <ol class="list-decimal ml-4">
          <li>
            <div class="font-bold text-lg">Nedívejte se jen na výši splátky</div>
            <ul class="list-disc ml-4">
              <li>Malá splátka neznamená levný úvěr.</li>
              <li>Dívejte se také na celkovou částku k zaplacení a délku splacení.</li>
              <li>
                Např. i při splátce 500 Kč měsíčně může jíž značná část na platbu úroků a za 5 let
                zaplatím mnohem více, než jsem si půjčil.
              </li>
            </ul>
          </li>
          <li>
            <div class="font-bold text-lg">Sledujte RPSN</div>
            <ul class="list-disc ml-4">
              <li>Dívejte se nejen na úrok, ale zejména na RPSN.</li>
              <li>RPSN (roční procentní sazba nákladů) = kolik úvěr opravdu stojí.</li>
            </ul>
          </li>
          <li>
            <div class="font-bold text-lg">Pozor na poplatky</div>
            <ul class="list-disc ml-4">
              <li>Úvěr může mít „skryté“ náklady.</li>
              <li>
                Typické poplatky:
                <ul class="list-[circle] ml-4">
                  <li>za sjednání</li>
                  <li>za vedení účtu</li>
                  <li>za pojištění</li>
                  <li>za předčasné splacení</li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <div class="font-bold text-lg">Co se stane, když nezaplatím včas</div>
            <ul class="list-disc ml-4">
              <li>Důležité je vědět, co hrozí při zpoždění.</li>
              <li>
                Na co koukat:
                <ul class="list-[circle] ml-4">
                  <li>sankce</li>
                  <li>úroky z prodlení</li>
                  <li>upomínky</li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <div class="font-bold text-lg">Kreditní karta ≠ peníze zdarma</div>
            <ul class="list-disc ml-4">
              <li>Kreditní karta je půjčka.</li>
              <li>
                Může mít své výhody (např. bezúročné období, slevy u obchodníků nebo část peněz z
                nákupů zpět)
              </li>
              <li>
                Má ale i svá rizika – zejména vysoký úrok mimo bezúročné období, člověk snadno
                utrácí, hůř pak splácí.
              </li>
              <li>
                Ptejte se:
                <ul class="list-[circle] ml-4">
                  <li>
                    Jak dlouhé je bezúročné období, do kdy musím půjčené peníze vrátit, abych
                    neplatil/a úrok?
                  </li>
                  <li>
                    Vztahuje se bezúročné období i na výběry z bankomatu nebo jenom na platby u
                    obchodníků?
                  </li>
                  <li>Má karta další výhody?</li>
                  <li>Jak vysoký je úrok po skončení bezúročného období?</li>
                  <li>Jaká je minimální splátka, kterou musím zaplatit a do kdy?</li>
                  <li>
                    Budu platit za kartu nějaké pravidelné poplatky? A co sankce v případě
                    nesplacení?
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <div class="font-bold text-lg">Nikdy nepodepisujte hned</div>
            <ul class="list-disc ml-4">
              <li>Vždy si vezměte smlouvu domů.</li>
            </ul>
          </li>
        </ol>
        <p class="font-bold text-2xl text-finance-600">
          Zlaté pravidlo: „Když něčemu nerozumím, nepodepisuji.“
        </p>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faLifeRing"></font-awesome-icon> Co
          když už mám nevýhodnou půjčku?
        </h2>
        <ol class="list-decimal md:ml-4 grid md:grid-cols-3 gap-6 list-inside">
          <li class="box">Zjistím, kolik ještě dlužím – např. zavolám poskytovateli půjčky.</li>
          <li class="box">Podívám se, zda jde splatit dřív a za jakých podmínek.</li>
          <li class="box">Zkusím půjčku refinancovat – např. převést jinam.</li>
        </ol>
        <p class="font-bold text-2xl text-finance-600">Nikdy není pozdě se zeptat.</p>
        <Highlight class="mx-auto">
          <h2>
            <font-awesome-icon
              class="text-finance-500"
              :icon="faExclamationTriangle"
            ></font-awesome-icon>
            Nejčastější chyba seniorů
          </h2>
          <div><b>„Dívám se jen na splátku, ne na celkovou cenu.“</b></div>
          <p class="mt-2">
            Minipříběh:<br />Paní Božena si vzala půjčku na nový koberec. Splátka byla malá. Ale
            kvůli poplatkům a pojištění zaplatila skoro o třetinu víc.
          </p>
        </Highlight>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          ROZHODOVACÍ KVÍZ – Vyberte nejlepší nabídku
        </h2>
        <h3>
          <font-awesome-icon class="text-finance-500" :icon="faBrain"></font-awesome-icon> SITUACE 1
          – Kreditní karta
        </h3>
        <DecisionActivity :activity="decision1" />
        <h3>
          <font-awesome-icon class="text-finance-500" :icon="faBrain"></font-awesome-icon> SITUACE 2
          – Spotřebitelský úvěr
        </h3>
        <DecisionActivity :activity="decision2" />
        <h3>
          <font-awesome-icon class="text-finance-500" :icon="faBrain"></font-awesome-icon> SITUACE 3
          – Kontokorent
        </h3>
        <DecisionActivity :activity="decision3" />

        <SimulatorComponent
          v-if="loanSimulator?.type === 'sim'"
          :model="loanSimulator"
          visual-class="finance"
        />

        <Highlight class="mx-auto text-xl">
          <p>Ověřte si, jestli dobře rozumíte úvěrovým produktům v krátkém kvízu.</p>
          <div class="flex gap-2 justify-around w-full">
            <RouterLink to="/financni/uverove-produkty/test" class="button finance"
              >Spustit závěrečný test</RouterLink
            >
            <RouterLink to="/financni/online" class="button finance"
              >Přejít na další lekci</RouterLink
            >
          </div>
        </Highlight>
      </div>
    </div>
  </div>
</template>

<style scoped>
.box {
  @apply font-semibold border rounded-3xl border-finance-300 shadow-sm my-auto p-4 bg-white;
}

lightbox {
  @apply border border-finance-300 rounded-3xl p-2 bg-white mx-auto mt-2;
}

#tip-list {
  @apply grid md:grid-cols-2 gap-3;

  & > li {
    @apply border rounded-lg border-finance-300 p-6 bg-white shadow-sm list-inside;

    &::marker {
      @apply text-3xl font-bold text-finance-600;
    }
  }

  & > :first-child {
    @apply max-md:rounded-t-3xl;
  }

  & > :last-child {
    @apply max-md:rounded-b-3xl;
  }
}

#tip-list {
  & > :nth-child(1) {
    @apply md:rounded-tl-3xl;
  }
  & > :nth-child(2) {
    @apply md:rounded-tr-3xl;
  }
  & > :nth-last-child(2) {
    @apply md:rounded-bl-3xl;
  }
  & > :nth-last-child(1) {
    @apply md:rounded-br-3xl;
  }
}


.correct {
  @apply from-social-400 via-social-600 to-social-500 border-social-600 cursor-not-allowed;
}

.incorrect {
  @apply from-red-100 via-red-300 to-red-200 border-red-300 text-red-600 cursor-not-allowed;
}
</style>
