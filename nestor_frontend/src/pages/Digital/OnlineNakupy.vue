<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import SupplementaryLinkCard from '@/components/SupplementaryLinkCard.vue'
import type { QuizQuestion, QuizResult } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faShoppingCart,
  faStar,
  faBook,
  faLightbulb,
  faExclamationCircle,
  faCheckCircle,
  faMoneyBill,
  faCreditCard,
  faUniversity,
  faMobileAlt,
  faExclamationTriangle,
  faBox,
  faHeartBroken,
  faSyncAlt,
  faPhone,
  faDesktop,
  faShoppingBag,
  faCarrot,
  faShoppingBasket,
  faPills,
  faQuestionCircle,
  faThumbtack,
  faSearch,
  faEdit,
  faBan,
} from '@fortawesome/free-solid-svg-icons'

const supplementaryLinks = [
  {
    title: 'Nakupování v EU',
    description: 'Přehled spotřebitelských práv při nakupování v zemích Evropské unie.',
    source: 'Evropská komise – Vaše Evropa',
    href: 'https://europa.eu/youreurope/citizens/consumers/shopping/index_cs.htm',
  },
  {
    title: 'Rady pro spotřebitele',
    description: 'Informace o reklamacích, rizikových e-shopech a řešení sporů s prodejci.',
    source: 'Česká obchodní inspekce',
    href: 'https://www.coi.cz/pro-spotrebitele/',
  },
  {
    title: 'Spotřebitelské články',
    description: 'Články o spotřebitelských právech a recenze finančních služeb.',
    source: 'Spotrebitele.info',
    href: 'https://www.spotrebitele.info/',
  },
  {
    title: 'Bezpečnost na internetu',
    description: 'Rady a vzdělávací materiály k bezpečnému používání internetu.',
    source: 'Bezpečný internet',
    href: 'https://www.bezpecnyinternet.cz/',
  },
  {
    title: 'DigComp 3.0 – Evropský rámec digitálních kompetencí',
    description: 'Publikace o znalostech a dovednostech potřebných pro život v digitálním světě.',
    source: 'Společné výzkumné středisko Evropské komise (JRC)',
    href: 'https://publications.jrc.ec.europa.eu/repository/handle/JRC144121',
  },
]

const quiz: QuizQuestion[] = [
  {
    question: 'Co je nejbezpečnější způsob platby při prvním nákupu v novém obchodě?',
    answers: [
      { text: 'Platba kartou předem', isCorrect: false },
      { text: 'Dobírka', isCorrect: true },
      { text: 'Bankovní převod', isCorrect: false },
    ],
  },
  {
    question: 'Jak poznáte zabezpečenou stránku?',
    answers: [
      { text: 'Má hezký design', isCorrect: false },
      { text: 'V adrese je zámek a „https“', isCorrect: true },
      { text: 'Nabízí velké slevy', isCorrect: false },
    ],
  },
  {
    question: 'Do kolika dnů můžete vrátit zboží bez udání důvodu?',
    answers: [
      { text: '7 dnů', isCorrect: false },
      { text: '14 dnů', isCorrect: true },
      { text: '30 dnů', isCorrect: false },
    ],
  },
]

