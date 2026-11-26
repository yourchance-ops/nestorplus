<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import Highlight from '@/components/Highlight.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faTriangleExclamation,
  faPhone,
  faPills,
  faClock,
  faCalendarXmark,
  faCircleXmark,
  faUsers,
  faBoxArchive,
  faHourglassHalf,
  faTablets,
  faCapsules,
  faBed,
  faFaceFrown,
  faBrain,
  faDroplet,
  faMortarPestle,
  faNotesMedical,
  faListCheck,
  faClipboardList,
  faHandshake,
  faUserDoctor,
  faCircleQuestion,
} from '@fortawesome/free-solid-svg-icons'
import img1 from '@/assets/health/bezpecne-uzivani-leku/image1.jpeg'
import img2 from '@/assets/health/bezpecne-uzivani-leku/image2.png'
import img3 from '@/assets/health/bezpecne-uzivani-leku/image3.png'
import img4 from '@/assets/health/bezpecne-uzivani-leku/image4.png'
import img5 from '@/assets/health/bezpecne-uzivani-leku/image5.png'
import img6 from '@/assets/health/bezpecne-uzivani-leku/image6.jpeg'
import img7 from '@/assets/health/bezpecne-uzivani-leku/image7.png'
import img8 from '@/assets/health/bezpecne-uzivani-leku/image8.png'
import img9 from '@/assets/health/bezpecne-uzivani-leku/image9.png'

const lekoveFormy = [
  { forma: 'Tableta', popis: 'Polyká se celá a zapíjí vodou.', priklad: 'Paralen' },
  {
    forma: 'Potahovaná tableta',
    popis: 'Má ochranný obal. Obvykle se nedrtí ani nekouše.',
    priklad: 'Ibalgin',
  },
  { forma: 'Šumivá tableta', popis: 'Rozpustí se ve sklenici vody.', priklad: 'Vitamin C' },
  {
    forma: 'Kapsle',
    popis: 'Obsahuje prášek nebo granule. Polyká se celá.',
    priklad: 'Probiotika',
  },
  {
    forma: 'Tvrdá želatinová kapsle',
    popis: 'Obvykle se neotvírá.',
    priklad: 'Omeprazol, Helicid',
  },
  { forma: 'Měkká kapsle', popis: 'Obsahuje tekutinu nebo olej. Nekousat.', priklad: 'Omega-3' },
  {
    forma: 'Sirup',
    popis: 'Tekutý lék. Odměřuje se přiloženou odměrkou.',
    priklad: 'Sirup proti kašli',
  },
  { forma: 'Kapky', popis: 'Počítají se po kapkách.', priklad: 'Vigantol' },
  { forma: 'Sprej', popis: 'Aplikuje se do nosu nebo úst.', priklad: 'Nitroglycerin' },
  { forma: 'Inhalátor', popis: 'Léčivo se vdechuje do plic.', priklad: 'Ventolin' },
  { forma: 'Čípek', popis: 'Zavádí se do konečníku.', priklad: 'Glycerinové čípky' },
  { forma: 'Vaginální tableta / čípek', popis: 'Zavádí se do pochvy.', priklad: 'Canesten' },
  { forma: 'Mast', popis: 'Mastnější, vhodná na suchou pokožku.', priklad: 'Imazol' },
  { forma: 'Krém', popis: 'Lehčí než mast, dobře se vstřebává.', priklad: 'Hydrokortizon' },
  { forma: 'Gel', popis: 'Chladí, používá se na svaly nebo klouby.', priklad: 'Voltaren Emulgel' },
  {
    forma: 'Náplast',
    popis: 'Léčivo se vstřebává přes kůži několik hodin až dní.',
    priklad: 'Fentanyl, Voltaren',
  },
  { forma: 'Injekce', popis: 'Podává zdravotník nebo po zaškolení pacient.', priklad: 'Inzulin' },
]

const chyby = [
  { text: 'Vynechávání dávek', icon: faCalendarXmark },
  { text: 'Užití dvojité dávky při zapomenutí léku', icon: faTablets },
  { text: 'Samovolné vysazení léčby', icon: faCircleXmark },
  { text: 'Změna dávkování bez doporučení lékaře', icon: faTriangleExclamation },
  { text: 'Užívání léků podle rady známých či rodinných příslušníků', icon: faUsers },
  { text: 'Užívání prošlých léků', icon: faBoxArchive },
  {
    text: 'Nedodržování doporučených časových rozestupů mezi jednotlivými dávkami',
    icon: faHourglassHalf,
  },
]

