<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import PointQuiz from '@/components/PointQuiz.vue'
import Highlight from '@/components/Highlight.vue'
import { QuizPointQuestion, type QuizPointAnswer } from '@/models/models'
import { ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCircleQuestion, faLightbulb, faVideo } from '@fortawesome/free-solid-svg-icons'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import videoSrc from '@/assets/health/dusevni-hygiena/dusevni-hygiena.mp4'
import subtitlesSrc from '@/assets/health/dusevni-hygiena/dusevni-hygiena.cs.vtt?url'

const answers: QuizPointAnswer[] = [
  {
    points: 1,
    text: 'Téměř vždy',
  },
  {
    points: 2,
    text: 'Často',
  },
  {
    points: 3,
    text: 'Málokdy',
  },
  {
    points: 4,
    text: 'Téměř nikdy',
  },
]

const questions: QuizPointQuestion[] = [
  {
    answers: answers,
    question: 'Když nemohu dělat věci po svém, vadí mi to.',
  },
  {
    answers: answers,
    question: 'Když jde někdo přede mnou pomalu a brání mi v rychlé cestě, rozčiluje mě to.',
  },
  {
    answers: answers,
    question: 'Vadí mi, když jsou mé plány závislé na druhých.',
  },
  {
    answers: answers,
    question: 'Snažím se vyhnout návalům a frontám, jak jen to jde.',
  },
  {
    answers: answers,
    question: 'Hádky mě rozčilují a musím o nich přemýšlet ještě dlouho.',
  },
  {
    answers: answers,
    question: 'Když se nedaří, co si naplánuji, rozčiluje mě to.',
  },
  {
    answers: answers,
    question: 'K životu i k práci potřebuji hodně místa.',
  },
  {
    answers: answers,
    question: 'Nesnáším vyrušování.',
  },
  {
    answers: answers,
    question: 'Nesnáším čekání.',
  },
]

const symptomAnswers: QuizPointAnswer[] = [
  {
    points: 1,
    text: 'Ano',
  },
  {
    points: 0,
    text: 'Ne',
  },
]

const symptoms = [
  'Třes rukou',
  'Potíže s rozhodováním',
  'Zvýšené pocení',
  'Zvýšené starosti o každou maličkost',
  'Tiky (záškuby obličejových svalů)',
  'Zvýšená nedůvěřivost k blízkým lidem',
  'Zvýšená reakce na zvuky',
  'Problémy s lidmi',
  'Podrážděnost',
  'Změna postojů k okolí (veselý člověk se stane samotářem)',
  'Nervozita',
  'Zapomínání na povinnosti, schůzky',
  'Hádavost',
  'Ztráta zájmů, koníčků',
  'Pocity úzkosti',
  'Snížený zájem o citový a sexuální život',
  'Deprese',
  'Pocit, že blízcí lidé mi jdou na nervy',
  'Pocity, že „nejste sami sebou“',
  'Problémy se spánkem',
  'Vysýchání v ústech',
  'Nechutenství nebo naopak přejídání (a přírůstek váhy)',
  'Potíže s trávením',
  'Plačtivost',
  'Pocit „nedostatku vzduchu“',
  'Točení hlavy',
  'Časté bolesti na hrudi',
  'Nutkání utéct, schovat se, zalézt do ústraní',
  'Chvění u srdce',
  'Únava',
  'Slabost',
  'Bolesti hlavy',
  'Bolesti bez chorobné příčiny',
  'Bolesti v zádech',
]
const symptomQuestions = symptoms.map(
  (s) => new QuizPointQuestion(`Obtěžují Vás následující příznaky?\n${s}`, symptomAnswers),
)

const quizPoints = ref(0)
const symptomPoints = ref<number | null>(null)
function completeQuiz(points: number[]) {
  quizPoints.value = points.reduce((s, p) => s + p)
}