const results: QuizResult[] = [
  {
    text: 'Ještě to není ideální! Zkuste si znovu projít materiály a spusťte si test znovu.',
    threshold: 0,
  },
  {
    text: 'Výborně!',
    threshold: 3,
  },
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/digitalni' },
          { name: 'Online nakupování', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full gap-4">
        <h1 class="font-semibold text-center text-5xl">
          <font-awesome-icon class="text-digital-500" :icon="faShoppingCart"></font-awesome-icon>
          Online nakupování<br />
          <span class="font-regular text-3xl">Jak bezpečně a výhodně nakupovat na internetu</span>
        </h1>
        <Highlight class="mx-auto">
          <div class="text-xl">
            <font-awesome-icon class="text-digital-500" :icon="faStar"></font-awesome-icon>
            Nakupování na internetu je pohodlné a bezpečné, když víte, jak na to. V tomto článku vás
            krok za krokem provedeme celým procesem. Žádný spěch – vše si v klidu přečtěte a
            vyzkoušejte.
          </div>
        </Highlight>

        <h2>
          <font-awesome-icon class="text-digital-500" :icon="faBook"></font-awesome-icon>
          Proč je toto téma důležité?
        </h2>
        <p>
          Podle údajů
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.czso.cz/csu/czso/informacni_technologie_pm"
            >Českého statistického úřadu</a
          >
          využívá internet k nákupům stále více Čechů – v roce 2023 nakoupilo online přes 60 %
          populace. U seniorů nad 65 let je toto číslo nižší, ale rychle roste. Právě pro tuto
          věkovou skupinu přináší online nakupování významné výhody: pohodlí, úsporu času a možnost
          srovnat ceny z domova.
        </p>
        <div>
          Tento článek vychází z evropského rámce digitálních kompetencí
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://joint-research-centre.ec.europa.eu/digcomp_en"
            >DigComp 3.0</a
          >, který definuje klíčové dovednosti pro život v digitálním světě. Online nakupování spadá
          především do těchto oblastí:
        </div>
        <ul class="checklist">
          <li>
            <span class="font-semibold text-digital-500">Oblast 1</span>: Vyhledávání, hodnocení a
            správa informací – hledání zboží, porovnávání cen
          </li>
          <li>
            <span class="font-semibold text-digital-500">Oblast 2</span>: Komunikace a spolupráce –
            využívání digitálních služeb, znalost práv spotřebitele
          </li>
          <li>
            <span class="font-semibold text-digital-500">Oblast 3</span>: Digitální obsah -
            vytváření digitálního obsahu, copyright
          </li>
          <li>
            <span class="font-semibold text-digital-500">Oblast 4</span>: Bezpečnost a ochrana –
            ochrana osobních údajů, bezpečné platby
          </li>
          <li>
            <span class="font-semibold text-digital-500">Oblast 5</span>: Řešení problémů –
            reklamace, vracení zboží, řešení potíží
          </li>
        </ul>

        <section aria-labelledby="online-shopping-links" class="my-8">
          <h2 id="online-shopping-links" class="mt-0">Odborné zdroje a užitečné odkazy</h2>
          <ul class="grid gap-4 md:grid-cols-2">
            <li v-for="link in supplementaryLinks" :key="link.href">
              <SupplementaryLinkCard v-bind="link" class="h-full" new-tab />
            </li>
          </ul>
        </section>

        <div>
          <span class="font-semibold">Vaše práva jako spotřebitele</span> jsou chráněna českým
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.zakonyprolidi.cz/cs/2012-89#cast4"
            >občanským zákoníkem</a
          >
          a evropskou směrnicí o právech spotřebitelů. Mezi nejdůležitější patří:
        </div>
        <ul class="checklist">
          <li>
            <span class="font-semibold">Právo na odstoupení od smlouvy</span> do 14 dnů bez udání
            důvodu
          </li>
          <li>
            <span class="font-semibold">Právo na jasné informace</span> o ceně, dopravě a prodejci
          </li>
          <li>
            <span class="font-semibold">Právo na reklamaci</span> vadného zboží po dobu 24 měsíců
          </li>
          <li><span class="font-semibold">Ochrana osobních údajů</span> podle nařízení GDPR</li>
        </ul>

        <div class="rounded-lg box digital p-4">
          <div class="text-lg font-semibold mb-2">📊 Zajímavá čísla (ČSÚ 2023)</div>
          <ul class="list-disc ml-4">
            <li>83 % domácností v ČR má přístup k internetu</li>
            <li>61 % osob v ČR nakoupilo online v posledním roce</li>
            <li>35 % seniorů 65–74 let využívá internet k nakupování</li>
            <li>Nejčastěji nakupované zboží: oblečení, elektronika, kosmetika, knihy</li>
          </ul>
        </div>

        <p>
          🦜 O projektu NESTOR+: Tento vzdělávací materiál vznikl v rámci projektu NESTOR+
          (TQ01000591), který je financován Technologickou agenturou ČR. Cílem projektu je rozvíjet
          digitální, sociální, finanční a zdravotní gramotnost pro občany ve věku 65+. Více
          informací na webu projektu.
        </p>

        <h3>1. Proč nakupovat na internetu?</h3>
        <ul class="checklist">
          <li>Pohodlí z domova – nemusíte nikam cestovat ani stát ve frontách</li>
          <li>Větší výběr – najdete zboží, které v okolních obchodech nemají</li>
          <li>Srovnání cen – snadno porovnáte ceny z více obchodů</li>
          <li>Doručení ke dveřím – zboží vám přivezou až domů</li>
          <li>Nákup kdykoliv – obchody na internetu jsou otevřené 24 hodin denně</li>
          <li>Často nižší ceny – internetové obchody mívají lepší ceny a slevy</li>
        </ul>

        <h3>2. Jak poznat dobrý obchod</h3>
        <div class="flex justify-around">
          <div>
            <h4 class="text-social-500">
              <font-awesome-icon class="text-green-500" :icon="faCheckCircle"></font-awesome-icon>
              Kontrolní seznam před nákupem:
            </h4>
            <ul class="checklist checkbox">
              <li>Má obchod uvedenou adresu a telefon?</li>
              <li>Najdete na stránce informace o reklamacích?</li>
              <li>Je v adrese zámek a začíná na https?</li>
              <li>Má obchod dobré hodnocení od zákazníků?</li>
              <li>Není cena podezřele nízká?</li>
            </ul>
          </div>

          <div>
            <h4 class="text-health-500">
              <font-awesome-icon class="text-red-500" :icon="faBan"></font-awesome-icon>
              Pozor na podvodné obchody!
            </h4>
            <ul class="checklist danger">
              <li>Chybí kontaktní údaje (adresa, telefon)</li>
              <li>Nabízejí pouze platbu předem</li>
              <li>Text obsahuje hodně chyb a špatnou češtinu</li>
              <li>Nabízejí neuvěřitelné slevy („90% sleva jen dnes!“)</li>
              <li>Stránka vypadá podezřele nebo nedokončeně</li>
            </ul>
          </div>
        </div>

        <h3>3. Jak nakoupit krok za krokem</h3>
        <div class="term-grid digital md:grid-cols-2">
          <div>
            <div><span class="circle">1</span>Najděte zboží</div>
            <div>
              Napište do vyhledávače název obchodu nebo co hledáte. Můžete také zadat přímo adresu
              obchodu (např. alza.cz).
            </div>
          </div>
          <div>
            <div><span class="circle">2</span>Vyberte produkt</div>
            <div>
              Prohlédněte si fotografie, přečtěte popis a zkontrolujte cenu. Všímejte si také
              hodnocení od ostatních zákazníků.
            </div>
          </div>
          <div>
            <div><span class="circle">3</span>Vložte do košíku</div>
            <div>
              Klikněte na tlačítko „Přidat do košíku“ nebo „Koupit“. Zboží se uloží a můžete
              pokračovat v nákupu dalších věcí.
            </div>
          </div>
          <div>
            <div><span class="circle">4</span>Zkontrolujte košík</div>
            <div>
              Před objednáním si ověřte, že máte správné zboží, správný počet kusů a zkontrolujte
              celkovou cenu.
            </div>
          </div>
          <div>
            <div><span class="circle">5</span>Vyplňte své údaje</div>
            <div>
              Zadejte jméno, adresu kam chcete zboží doručit a telefonní číslo. Některé obchody
              vyžadují také e-mail.
            </div>
          </div>
          <div>
            <div><span class="circle">6</span>Vyberte dopravu</div>
            <div>
              Zvolte jak chcete zboží dostat – poštou domů, na výdejní místo (např. Zásilkovna) nebo
              osobní vyzvednutí.
            </div>
          </div>
          <div>
            <div><span class="circle">7</span>Vyberte platbu</div>
            <div>
              Zvolte jak chcete zaplatit – dobírkou (při převzetí), kartou nebo převodem z účtu.
            </div>
          </div>
          <div>
            <div><span class="circle">8</span>Dokončete objednávku</div>
            <div>Klikněte na „Odeslat objednávku“. Obdržíte potvrzení na e-mail. Hotovo!</div>
          </div>
        </div>

        <h3>4. Jak bezpečně zaplatit</h3>
        <div class="rounded-2xl overflow-hidden border border-digital-200 flex flex-col">
          <table class="">
            <thead class="bg-digital-200">
              <tr>
                <th>Způsob platby</th>
                <th>Výhody</th>
                <th>Nevýhody</th>
              </tr>
            </thead>
            <tbody class="">
              <tr>
                <td>
                  <font-awesome-icon
                    class="text-digital-500 mr-2"
                    :icon="faMoneyBill"
                  ></font-awesome-icon>
                  Dobírka
                </td>
                <td>Platíte až když zboží dorazí – nejbezpečnější pro začátečníky</td>
                <td>Malý poplatek navíc (30–50 Kč)</td>
              </tr>
              <tr>
                <td>
                  <font-awesome-icon
                    class="text-digital-500 mr-2"
                    :icon="faCreditCard"
                  ></font-awesome-icon>
                  Platba kartou
                </td>
                <td>Rychlé, bez poplatku, peníze odejdou ihned</td>
                <td>Musíte zadat údaje z karty</td>
              </tr>
              <tr>
                <td>
                  <font-awesome-icon
                    class="text-digital-500 mr-2"
                    :icon="faUniversity"
                  ></font-awesome-icon>
                  Převod z účtu
                </td>
                <td>Bez poplatku, bezpečné</td>
                <td>Platíte předem, trvá 1–2 dny</td>
              </tr>
              <tr>
                <td>
                  <font-awesome-icon
                    class="text-digital-500 mr-2"
                    :icon="faMobileAlt"
                  ></font-awesome-icon>
                  Platební brána
                </td>
                <td>Bezpečné, nesdílíte údaje z karty</td>
                <td>Někdy nutná registrace</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Highlight>
          <div class="text-xl">
            <font-awesome-icon class="text-digital-500" :icon="faLightbulb"></font-awesome-icon>
            Zlaté pravidlo<br />
            Při <strong>prvním nákupu</strong> v novém obchodě zvolte <strong>dobírku</strong>.
            Zaplatíte až když zboží skutečně dorazí a můžete si ho prohlédnout.
          </div>
        </Highlight>

        <h3>5. Jak chránit své údaje</h3>
        <ul class="checklist">
          <li>Používejte silné heslo – kombinaci písmen, číslic a znaků</li>
          <li>Neukládejte údaje platební karty v prohlížeči</li>
          <li>Kontrolujte, zda je stránka zabezpečená (zámek v adrese)</li>
          <li>Pozor na podvodné e-maily – vždy ověřte odesílatele</li>
          <li>Nikomu nesdělujte své heslo ani PIN ke kartě</li>
        </ul>
        <Highlight>
          <div class="text-xl">
            <font-awesome-icon
              class="text-digital-500"
              :icon="faExclamationTriangle"
            ></font-awesome-icon>
            Pozor na podvodné e-maily!<br />
            Pokud vám přijde e-mail „z obchodu“ s žádostí o přihlášení nebo platbu,
            <strong>neklikejte na odkazy</strong>. Raději otevřete stránku obchodu přímo v
            prohlížeči a zkontrolujte svůj účet tam.
          </div>
        </Highlight>

        <h3>6. Co dělat, když něco nefunguje</h3>
        <div class="term-grid digital md:grid-cols-2">
          <div>
            <div>
              <span class="circle"><font-awesome-icon :icon="faBox"></font-awesome-icon></span>Zboží
              nedorazilo
            </div>
            <div>
              Kontaktujte prodejce e-mailem nebo telefonem. Zkontrolujte stav zásilky pomocí
              sledovacího čísla, které jste dostali e-mailem.
            </div>
          </div>
          <div>
            <div>
              <span class="circle"
                ><font-awesome-icon :icon="faHeartBroken"></font-awesome-icon></span
              >Zboží je poškozené
            </div>
            <div>
              Vyfoťte poškození a kontaktujte prodejce. Máte právo na reklamaci do 14 dnů od
              převzetí.
            </div>
          </div>
          <div>
            <div>
              <span class="circle"><font-awesome-icon :icon="faSyncAlt"></font-awesome-icon></span
              >Chcete zboží vrátit
            </div>
            <div>
              Máte zákonné právo vrátit zboží do 14 dnů bez udání důvodu. Zboží musí být nepoužité a
              v původním obalu.
            </div>
          </div>
          <div>
            <div>
              <span class="circle"
                ><font-awesome-icon :icon="faExclamationCircle"></font-awesome-icon></span
              >Podezření na podvod
            </div>
            <div>
              Ihned kontaktujte svou banku. Nahlaste podvod na Českou obchodní inspekci (coi.cz)
              nebo Policii ČR.
            </div>
          </div>
        </div>
        <Highlight>
          <div class="text-xl">
            <font-awesome-icon class="text-digital-500" :icon="faPhone"></font-awesome-icon>
            Užitečné kontakty<br />
            Česká obchodní inspekce: www.coi.cz<br />
            Spotřebitelská poradna: 296 366 155
          </div>
        </Highlight>

        <h3>7. Kde nakupovat</h3>
        <p>Tyto české obchody jsou prověřené a bezpečné. Jsou vhodné i pro začátečníky:</p>
        <div class="term-grid digital three-cols md:!grid-cols-3 gap-2">
          <div class="text-center rounded-lg p-4 border border-digital-500">
            <div class="text-xl font-semibold">
              <font-awesome-icon class="text-digital-500" :icon="faDesktop"></font-awesome-icon>
              Alza.cz
            </div>
            <div>Elektronika, domácnost, potraviny</div>
          </div>
          <div class="text-center rounded-lg p-4 border border-digital-500">
            <div class="text-xl font-semibold">
              <font-awesome-icon class="text-digital-500" :icon="faShoppingBag"></font-awesome-icon>
              Mall.cz
            </div>
            <div>Široký sortiment všeho</div>
          </div>
          <div class="text-center rounded-lg p-4 border border-digital-500">
            <div class="text-xl font-semibold">
              <font-awesome-icon class="text-digital-500" :icon="faCarrot"></font-awesome-icon>
              Rohlik.cz
            </div>
            <div>Potraviny s dovozem domů</div>
          </div>
          <div class="text-center rounded-lg p-4 border border-digital-500">
            <div class="text-xl font-semibold">
              <font-awesome-icon
                class="text-digital-500"
                :icon="faShoppingBasket"
              ></font-awesome-icon>
              Kosik.cz
            </div>
            <div>Potraviny a drogerie</div>
          </div>
          <div class="text-center rounded-lg p-4 border border-digital-500">
            <div class="text-xl font-semibold">
              <font-awesome-icon class="text-digital-500" :icon="faPills"></font-awesome-icon>
              Lekarna.cz
            </div>
            <div>Léky a zdravotní potřeby</div>
          </div>
          <div class="text-center rounded-lg p-4 border border-digital-500">
            <div class="text-xl font-semibold">
              <font-awesome-icon class="text-digital-500" :icon="faStar"></font-awesome-icon>
              Notino.cz
            </div>
            <div>Kosmetika a parfémy</div>
          </div>
        </div>

        <h3>8. Slovníček pojmů</h3>
        <div class="term-grid digital md:grid-cols-2">
          <div>
            <div>E-shop</div>
            <div>Obchod na internetu, kde můžete nakupovat zboží.</div>
          </div>
          <div>
            <div>Košík</div>
            <div>
              Místo na stránce, kam odkládáte zboží před nákupem. Podobně jako skutečný košík v
              obchodě.
            </div>
          </div>
          <div>
            <div>Dobírka</div>
            <div>Způsob platby, kdy zaplatíte v hotovosti až při převzetí zásilky.</div>
          </div>
          <div>
            <div>Výdejní místo</div>
            <div>
              Místo, kde si můžete vyzvednout zásilku (např. Zásilkovna, Balíkovna). Často levnější
              než doručení domů.
            </div>
          </div>
          <div>
            <div>Sledovací číslo</div>
            <div>
              Číslo zásilky, pomocí kterého můžete sledovat, kde se vaše zboží právě nachází.
            </div>
          </div>
          <div>
            <div>HTTPS</div>
            <div>Zabezpečené připojení. Poznáte ho podle zámku v adresním řádku prohlížeče.</div>
          </div>
        </div>

        <h2>
          <font-awesome-icon class="text-digital-500" :icon="faEdit"></font-awesome-icon>
          Vyzkoušejte si to
        </h2>
        <div class="term-grid digital md:grid-cols-2">
          <div>
            <div>
              <font-awesome-icon class="text-digital-500" :icon="faEdit"></font-awesome-icon>
              Cvičení 1
            </div>
            <div>
              Najděte na internetu knihu, kterou byste chtěli číst. Porovnejte její cenu ve třech
              různých obchodech.
            </div>
          </div>
          <div>
            <div>
              <font-awesome-icon class="text-digital-500" :icon="faSearch"></font-awesome-icon>
              Cvičení 2
            </div>
            <div>
              Vyberte si jeden e-shop a zkontrolujte jeho důvěryhodnost pomocí kontrolního seznamu z
              tohoto článku.
            </div>
          </div>
          <div>
            <h3>
              <font-awesome-icon
                class="text-digital-500"
                :icon="faShoppingCart"
              ></font-awesome-icon>
              Cvičení 3
            </h3>
            <div>
              Projděte si celý nákupní proces až do kroku „platba“ (bez dokončení). Seznámíte se tak
              s prostředím bez rizika.
            </div>
          </div>
        </div>

        <h2>
          <font-awesome-icon class="text-digital-500" :icon="faQuestionCircle"></font-awesome-icon>
          Otestujte se
        </h2>
        <SequentialQuiz :questions="quiz" :results="results" />

        <Highlight class="mx-auto">
          <div>
            <div class="text-3xl font-semibold text-center mb-4">
              <font-awesome-icon class="text-digital-500" :icon="faThumbtack"></font-awesome-icon>
              Zapamatujte si
            </div>
            <ul class="ml-4 remember">
              <li>
                <font-awesome-icon
                  class="text-digital-500"
                  :icon="faCheckCircle"
                ></font-awesome-icon>
                Před nákupem vždy zkontrolujte důvěryhodnost obchodu
              </li>
              <li>
                <font-awesome-icon
                  class="text-digital-500"
                  :icon="faCheckCircle"
                ></font-awesome-icon>
                Při prvním nákupu zvolte dobírku
              </li>
              <li>
                <font-awesome-icon
                  class="text-digital-500"
                  :icon="faCheckCircle"
                ></font-awesome-icon>
                Chraňte své osobní údaje a hesla
              </li>
              <li>
                <font-awesome-icon
                  class="text-digital-500"
                  :icon="faCheckCircle"
                ></font-awesome-icon>
                Máte právo vrátit zboží do 14 dnů
              </li>
              <li>
                <font-awesome-icon
                  class="text-digital-500"
                  :icon="faCheckCircle"
                ></font-awesome-icon>
                Při problémech se nebojte kontaktovat prodejce
              </li>
            </ul>
          </div>
        </Highlight>
      </div>
    </div>
  </div>
</template>

<style scoped>
.remember {
  li {
    @apply text-xl mb-2;
  }
}

.checklist {
  @apply ml-4 flex flex-col gap-2;

  li:not(:last-child) {
    @apply border-b pb-2;
  }

  &.danger li::before {
    @apply text-health-500 mr-2 text-xl font-bold;
    content: '✗';
  }

  &.checkbox li::before {
    @apply text-social-500 mr-2 text-xl font-bold;
    content: '✅';
  }

  li::before {
    @apply text-digital-500 mr-2 text-xl font-bold;
    content: '✓';
  }
}

.circle {
  @apply inline-flex mr-2 justify-center items-center text-center rounded-full text-white bg-digital-600;
  width: 40px;
  height: 40px;
}

a {
  text-decoration: underline;
}

td {
  @apply p-2;
}

th {
  @apply font-semibold py-2;
}

tbody {
  & > tr:nth-child(even) {
    @apply bg-digital-50/50;
  }

  & > tr:nth-child(odd) {
    @apply bg-digital-50;
  }
}
</style>