const lekyPady = [
  { text: 'léky na spaní', icon: faBed },
  { text: 'léky proti úzkosti', icon: faFaceFrown },
  { text: 'silné léky proti bolesti (opioidy)', icon: faPills },
  { text: 'některá antidepresiva', icon: faBrain },
  { text: 'antipsychotika', icon: faMortarPestle },
  { text: 'některé léky na vysoký krevní tlak', icon: faDroplet },
  { text: 'močopudné léky', icon: faNotesMedical },
]

const antibiotikaZasady = [
  { text: 'Užívejte antibiotika přesně podle pokynů lékaře.', spravne: true, icon: faUserDoctor },
  { text: 'Dodržujte doporučené časové rozestupy mezi dávkami.', spravne: true, icon: faClock },
  {
    text: 'Dobírejte celé předepsané balení, i když se cítíte lépe.',
    spravne: true,
    icon: faListCheck,
  },
  {
    text: 'Zapíjejte je vodou, pokud lékař nebo lékárník nedoporučí jinak.',
    spravne: true,
    icon: faDroplet,
  },
  {
    text: 'Neužívejte antibiotika z předchozí léčby ani je nepůjčujte jiným lidem.',
    spravne: false,
    icon: faBoxArchive,
  },
  { text: 'Nepřerušujte léčbu bez porady s lékařem.', spravne: false, icon: faCircleXmark },
]