function completeSymptomQuiz(points: number[]) {
  symptomPoints.value = points.reduce((s, p) => s + p, 0)
}
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Prevence', to: '/zdravotni/prevence' },
          { name: 'Duševní hygiena a prevence stresu', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Duševní hygiena a prevence stresu</h1>
        <p>
          Stres je všudypřítomným společníkem. Nikdo jej neviděl, nelze jej fyzicky uchopit, a nelze
          mu ani utéct, odstranit jej ze života, vyhnout se mu, ani jej dlouhodobě přehlížet.
        </p>
        <h2 class="flex items-baseline gap-3">
          <FontAwesomeIcon :icon="faVideo" class="shrink-0 text-health-600" aria-hidden="true" />
          <span>Jak pečovat o duševní pohodu a předcházet stresu</span>
        </h2>
        <VideoWithTelemetry
          :src="videoSrc"
          :subtitles="{ src: subtitlesSrc, language: 'cs', label: 'Čeština' }"
          video-id="health-dusevni-hygiena"
        />
        <h2>A jak se tedy stresu účinně bránit?</h2>
        <ol class="tip-list health two-cols ml-4 md:ml-0">
          <li>
            Zkuste myslet také trošku sami na sebe a pracujte se svými emocemi.
            <div class="tip">
              <div class="font-semibold mb-2">
                <font-awesome-icon
                  class="text-yellow-400 me-1"
                  :icon="faLightbulb"
                  aria-hidden="true"
                ></font-awesome-icon>
                Tip na aktivitu
              </div>
              Zkuste si udělat hudební vzpomínku - vyberte si píseň, kterou máte rádi a kousek si
              zazpívejte. Můžete se i jemně pohupovat do rytmu.
              <span class="italic">Hudba zlepšuje náladu a snižuje napětí.</span>
            </div>
          </li>
          <li>
            Berte život s humorem a smějte se. Smích totiž napomáhá uvolnění emocí a napětí.
            <div class="tip">
              <div class="font-semibold mb-2">
                <font-awesome-icon
                  class="text-yellow-400 me-1"
                  :icon="faLightbulb"
                  aria-hidden="true"
                ></font-awesome-icon>
                Tip na aktivitu
              </div>
              Nastavte si kuchyňskou minutku nebo stopky na 60 sekund a pokuste se
              <span class="font-semibold">uměle začít smích</span>, který se obvykle rychle změní v
              opravdový. Využít můžete i úsměv do zrcadla nebo „nakažlivý smích“ ve skupině.
              <span class="italic">Smích uvolňuje endorfiny a snižuje stresové hormony.</span>
            </div>
          </li>
          <li>Zkuste si vnést do života trochu řádu a pracujte na plánování svého času.</li>
          <li>
            Ponechte si čas na rozmyšlenou, pokud Vás čeká důležité rozhodnutí. Většina věcí se
            nemusí rozhodnout hned.
          </li>
          <li>
            Pečujte o svůj spánek, jeho kvalitu a pravidelnost.
            <div class="tip">
              <div class="font-semibold mb-2">
                <font-awesome-icon
                  class="text-yellow-400 me-1"
                  :icon="faLightbulb"
                  aria-hidden="true"
                ></font-awesome-icon>
                Tip na aktivitu
              </div>
              Zkuste si večer nebo během dne zapsat nebo říct nahlas tři maličkosti, které Vám
              udělaly radost - třeba šálek čaje, slunce za oknem nebo vtipná reklama.
              <span class="italic"
                >Podpoříte tak vnímání pozitivních momentů a možná zjistíte, že život není tak
                chmurný, jak se může zdát.</span
              >
            </div>
          </li>
          <li>
            Naučte se relaxovat, odpočívat a občas „nic nedělat“.
            <div class="tip">
              <div class="font-semibold mb-2">
                <font-awesome-icon
                  class="text-yellow-400 me-1"
                  :icon="faLightbulb"
                  aria-hidden="true"
                ></font-awesome-icon>
                Tip na aktivitu
              </div>
              Můžete si při odpočinku zahrát např. veselé bingo. Protože každý malý krok k sobě
              samému vás posiluje – dopřejte si péči, kterou si opravdu zasloužíte.
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="/health/bingo.pdf"
                class="button health mt-2"
                >Otevřít bingo</a
              >
            </div>
          </li>
          <li>Zkuste jíst v klidu, bez zbytečného ruchu.</li>
          <li>
            Zkuste se věnovat nějakému koníčku. Pokud jste už na své koníčky zapomněli, nikdy není
            pozdě si vzpomenout nebo začít s něčím novým.
          </li>
          <li>
            Pokuste se každý den najít chvíli, která bude jen a jen Vaše.
            <div class="tip">
              <div class="font-semibold mb-2">
                <font-awesome-icon
                  class="text-yellow-400 me-1"
                  :icon="faLightbulb"
                  aria-hidden="true"
                ></font-awesome-icon>
                Tip na aktivitu
              </div>
              Můžete se pokusit nakreslit si svou dnešní náladu. Fantazii se meze nekladou, využijte
              barvy, tvary (ale nesnažte se o postavy), pastelky, fixy, křídy. Až budete mít pocit,
              že máte hotovo, zkuste si obrázek pojmenovat. Netlačte na výkon, ale vnímejte sami
              sebe a své potřeby.
            </div>
          </li>
          <li>
            Nestyďte se za své city a projevy emocí.
            <div class="tip">
              <div class="font-semibold mb-2">
                <font-awesome-icon
                  class="text-yellow-400 me-1"
                  :icon="faLightbulb"
                  aria-hidden="true"
                ></font-awesome-icon>
                Tip na aktivitu
              </div>
              Zkuste si připravit „krabičku pohody“, do které vložíte např. fotku, malou vzpomínku,
              drobnost, která vás potěší, nebo cedulku s povzbudivým vzkazem, citátem.
              <span class="italic"
                >Když na vás přijdou chmury nebo stres, krabičku kdykoli na chvíli otevřete.</span
              >
            </div>
          </li>
          <li>Zkuste své povinnosti neodkládat na další den, ale vykonejte je hned.</li>
          <li>Využívejte v komunikaci asertivity, nebojte se říct ne. Je to Vaše právo.</li>
          <li>Zkuste pro sebe každý den udělat něco pěkného.</li>
        </ol>

        <h2 class="flex items-baseline gap-3">
          <FontAwesomeIcon
            :icon="faCircleQuestion"
            class="shrink-0 text-health-600"
            aria-hidden="true"
          />
          <span>Zkuste si otestovat svou trpělivost</span>
        </h2>
        <p>
          K základním protistresovým vlastnostem patří trpělivost a přizpůsobivost. Proto si je v
          následujících otázkách otestujeme. Pokuste se vždy odpovědět pravdivě dle toho, nakolik s
          daným tvrzením souhlasíte, jak často se tato situace u Vás vyskytuje.
        </p>
        <PointQuiz
          hide-answer-feedback
          @complete="completeQuiz"
          v-if="quizPoints == 0"
          :questions="questions"
          quiz-name="health-dusevni-hygiena-netrpelivost"
        />
        <Highlight class="mx-auto text-xl" v-if="quizPoints >= 20">
          Gratulujeme, dosáhli jste <span lass="font-semibold">{{ quizPoints }} bodů</span> z 36,
          což znamená že nestresujete kvůli netrpělivosti!
        </Highlight>
        <Highlight class="mx-auto text-xl" v-if="quizPoints < 20 && quizPoints > 0">
          Dosáhli jste <span class="font-semibold">{{ quizPoints }} bodů</span> z 36, je třeba se
          zamyslet nad tím, nakolik Vás do stresu dostává Vaše vlastní netrpělivost.
        </Highlight>
        <div class="italic">Volně dle: Honzák R. Jak přežít léčení. Vašut, 2013, s. 48</div>

        <h2 class="flex items-baseline gap-3">
          <FontAwesomeIcon
            :icon="faCircleQuestion"
            class="shrink-0 text-health-600"
            aria-hidden="true"
          />
          <span>Pojďte si zjistit, jak na tom se stresem jste</span>
        </h2>
        <PointQuiz
          @complete="completeSymptomQuiz"
          v-if="symptomPoints === null"
          :questions="symptomQuestions"
          quiz-name="health-dusevni-hygiena-priznaky-stresu"
          :hideAnswerFeedback="true"
        />
        <Highlight class="mx-auto text-xl" v-else-if="symptomPoints < 12">
          Odpověděli jste „Ano“ na
          <span class="font-semibold">{{ symptomPoints }} z {{ symptomQuestions.length }} otázek</span>.
          <template v-if="symptomPoints === 0">
            Neuvedli jste tedy žádný z vyjmenovaných projevů stresu.
          </template>
          <template v-else>
            Uvedli jste tedy jen malou část vyjmenovaných projevů stresu.
          </template>
        </Highlight>
        <Highlight class="mx-auto text-xl" v-else-if="symptomPoints < 20">
          Odpověděli jste „Ano“ na
          <span class="font-semibold">{{ symptomPoints }} z {{ symptomQuestions.length }} otázek</span>.
          Uvedli jste tedy více projevů stresu. Stálo by Vám za to poradit se s odborníkem.
        </Highlight>
        <Highlight class="mx-auto text-xl" v-else>
          Odpověděli jste „Ano“ na
          <span class="font-semibold">{{ symptomPoints }} z {{ symptomQuestions.length }} otázek</span>.
          Uvedli jste tedy mnoho projevů stresu. Stálo by Vám za to poradit se s odborníkem
          <span class="font-semibold">bez dalších odkladů</span>.
        </Highlight>
        <div class="italic">Zdroj: Honzák R. Jak přežít léčení. Vašut, 2013, s. 34</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tip {
  @apply mt-4 border rounded-lg bg-health-50 border-health-400 p-3;
}
</style>
