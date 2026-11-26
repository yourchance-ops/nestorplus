<script setup lang="ts">
import TopicCard from '@/components/TopicCard.vue'
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCamera,
  faComment,
  faMagnifyingGlass,
  faRobot,
  faShield,
  faWrench,
  faDesktop,
  faListCheck,
  faSmile,
  faThumbsUp,
  faSeedling,
  faHandshake,
  faWeightHanging,
  faStar,
  faHeart,
  faUsers,
  faClock,
  faShoppingCart,
  faLightbulb,
  faSun,
  faEdit,
  faBox,
  faSyncAlt,
  faGraduationCap,
  faChartBar,
  faEye,
  faBrain,
  faHandSparkles,
  faBullhorn,
  faChartLine,
  faHome,
} from '@fortawesome/free-solid-svg-icons'

const topics = [
  {
    title: 'Jak hledat a hodnotit informace',
    description: 'Internet je jako obrovská knihovna, kde najdete informace o všem možném',
    link: '/digitalni/digcomp/hledani',
    icon: faMagnifyingGlass,
  },
  {
    title: 'Jak komunikovat a nakupovat',
    description:
      'Díky internetu můžete zůstat v kontaktu s rodinou a přáteli, vyřizovat věci na úřadech, v bance a nakupovat – vše z pohodlí domova',
    link: '/digitalni/digcomp/komunikace',
    icon: faComment,
  },
  {
    title: 'Jak vytvářet fotky a texty',
    description: 'Můžete vytvořit krásné fotoalbum pro rodinu, napsat dopis nebo upravit fotku',
    link: '/digitalni/digcomp/multimedia',
    icon: faCamera,
  },
  {
    title: 'Jak se chránit před podvodníky',
    description:
      'Podvodníci se často zaměřují na seniory. Naučíte se, jak je poznat a jak ochránit své peníze',
    link: '/digitalni/digcomp/podvody',
    icon: faShield,
  },
  {
    title: 'Když něco nefunguje v digisvětě',
    description: 'Nebojte se, když něco přestane fungovat. Většina problémů se dá snadno vyřešit',
    link: '/digitalni/digcomp/diagnostika',
    icon: faWrench,
  },
  {
    title: 'Umělá inteligence – váš pomocník',
    description: 'Umělá inteligence (zkráceně AI) je jako chytrý pomocník v počítači nebo telefonu',
    link: '/digitalni/digcomp/ai',
    icon: faRobot,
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
          { name: 'Jak na počítače a internet', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full digcomp-guide">
        <h1 class="font-semibold">
          <font-awesome-icon class="text-digital-500" :icon="faDesktop"></font-awesome-icon> Jak na
          počítače a internet
          <span class="block mt-2 text-xl font-normal">Srozumitelný průvodce pro seniory</span>
        </h1>

        <section aria-labelledby="guide-section-1">
          <h2 id="guide-section-1">
            <font-awesome-icon class="text-digital-500" :icon="faListCheck"></font-awesome-icon> O
            čem je tato příručka
          </h2>
          <p>
            Tato příručka vám pomůže naučit se používat počítač, tablet nebo chytrý telefon. Je
            určena pro vás, kteří jste dosud s těmito přístroji moc nepracovali, nebo byste se rádi
            naučili něco nového.
            <font-awesome-icon class="text-digital-500" :icon="faSmile"></font-awesome-icon>
          </p>
          <p>
            Všechno je napsáno jednoduše a srozumitelně. Nemusíte se bát žádných složitých pojmů –
            všechno vám vysvětlíme pomalu a krok za krokem.
            <font-awesome-icon class="text-digital-500" :icon="faThumbsUp"></font-awesome-icon>
          </p>

          <h3>
            <font-awesome-icon class="text-digital-500" :icon="faChartBar"></font-awesome-icon> Jak
            rozumět tabulkám
          </h3>
          <div>
            V příručce najdete tabulky, které ukazují, co se můžete naučit. Každá dovednost má čtyři
            úrovně:
          </div>
          <ul class="term-grid digital guide-cards" role="list">
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faSeedling"></font-awesome-icon>
                Začínám:
              </div>
              <div>Teprve se seznamuji s tématem, potřebuji hodně pomoci.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faHandshake"></font-awesome-icon>
                S pomocí zvládnu:
              </div>
              <div>Už něco umím, ale občas potřebuji poradit.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon
                  class="text-digital-500"
                  :icon="faWeightHanging"
                ></font-awesome-icon>
                Zvládnu sám/sama:
              </div>
              <div>Umím to udělat bez cizí pomoci.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faStar"></font-awesome-icon>
                Pomáhám ostatním:
              </div>
              <div>Umím to tak dobře, že mohu poradit i ostatním.</div>
            </li>
          </ul>
          <Highlight>
            <font-awesome-icon class="text-digital-500" :icon="faHeart"></font-awesome-icon> Není
            nutné dosáhnout nejvyšší úrovně! Cílem je, abyste zvládli to, co potřebujete pro svůj
            každodenní život.
          </Highlight>
        </section>

        <section aria-labelledby="guide-section-2">
          <h2 id="guide-section-2">
            <font-awesome-icon class="text-digital-500" :icon="faLightbulb"></font-awesome-icon>
            Proč se to učit
          </h2>
          <div>Když se naučíte základní práce s počítačem a internetem, získáte spoustu výhod:</div>
          <ul class="term-grid digital guide-cards" role="list">
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faUsers"></font-awesome-icon>
                Budete v kontaktu s rodinou:
              </div>
              <div>Můžete si volat s vnoučaty přes obrazovku, posílat fotky a zprávy.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faClock"></font-awesome-icon>
                Ušetříte čas:
              </div>
              <div>
                Můžete vyřizovat bankovnictví, objednávat se k lékaři nebo nakupovat z domova.
              </div>
            </li>
            <li>
              <div>
                <font-awesome-icon
                  class="text-digital-500"
                  :icon="faShoppingCart"
                ></font-awesome-icon>
                Nakupíte z domova:
              </div>
              <div>
                V e-shopech koupíte potraviny, léky i dárky – vše vám přivezou až ke dveřím.
              </div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faShield"></font-awesome-icon>
                Budete v bezpečí:
              </div>
              <div>Naučíte se poznat podvodníky a chránit své peníze.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faRobot"></font-awesome-icon>
                Budete mít chytrého pomocníka:
              </div>
              <div>Umělá inteligence vám pomůže s psaním, překládáním i hledáním odpovědí.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon
                  class="text-digital-500"
                  :icon="faWeightHanging"
                ></font-awesome-icon>
                Zůstanete samostatní:
              </div>
              <div>Nebudete závislí na pomoci druhých při běžných věcech.</div>
            </li>
          </ul>
        </section>

        <section aria-labelledby="guide-section-3">
          <h2 id="guide-section-3">
            <font-awesome-icon class="text-digital-500" :icon="faBrain"></font-awesome-icon> Jak se
            v našem věku učíme
          </h2>
          <p>
            Vědci zjistili, že náš mozek se v průběhu života mění. Po šedesátce pracuje trochu jinak
            než v mládí – a to je úplně v pořádku! Znamená to, že se učíme trochu jinak, ne hůř.
            <font-awesome-icon class="text-digital-500" :icon="faStar"></font-awesome-icon>
          </p>

          <h3>
            <font-awesome-icon class="text-digital-500" :icon="faHandSparkles"></font-awesome-icon>
            Co to pro nás znamená
          </h3>
          <ul class="term-grid digital guide-cards" role="list">
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faBox"></font-awesome-icon> Učíme
                se lépe po menších částech:
              </div>
              <div>Lepší je probrat jednu věc pořádně než pět věcí narychlo.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faSyncAlt"></font-awesome-icon>
                Potřebujeme víc času:
              </div>
              <div>A to je v pořádku. Není kam spěchat.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faSyncAlt"></font-awesome-icon>
                Opakování pomáhá:
              </div>
              <div>Když si něco zkusíme vícekrát, lépe si to zapamatujeme.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon
                  class="text-digital-500"
                  :icon="faGraduationCap"
                ></font-awesome-icon>
                Zkušenosti jsou výhoda:
              </div>
              <div>Máme životní zkušenosti, které nám pomáhají pochopit nové věci.</div>
            </li>
          </ul>

          <aside class="box digital mt-6">
            <h3 class="mt-0">
              <font-awesome-icon class="text-digital-500" :icon="faUsers"></font-awesome-icon> Po
              osmdesátce
            </h3>
            <p>
              Ve vyšším věku jsou rozdíly mezi lidmi větší. Někdo se učí rychle, jiný pomaleji –
              obojí je normální. Důležité je učit se vlastním tempem a zaměřit se na to, co opravdu
              potřebujete.
              <font-awesome-icon class="text-digital-500" :icon="faSun"></font-awesome-icon>
            </p>
          </aside>
        </section>

        <section aria-labelledby="guide-section-4">
          <h2 id="guide-section-4">
            <font-awesome-icon class="text-digital-500" :icon="faEdit"></font-awesome-icon> Jak se
            budeme učit
          </h2>
          <div>V této příručce dodržujeme tyto zásady:</div>
          <ul class="term-grid digital guide-cards" role="list">
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faEye"></font-awesome-icon> Velké
                písmo a přehledné tabulky:
              </div>
              <div>Vše je připraveno tak, abyste to dobře viděli.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faBullhorn"></font-awesome-icon>
                Žádná cizí slova:
              </div>
              <div>Používáme běžnou češtinu. Když se objeví nějaký pojem, hned ho vysvětlíme.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faChartLine"></font-awesome-icon>
                Od jednoduchého ke složitějšímu:
              </div>
              <div>Začneme od úplných základů a postupně přidáváme.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faHome"></font-awesome-icon>
                Praktické příklady ze života:
              </div>
              <div>Učíme se na věcech, které opravdu využijete.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faSmile"></font-awesome-icon>
                Žádný stres:
              </div>
              <div>Chyby jsou normální a nikoho nebudeme hodnotit.</div>
            </li>
            <li>
              <div>
                <font-awesome-icon class="text-digital-500" :icon="faSyncAlt"></font-awesome-icon>
                Hodně opakování:
              </div>
              <div>K důležitým věcem se budeme vracet.</div>
            </li>
          </ul>
        </section>

        <section aria-labelledby="guide-section-5">
          <h2 id="guide-section-5">Oblasti</h2>
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-3 w-full">
            <TopicCard
              v-for="value in topics"
              :key="value.title"
              :description="value.description"
              :icon="value.icon"
              :title="value.title"
              :link="value.link"
            />
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.digcomp-guide > section {
  @apply mt-10;
}

.guide-cards {
  @apply mt-4;
}

.guide-cards > li {
  @apply leading-relaxed;
}

.guide-cards > li > :first-child {
  @apply flex items-start gap-2;
}

.guide-cards > li > :first-child > svg {
  @apply w-5 shrink-0 mt-1;
}

.box > p:last-child {
  @apply mb-0;
}
</style>