const doporuceniSeniorum = [
  { text: 'Mějte aktuální seznam všech užívaných léků a doplňků.', icon: faClipboardList },
  { text: 'Používejte lékový organizér, pokud užíváte více léků.', icon: faCapsules },
  {
    text: 'Při každé návštěvě lékaře nebo lékárníka sdělte, jaké léky a doplňky užíváte.',
    icon: faHandshake,
  },
  {
    text: 'Pokud si nejste jistí správným užíváním, vždy se zeptejte zdravotníka.',
    icon: faCircleQuestion,
  },
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Nejčastější onemocnění', to: '/zdravotni/nejcastejsi-onemocneni' },
          { name: 'Bezpečné užívání léků', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold leading-[2rem]">
          Bezpečné užívání léků<br />
          <span class="text-lg">Praktický průvodce pro seniory</span>
        </h1>

        <img-lightbox :src="img1" alt="Bezpečné užívání léků" />

        <h2>Lékové formy – jaké existují a jak je správně používat</h2>
        <div class="rounded-2xl overflow-hidden border border-health-200 flex flex-col">
          <table class="w-full border-collapse">
            <thead class="bg-health-200">
              <tr>
                <th class="text-left p-3 font-semibold border-b-2 border-health-300">
                  Léková forma
                </th>
                <th class="text-left p-3 font-semibold border-b-2 border-health-300">Popis</th>
                <th class="text-left p-3 font-semibold border-b-2 border-health-300">Příklad</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(item, i) in lekoveFormy"
                :key="item.forma"
                :class="i % 2 === 0 ? 'bg-white' : 'bg-health-50'"
              >
                <td class="p-3 border-b border-health-100 font-medium">{{ item.forma }}</td>
                <td class="p-3 border-b border-health-100">{{ item.popis }}</td>
                <td class="p-3 border-b border-health-100">{{ item.priklad }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="text-sm text-gray-500">
          Zdroj: Lékové formy | Blog - GigaLékárna.cz –
          <a
            href="https://www.gigalekarna.cz/blog/lekove-formy/"
            target="_blank"
            rel="noopener noreferrer"
            >www.gigalekarna.cz/blog/lekove-formy/</a
          >
        </p>

        <img-lightbox :src="img2" alt="Lékové formy" />
        <img-lightbox :src="img3" alt="Lékové formy" />
        <img-lightbox :src="img4" alt="Lékové formy" />

        <h2>Léky nalačno, s jídlem nebo po jídle</h2>
        <p>
          To, kdy lék užíváte, může významně ovlivnit jeho účinnost i bezpečnost. Některé léky je
          potřeba užívat nalačno, jiné během jídla nebo po jídle. Důvodem je způsob, jakým se léčivo
          vstřebává do organismu. Pokud není doporučený způsob užívání dodržen, může být účinek léku
          slabší, léčba nemusí být dostatečně účinná nebo se mohou častěji objevit nežádoucí účinky.
          Proto se vždy řiďte pokyny lékaře, lékárníka nebo příbalovým letákem.
        </p>

        <h3>Lék nalačno</h3>
        <p>
          Lék nalačno se obvykle užívá 30–60 minut před jídlem nebo nejméně 2 hodiny po jídle.
          Prázdný žaludek umožní lepší vstřebání některých léčiv, protože potrava by jejich účinek
          mohla zpomalit nebo snížit. Mezi léky, které se často užívají nalačno, patří například
          léky na sníženou funkci štítné žlázy (levothyroxin-Euthyrox), některé léky na žaludek nebo
          některá antibiotika. Tyto léky je vhodné zapít sklenicí čisté vody a po jejich užití
          počkat s jídlem podle doporučeného časového odstupu.
        </p>

        <img-lightbox :src="img5" alt="Léky nalačno, s jídlem nebo po jídle" />

        <h3>Lék s jídlem</h3>
        <p>
          Pokud je u léku uvedeno, že se má užívat s jídlem, znamená to, že jej máte užít během
          jídla nebo bezprostředně po několika soustech. Jídlo může chránit žaludeční sliznici před
          podrážděním, zmírnit nevolnost a u některých léčiv dokonce zlepšit jejich vstřebávání.
          Dodržení tohoto doporučení může přispět k lepší snášenlivosti léčby a snížit výskyt
          nežádoucích účinků.
        </p>

        <h3>Lék po jídle</h3>
        <p>
          Některé léky se doporučuje užívat po jídle, zpravidla 15–30 minut po jeho skončení. Plný
          žaludek pomáhá chránit trávicí trakt a snižuje riziko podráždění žaludku. Díky tomu je
          léčba pro pacienta šetrnější a lék bývá lépe snášen.
        </p>

        <h3>Čím léky zapíjet</h3>
        <p>
          Velmi důležité je také vědět, čím léky zapíjet. Nejvhodnější je vždy čistá voda, ideálně
          přibližně jedna sklenice (asi 200 ml). Voda pomáhá léku bezpečně projít jícnem do žaludku
          a podporuje jeho správné vstřebávání. Naopak některé nápoje mohou účinek léčiv ovlivnit.
          Alkohol může zesílit nebo naopak oslabit účinek léků a zvýšit riziko nežádoucích účinků.
          Grapefruitová šťáva může u některých léčiv výrazně zvýšit jejich množství v krvi a
          způsobit zdravotní komplikace. Mléko a mléčné výrobky mohou snížit vstřebávání některých
          antibiotik, a tím i jejich účinnost. Také káva, černý nebo zelený čaj a energetické nápoje
          mohou u některých léčiv ovlivnit jejich vstřebávání nebo účinek.
        </p>

        <h3>Shrnutí</h3>
        <p>
          Pamatujte, že správný čas užití léku je stejně důležitý jako správná dávka. Dodržujte
          doporučení, zda máte lék užít nalačno, s jídlem nebo po jídle, většinu léků zapíjejte
          čistou vodou a v případě nejasností se vždy poraďte s lékařem nebo lékárníkem. Nikdy sami
          neměňte způsob užívání předepsaného léku.
        </p>

        <img-lightbox :src="img6" alt="Čím léky zapíjet" />

        <h2>Co znamenají odborné pojmy a na co si dát pozor při užívání léků</h2>
        <p>
          Při užívání léků se můžete setkat s odbornými výrazy, kterým nemusí každý hned rozumět.
          Jejich význam však může být důležitý pro bezpečné užívání léčby.
        </p>
        <div class="term-grid health">
          <div>
            <div>Kontraindikace</div>
            <div>
              Znamená situaci, kdy se určitý lék nesmí užívat, protože by mohl poškodit zdraví.
              Důvodem může být například alergie na léčivou látku nebo závažné onemocnění jater či
              ledvin. Před zahájením léčby proto vždy informujte svého lékaře o všech onemocněních a
              alergiích.
            </div>
          </div>
          <div>
            <div>Interakce</div>
            <div>
              Ta znamená, že jeden lék může ovlivnit účinek jiného léku. Interakce ale nemusí
              vzniknout pouze mezi dvěma léky. Účinek léčby může ovlivnit také jídlo, alkohol,
              grapefruitová šťáva nebo doplňky stravy a bylinné přípravky. Proto je důležité
              informovat lékaře nebo lékárníka o všech přípravcích, které užíváte.
            </div>
          </div>
          <div>
            <div>Nežádoucí účinky</div>
            <div>
              Jde o nechtěné reakce, které se mohou během léčby objevit. Mezi nejčastější patří
              ospalost, nevolnost, průjem, zácpa, bolest hlavy nebo kožní vyrážka. Většina
              nežádoucích účinků bývá mírná a po ukončení léčby odezní. Pokud jsou však obtíže
              výrazné nebo přetrvávají, obraťte se na svého lékaře.
            </div>
          </div>
          <div>
            <div>Alergická reakce</div>
            <div>
              Může se projevit vyrážkou, svěděním, otokem rtů, jazyka nebo obličeje a někdy také
              dušností. Pokud se po užití léku objeví potíže s dýcháním nebo výrazný otok obličeje,
              volejte ihned zdravotnickou záchrannou službu na čísle 155.
            </div>
          </div>
        </div>

        <img-lightbox :src="img7" alt="Odborné pojmy při užívání léků" />

        <h2>Nejčastější chyby při užívání léků</h2>
        <Highlight class="font-semibold text-xl mx-auto">
          <div class="flex items-center gap-4">
            <font-awesome-icon
              :icon="faTriangleExclamation"
              class="text-3xl text-health-500 shrink-0"
            />
            <div>
              Správné užívání léků je stejně důležité jako jejich výběr. Mezi nejčastější chyby
              patří vynechávání dávek, užití dvojité dávky při zapomenutí léku, samovolné vysazení
              léčby nebo změna dávkování bez doporučení lékaře. Chybou je také užívání léků podle
              rady známých či rodinných příslušníků, užívání prošlých léků nebo nedodržování
              doporučených časových rozestupů mezi jednotlivými dávkami.
            </div>
          </div>
        </Highlight>
        <div class="term-grid health">
          <div v-for="(chyba, i) in chyby" :key="i">
            <div class="flex items-center gap-3">
              <font-awesome-icon
                class="p-3 h-8 w-8 rounded-full bg-health-500 text-white shrink-0"
                :icon="chyba.icon"
                aria-hidden="true"
              />
              <span>{{ chyba.text }}</span>
            </div>
          </div>
        </div>

        <h2>Na co si dát pozor při užívání léků</h2>
        <div class="term-grid health">
          <div>
            <div>Grapefruit a grapefruitová šťáva</div>
            <div>
              Mohou zvýšit množství některých léčiv v krvi a tím zvýšit riziko nežádoucích účinků.
              Týká se to například některých léků na cholesterol, vysoký krevní tlak nebo srdeční
              onemocnění.
            </div>
          </div>
          <div>
            <div>Mléko a mléčné výrobky</div>
            <div>
              Nejsou vhodné k zapíjení některých antibiotik, například tetracyklinů nebo
              fluorochinolonů. Vápník obsažený v mléce může snížit vstřebávání těchto léků a tím i
              jejich účinnost.
            </div>
          </div>
          <div>
            <div>Alkohol</div>
            <div>
              Velmi nevhodné je kombinovat léky s alkoholem. Alkohol může zesílit účinek některých
              léků, zvýšit ospalost, zpomalit reakce, zvýšit riziko pádů a u některých léčiv také
              poškodit játra.
            </div>
          </div>
        </div>

        <h2>Léky a riziko pádů u seniorů</h2>
        <p>
          S přibývajícím věkem se zvyšuje citlivost organismu na některé léky. Některé z nich mohou
          způsobovat závratě, ospalost, zmatenost, pokles krevního tlaku nebo nejistotu při chůzi.
          To významně zvyšuje riziko pádu a následného úrazu.
        </p>
        <p>
          Mezi léky, které mohou riziko pádů zvyšovat, patří zejména léky na spaní, léky proti
          úzkosti, silné léky proti bolesti (opioidy), některá antidepresiva, antipsychotika,
          některé léky na vysoký krevní tlak a močopudné léky.
        </p>
        <div class="term-grid health">
          <div v-for="(lek, i) in lekyPady" :key="i">
            <div class="flex items-center gap-3">
              <font-awesome-icon
                class="p-3 h-8 w-8 rounded-full bg-health-500 text-white shrink-0"
                :icon="lek.icon"
                aria-hidden="true"
              />
              <span>{{ lek.text }}</span>
            </div>
          </div>
        </div>
        <p>
          Pokud po nasazení nového léku pociťujete závratě, nejistotu při chůzi nebo nadměrnou
          ospalost, nepřestávejte lék užívat sami. Co nejdříve kontaktujte svého lékaře nebo
          lékárníka. V mnoha případech lze léčbu upravit tak, aby byla bezpečnější a zároveň zůstala
          účinná.
        </p>

        <img-lightbox :src="img8" alt="Léky a riziko pádů u seniorů" />

        <h2>Generický a obchodní název léku</h2>
        <p>
          Možná jste si všimli, že stejný lék může mít různé názvy. Je to proto, že každý lék má
          generický (obecný) název a obchodní název.
        </p>
        <div class="term-grid health">
          <div>
            <div>Generický název</div>
            <div>
              Označuje účinnou látku, která zajišťuje léčebný účinek. Například paracetamol je
              účinná látka používaná ke snížení horečky a úlevě od bolesti.
            </div>
          </div>
          <div>
            <div>Obchodní název</div>
            <div>
              Je název, pod kterým lék vyrábí a prodává konkrétní farmaceutická společnost. Léky
              Paralen a Panadol mají různé obchodní názvy, ale obsahují stejnou účinnou látku –
              paracetamol. Při správném dávkování proto působí stejně.
            </div>
          </div>
        </div>
        <Highlight class="font-semibold text-xl mx-auto">
          <div class="flex items-center gap-4">
            <font-awesome-icon
              :icon="faTriangleExclamation"
              class="text-3xl text-health-500 shrink-0"
            />
            <div>
              V lékárně můžete někdy dostat jinou krabičku, než na jakou jste zvyklí. Neznamená to
              však, že dostáváte jiný lék. Důležité je zkontrolovat účinnou látku a její sílu
              (například 500 mg nebo 1000 mg). Pokud si nejste jistí, zeptejte se lékárníka. Nikdy
              neužívejte současně dva léky se stejnou účinnou látkou, pokud Vám to nedoporučil lékař
              – mohlo by dojít k předávkování.
            </div>
          </div>
        </Highlight>

        <h2>Antibiotika – proč je užívat správně?</h2>
        <p>
          Antibiotika jsou léky určené k léčbě bakteriálních infekcí. Na virová onemocnění, jako je
          nachlazení, chřipka nebo většina bolestí v krku, neúčinkují.
        </p>

        <h3>Proč je důležité dodržovat časové rozestupy?</h3>
        <p>
          Antibiotika je potřeba užívat v pravidelných intervalech, například každých 8 nebo 12
          hodin. Jen tak zůstává v krvi dostatečné množství léčiva, které dokáže bakterie účinně
          ničit. Pokud dávku vynecháte nebo ji užijete pozdě, může být léčba méně účinná.
        </p>
        <p>
          <strong>Příklad:</strong> Pokud máte antibiotika užívat po 8 hodinách, můžete si je vzít
          například v 6:00, 14:00 a 22:00 hodin.
        </p>

        <h3>Proč je nutné antibiotika dobrat?</h3>
        <p>
          I když se po několika dnech cítíte lépe, neznamená to, že jsou všechny bakterie zničeny.
          Pokud léčbu ukončíte předčasně, mohou některé bakterie přežít a infekce se může vrátit.
          Zároveň se zvyšuje riziko vzniku antibiotické rezistence, kdy bakterie přestanou být na
          antibiotika citlivé a jejich léčba bude v budoucnu obtížnější.
        </p>

        <h3>Důležité zásady při užívání antibiotik</h3>
        <div class="term-grid health">
          <div v-for="(zasada, i) in antibiotikaZasady" :key="i">
            <div class="flex items-center gap-3">
              <font-awesome-icon
                class="p-3 h-8 w-8 rounded-full shrink-0"
                :class="zasada.spravne ? 'bg-green-500 text-white' : 'bg-red-500 text-white'"
                :icon="zasada.icon"
                aria-hidden="true"
              />
              <span>{{ zasada.text }}</span>
            </div>
          </div>
        </div>

        <img-lightbox :src="img9" alt="Antibiotika" />

        <h2>Doporučení pro seniory</h2>
        <div class="term-grid health">
          <div v-for="(tip, i) in doporuceniSeniorum" :key="i">
            <div class="flex items-center gap-3">
              <font-awesome-icon
                class="p-3 h-8 w-8 rounded-full bg-health-500 text-white shrink-0"
                :icon="tip.icon"
                aria-hidden="true"
              />
              <span>{{ tip.text }}</span>
            </div>
          </div>
        </div>

        <highlight class="font-semibold text-xl mx-auto">
          <div class="flex items-center gap-4">
            <font-awesome-icon :icon="faPhone" class="text-3xl text-health-500 shrink-0" />
            <div>
              Nezapomeňte: správné užívání léků je klíčem k bezpečné a účinné léčbě. Vždy se řiďte
              pokyny lékaře a lékárníka, dodržujte doporučené dávkování a v případě jakýchkoliv
              nejasností se neváhejte zeptat.
            </div>
          </div>
        </highlight>
      </div>
    </div>
  </div>
</template>
