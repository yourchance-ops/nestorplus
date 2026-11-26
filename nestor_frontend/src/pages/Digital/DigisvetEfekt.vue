<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Highlight from '@/components/Highlight.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faMobileAlt } from '@fortawesome/free-solid-svg-icons'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/digitalni' },
          { name: 'Jak na nás působí digisvět', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold text-center text-5xl">
          <font-awesome-icon class="text-digital-500" :icon="faMobileAlt"></font-awesome-icon> Jak
          na nás působí digisvět?<br />
          <span class="font-regular text-3xl"
            >Co dělají počítače a telefony s naší hlavou a duší</span
          >
        </h1>
        <p><strong>Vážení čtenáři,</strong></p>
        <p>
          telefon, tablet nebo počítač nám dnes pomáhají každý den. Zavoláme vnoučatům, přečteme si
          zprávy, najdeme recept nebo jízdní řád. Možná jste si ale všimli, že po delší chvíli u
          obrazovky jste unavení, hůř usínáte nebo máte zvláštní neklid. To není náhoda a není to
          vaše chyba. Digisvět působí na hlavu i na duši každého z nás, mladých i starších. Tento
          článek vám ukáže, co se při tom děje a jak si od digisvěta vzít to dobré. Žádné složité
          pojmy, jen srozumitelné vysvětlení a praktické rady.
        </p>
        <h2>Proč je dobré tomu rozumět</h2>
        <p>
          Když víme, jak na nás telefon a počítač působí, můžeme je lépe ovládat. Lidé, kteří s
          digisvětem zacházejí s rozmyslem:
        </p>
        <ul class="checklist">
          <li>lépe spí a jsou odpočatější,</li>
          <li>snáz se soustředí na knihu, rozhovor nebo vlastní koníčky,</li>
          <li>méně se nechají vyděsit nebo zmanipulovat,</li>
          <li>mají z internetu víc radosti a méně starostí.</li>
        </ul>
        <p>
          Možná si říkáte: Ale já telefon používám jen trochu! To je skvělé. Ale zkuste si někdy
          všimnout, kolikrát za den ho vezmete do ruky jen tak, ze zvyku. Možná se budete divit.
        </p>
        <h2>Co digisvět dělá s námi</h2>
        <p>Podívejme se na nejčastější vlivy a na to, co proti nim pomáhá:</p>
        <div class="rounded-2xl overflow-x-auto border border-digital-200 flex flex-col">
          <table class="w-full">
            <thead class="bg-digital-200">
              <tr>
                <th scope="col">Oblast</th>
                <th scope="col">Co se může stát</th>
                <th scope="col">Co pomáhá</th>
              </tr>
            </thead>
            <tbody>
              <tr class="bg-digital-50">
                <td><strong>Pozornost</strong></td>
                <td>Každé pípnutí nás vytrhne z toho, co děláme</td>
                <td>Vypnout zbytečná upozornění</td>
              </tr>
              <tr class="bg-digital-50/50">
                <td><strong>Spánek</strong></td>
                <td>Světlo obrazovky říká tělu, že je ještě den</td>
                <td>Odložit telefon chvíli před spaním</td>
              </tr>
              <tr class="bg-digital-50">
                <td><strong>Nálada</strong></td>
                <td>Srovnáváme se s ostatními na sociálních sítích</td>
                <td>Pamatovat, že lidé ukazují jen to hezké</td>
              </tr>
              <tr class="bg-digital-50/50">
                <td><strong>Neklid</strong></td>
                <td>Bojíme se, že nám něco uteče, když nejsme na příjmu</td>
                <td>Připomenout si, že důležité zprávy počkají</td>
              </tr>
              <tr class="bg-digital-50">
                <td><strong>Vztahy</strong></td>
                <td>U stolu se díváme do telefonu místo na blízké</td>
                <td>Při jídle a návštěvě telefon odložit</td>
              </tr>
              <tr class="bg-digital-50/50">
                <td><strong>Rozhodování</strong></td>
                <td>Strach a spěch nás vedou k chybám</td>
                <td>Zastavit se, nadechnout, poradit se</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Highlight hide-parrot>
          <p>
            <strong>Tip:</strong> Nemusíte měnit všechno najednou. Vyberte si z tabulky jednu věc,
            která se vás týká nejvíc, a začněte s ní.
          </p>
        </Highlight>
        <Highlight>
          <div class="font-semibold">Papoušek Nestor říká:</div>
          <p>
            <em
              >Já jsem papoušek, a papoušci opakují to, co slyší nejčastěji. Víte, že telefony a
              internet to dělají podobně? Všimnou si, na co se díváte nejdéle, a pak vám nabízejí
              pořád víc toho samého. Podíváte se na jedno video s pejskem a za chvíli jich máte před
              sebou celou smečku. Není to náhoda – je to vymyšlené tak, abyste u obrazovky zůstali
              co nejdéle. Tak si to hlídejte: vy rozhodujete, kdy dost!</em
            >
          </p>
        </Highlight>
        <h2>Když telefon vyhraje nad člověkem</h2>
        <p>
          Sedíte s rodinou u stolu, ale každý kouká do svého telefonu. Tomu se dnes říká
          <strong>fabink</strong>. Možná to znáte i z druhé strany – vy něco vyprávíte a vnuk
          mezitím posouvá prstem po obrazovce. Je to nepříjemný pocit, že? Druhý člověk se cítí méně
          důležitý než přístroj.
        </p>
        <h3>Jak tomu předejít</h3>
        <ol class="list-decimal ml-6 flex flex-col gap-2">
          <li>
            <strong>Domluvte se v rodině</strong> – při společném jídle nebo návštěvě telefony
            odpočívají v jiné místnosti.
          </li>
          <li>
            <strong>Buďte příkladem</strong> – když vám zazvoní telefon během rozhovoru, řekněte
            „zavolám zpátky“.
          </li>
          <li>
            <strong>Mluvte o tom</strong> – klidně a bez výčitek. Mladí lidé si to často ani
            neuvědomují.
          </li>
          <li>
            <strong>Hledejte společnou zábavu</strong> – prohlížejte si spolu fotky nebo hrajte hru.
            Pak telefon lidi spojuje.
          </li>
          <li>
            <strong>Nebuďte na sebe přísní</strong> – každý občas sáhne po telefonu. Jde o to, aby
            to nebylo pořád.
          </li>
        </ol>
        <h2>Co říkají ostatní senioři</h2>
        <div class="md:flex justify-around gap-4">
          <blockquote class="md:mb-0 mb-2 md:w-1/2">
            <p>
              <em
                >„Dřív jsem si brala tablet do postele a koukala na videa s recepty. Pak jsem ráno
                byla jako rozlámaná. Teď ho nechávám nabíjet v kuchyni a večer čtu. Spím zase jako
                dřív.“</em
              >
            </p>
            <p class="italic"><strong>– Olga, 74 let, Plzeň</strong></p>
          </blockquote>
          <blockquote class="md:mb-0 mb-2 md:w-1/2">
            <p>
              <em
                >„Na internetu jsem viděl, jak se mají známí – samé dovolené a oslavy. Připadal jsem
                si, že jsem zůstal stát. Až dcera mi řekla: Tati, tam nikdo nedává fotky, jak myje
                nádobí. Od té doby to beru s nadhledem.“</em
              >
            </p>
            <p class="italic"><strong>– Miroslav, 80 let, Olomouc</strong></p>
          </blockquote>
        </div>
        <h2>Jak chránit hlavu a duši</h2>
        <p>
          Strach a spěch jsou nejlepší přátelé podvodníků. Vyděšený člověk nepřemýšlí. Proto si
          zapamatujte několik jednoduchých pravidel:
        </p>
        <Highlight hide-parrot>
          <h3 class="text-xl text-center mt-0">ZLATÁ PRAVIDLA KLIDNÉ HLAVY</h3>
          <ul class="checklist">
            <li>
              <strong>Když vás zpráva vyděsí, nic nedělejte hned</strong> – nejdřív se nadechněte.
            </li>
            <li>
              <strong>Neklikejte na nic, co vás tlačí do spěchu</strong> – „okamžitě“, „poslední
              šance“, „jinak přijdete o peníze“.
            </li>
            <li><strong>Když vám něco přijde divné, zavolejte rodině</strong> a zeptejte se.</li>
            <li>
              <strong>Upozornění si vybírejte sami</strong> – nechte jen ta, která opravdu
              potřebujete.
            </li>
            <li><strong>Večer dejte telefonu odpočinek</strong> – a sobě taky.</li>
            <li>
              <strong>Při pochybnostech: raději se zeptejte</strong>, než abyste něco udělali.
            </li>
          </ul>
          <p class="mt-2 font-semibold">
            Pamatujte:<br />Nic důležitého se nestane, když na zprávu odpovíte za hodinu. Kdo vás
            opravdu potřebuje, ten počká nebo zavolá znovu.
          </p>
        </Highlight>
        <Highlight>
          <div class="font-semibold">Papoušek Nestor říká:</div>
          <p>
            <em
              >Když mi večer přehodí přes klec deku, vím, že je čas spát. Ztichnu, načechrám si peří
              a ráno jsem jako nový. Váš telefon taky potřebuje svou deku. Nechte ho přes noc v
              kuchyni nebo v předsíni a na noční stolek si dejte raději knížku. Uvidíte, že vám bude
              líp – a telefon se na vás nezlobí!</em
            >
          </p>
        </Highlight>
        <h2>Telefon jako pomocník pro zdraví</h2>
        <p>
          Digisvět nám nemusí jen brát čas a klid. Správná aplikace v telefonu může být velkou
          pomocí – ukáže, jaké léky nám lékař předepsal, pohlídá výsledky vyšetření, zapíše naměřený
          tlak nebo nabídne chvilku zklidnění. Všechny aplikace, o kterých tu píšeme, jsou pro
          telefony <strong>iPhone (iOS) i Android</strong> a stáhnete je zdarma z obchodu App Store
          nebo Google Play.
        </p>
        <h3>eRecept – co mi lékař předepsal</h3>
        <p>
          Znáte to: lékař pošle recept do mobilu jako kód v SMS a doma už nevíte, co přesně vám
          předepsal. Aplikace <strong>eRecept</strong> od Státního ústavu pro kontrolu léčiv to
          vyřeší. Po přihlášení v ní uvidíte všechny své elektronické recepty a u každého si můžete
          <strong>zobrazit jeho obsah – jaké léky na něm jsou</strong>. Nemusíte tak v lékárně hádat
          a doma máte přehled, i když papírek nebo SMS ztratíte.
        </p>
        <ul class="checklist">
          <li>
            <strong>Co uvidíte:</strong> seznam svých eReceptů, názvy předepsaných léků a kód
            receptu, který v lékárně stačí ukázat.
          </li>
          <li>
            <strong>Navíc:</strong> elektronické poukazy (například na zdravotní pomůcky) a záznamy
            o očkování.
          </li>
          <li>
            <strong>Přihlášení:</strong> přes Identitu občana – nejčastěji bankovní identitou
            (stejné údaje jako do internetového bankovnictví), eObčankou nebo Mobilním klíčem
            eGovernmentu.
          </li>
        </ul>
        <h3>EZKarta – zdravotní karta v mobilu</h3>
        <p>
          <strong>EZKarta</strong> je oficiální aplikace Ministerstva zdravotnictví. Je to jako
          zdravotní kartička, kterou máte pořád u sebe. Přihlašujete se také přes Identitu občana.
        </p>
        <ul class="checklist">
          <li>
            <strong>Přehled léků:</strong> historie předepsaných a vydaných léků za poslední rok.
          </li>
          <li>
            <strong>Výsledky vyšetření:</strong> vybrané hodnoty z krve (například cholesterol) i s
            historií za několik let.
          </li>
          <li>
            <strong>Prevence:</strong> na které preventivní prohlídky máte nárok a kdy jste na nich
            byli naposledy.
          </li>
          <li><strong>Očkování:</strong> přehled vašich očkování.</li>
          <li>
            <strong>Dokumenty:</strong> lékařské zprávy a propouštěcí zprávy z připojených nemocnic.
          </li>
          <li>
            <strong>Pro rodinu:</strong> můžete dát přístup někomu blízkému, kdo vám s péčí pomáhá.
          </li>
        </ul>
        <h3>Přehled poskytnuté péče – co za mě zaplatila pojišťovna</h3>
        <p>
          Chcete vědět, u kterých lékařů jste byli a co za vás zdravotní pojišťovna zaplatila? Tento
          <strong>přehled vykázané péče</strong> najdete v aplikaci své zdravotní pojišťovny,
          například v aplikaci <strong>Moje VZP</strong>. Vyplatí se do něj občas nahlédnout: když
          tam uvidíte vyšetření, které jste nepodstoupili, ozvěte se pojišťovně.
        </p>
        <h3>Tlak, tep a kyslík v krvi</h3>
        <p>
          Měříte si doma tlak? Moderní tlakoměry umějí výsledky poslat do telefonu. Například
          aplikace <strong>OMRON connect</strong> sama zapíše tlak a tep z tlakoměru OMRON, nakreslí
          přehledný graf a záznam pak můžete ukázat lékaři. Podobné aplikace mají i další výrobci
          tlakoměrů – vždy hledejte tu, kterou doporučuje výrobce vašeho přístroje.
        </p>
        <ul class="checklist">
          <li>
            <strong>Kyslík v krvi (oxygenace)</strong> se měří malým přístrojem na prst –
            <strong>oxymetrem</strong>. Některé oxymetry a chytré hodinky posílají výsledky do
            telefonu.
          </li>
          <li>
            <strong
              >Pozor na aplikace, které slibují změřit tlak nebo kyslík jen fotoaparátem
              telefonu.</strong
            >
            Nejsou spolehlivé. Měřte vždy skutečným přístrojem.
          </li>
          <li>
            <strong>Zapisujte si i pocity</strong> – třeba „bolela mě hlava“. Lékaři to pomůže.
          </li>
        </ul>
        <h3>Pro klid duše</h3>
        <p>
          Na hlavu a duši nemusí telefon působit jen špatně. Tyto aplikace pomáhají zvládat stres,
          smutek a neklid:
        </p>
        <ul class="checklist">
          <li>
            <strong>Nepanikař</strong> – česká aplikace pro chvíle, kdy je na duši těžko. Nabízí
            jednoduché rady při úzkosti, smutku nebo panice a kontakty na odbornou pomoc. Je zdarma.
          </li>
          <li>
            <strong>VOS.health</strong> – česká aplikace jako deník nálad. Pomáhá sledovat náladu a
            spánek, nabízí dechová cvičení a povzbudivé myšlenky. Základní verze je zdarma, plná
            verze je placená.
          </li>
          <li>
            <strong>Smiling Mind</strong> – aplikace se zklidňujícími cvičeními a meditacemi, také
            na lepší spánek. Je zdarma, ale <strong>jen v angličtině</strong> – hodí se pro ty, kdo
            anglicky rozumějí.
          </li>
        </ul>
        <h2>Přehled užitečných aplikací</h2>
        <p>
          Všechny aplikace jsou <strong>zdarma ke stažení a pro iPhone (iOS) i Android</strong> a až
          na jednu označenou výjimku <strong>v češtině</strong>. Nemusíte mít všechny – vyberte si
          ty, které se vám hodí.
        </p>
        <h3>Úřady a doklady</h3>
        <div class="term-grid digital">
          <div>
            <h4 class="mt-0">Mobilní klíč eGovernmentu</h4>
            <p class="italic">Digitální a informační agentura</p>
            <p>
              Bezpečné přihlašování k úřadům, do eReceptu i EZKarty.
              <strong>Klíč ke všemu ostatnímu</strong> – hodí se jako první aplikace.
            </p>
          </div>
          <div>
            <h4 class="mt-0">eDoklady</h4>
            <p class="italic">Digitální a informační agentura</p>
            <p>Občanský průkaz v mobilu. Prokážete se jím na úřadech i u voleb.</p>
          </div>
          <div>
            <h4 class="mt-0">Pošta Online</h4>
            <p class="italic">Česká pošta</p>
            <p>Sledování zásilek a upozornění na doporučené dopisy, bez papírového lístku.</p>
          </div>
        </div>
        <h3>Peníze</h3>
        <div class="term-grid digital">
          <div>
            <h4 class="mt-0">Aplikace vaší banky</h4>
            <p class="italic">Vaše banka</p>
            <p>
              Přehled účtu a platby z domova.
              <strong>Stahujte jen tu, na kterou odkazují oficiální stránky vaší banky</strong> –
              podvodníci podstrkují falešné.
            </p>
          </div>
          <div>
            <h4 class="mt-0">Moje VZP (nebo aplikace vaší pojišťovny)</h4>
            <p class="italic">Zdravotní pojišťovna</p>
            <p>
              Přehled poskytnuté péče – co za vás pojišťovna zaplatila. Když tam najdete vyšetření,
              které jste nepodstoupili, ozvěte se.
            </p>
          </div>
        </div>
        <h3>Zdraví</h3>
        <div class="term-grid digital">
          <div>
            <h4 class="mt-0">Záchranka</h4>
            <p class="italic">Zdravotnické záchranné služby krajů</p>
            <p>
              Jedním stisknutím zavolá 155 a pošle záchranářům, <strong>kde jste</strong>. Obsahuje
              i návody na první pomoc. Užitečná zvlášť na procházkách a na chalupě.
            </p>
          </div>
          <div>
            <h4 class="mt-0">eRecept</h4>
            <p class="italic">Státní ústav pro kontrolu léčiv</p>
            <p>Zobrazí vaše elektronické recepty a <strong>jaké léky na nich jsou</strong>.</p>
          </div>
          <div>
            <h4 class="mt-0">EZKarta</h4>
            <p class="italic">Ministerstvo zdravotnictví</p>
            <p>Přehled léků, výsledky krve, preventivní prohlídky, očkování a lékařské zprávy.</p>
          </div>
          <div>
            <h4 class="mt-0">MyTherapy</h4>
            <p class="italic">Smartpatient (zahraniční firma, plně česky)</p>
            <p>
              Připomene, kdy vzít lék, a ohlídá, kdy docházejí. Zapíšete si do ní i tlak, tep, váhu
              nebo cukr.
            </p>
          </div>
          <div>
            <h4 class="mt-0">OMRON connect</h4>
            <p class="italic">Výrobce tlakoměrů OMRON</p>
            <p>Sama zapíše tlak a tep z tlakoměru OMRON a nakreslí graf pro lékaře.</p>
          </div>
          <div>
            <h4 class="mt-0">Počasí ČHMÚ</h4>
            <p class="italic">Český hydrometeorologický ústav</p>
            <p>
              Oficiální předpověď a <strong>výstrahy před vedry, mrazem a náledím</strong> – pro
              zdraví důležitější, než se zdá.
            </p>
          </div>
        </div>
        <h3>Duše a klid</h3>
        <div class="term-grid digital">
          <div>
            <h4 class="mt-0">Nepanikař</h4>
            <p class="italic">Česká nezisková organizace</p>
            <p>Rady pro chvíle úzkosti, smutku nebo paniky a kontakty na odbornou pomoc.</p>
          </div>
          <div>
            <h4 class="mt-0">VOS.health</h4>
            <p class="italic">Česká firma</p>
            <p>Deník nálad a spánku, dechová cvičení. Základní verze zdarma.</p>
          </div>
          <div>
            <h4 class="mt-0">Smiling Mind</h4>
            <p class="italic">Australská organizace</p>
            <p>
              Zklidňující cvičení a pomoc se spánkem. Zdarma, ale <strong>jen v angličtině</strong>.
            </p>
          </div>
        </div>
        <h3>Kultura a cestování</h3>
        <div class="term-grid digital">
          <div>
            <h4 class="mt-0">mujRozhlas</h4>
            <p class="italic">Český rozhlas</p>
            <p>Rozhlasové hry, četba na pokračování a pořady ze záznamu – kdykoli si je pustíte.</p>
          </div>
          <div>
            <h4 class="mt-0">iVysílání ČT</h4>
            <p class="italic">Česká televize</p>
            <p>Pořady a seriály ze záznamu, takže nic nezmeškáte.</p>
          </div>
          <div>
            <h4 class="mt-0">Mapy.com</h4>
            <p class="italic">Seznam.cz (dříve Mapy.cz)</p>
            <p>
              Turistické trasy, lékárny, zastávky i toalety v okolí. Polohu můžete sdílet s rodinou.
              Funguje i bez internetu.
            </p>
          </div>
          <div>
            <h4 class="mt-0">IDOS</h4>
            <p class="italic">CHAPS</p>
            <p>Jízdní řády vlaků, autobusů i městské dopravy na jednom místě.</p>
          </div>
          <div>
            <h4 class="mt-0">Můj vlak</h4>
            <p class="italic">České dráhy</p>
            <p>Jízdenky na vlak v mobilu, včetně slev pro seniory.</p>
          </div>
          <div>
            <h4 class="mt-0">Pohlednice Online</h4>
            <p class="italic">Česká pošta</p>
            <p>
              Z vlastní fotky vytvoříte <strong>skutečnou papírovou pohlednici</strong>, napíšete
              text a pošta ji vytiskne a doručí adresátovi do schránky. Radost pro vnoučata i
              přátele. Aplikace je zdarma, za odeslání pohlednice se platí.
            </p>
          </div>
        </div>
        <Highlight hide-parrot>
          <div class="font-semibold">Než si aplikaci stáhnete:</div>
          <ul class="checklist">
            <li>
              Stahujte jen z <strong>App Store</strong> (iPhone) nebo
              <strong>Google Play</strong> (Android).
            </li>
            <li>
              Zkontrolujte, kdo aplikaci vydává – u oficiálních aplikací je to úřad nebo známá
              organizace.
            </li>
            <li>
              Aplikace <strong>nenahrazuje lékaře</strong>. Ukáže čísla, ale vysvětlit je má on.
            </li>
          </ul>
        </Highlight>
        <Highlight>
          <div class="font-semibold">Papoušek Nestor říká:</div>
          <p>
            <em
              >Já si všechno pamatuju, ale názvy léků se mi pletou taky! Proto mám rád eRecept –
              stačí otevřít telefon a vidíte, co vám pan doktor předepsal. A když vám bude na duši
              smutno, Nepanikař poradí, co dělat. Jen nezapomeňte: aplikace je pomocník, lékař je
              odborník.</em
            >
          </p>
        </Highlight>
        <h2>Začněte ještě dnes</h2>
        <p>Nemusíte se učit všechno najednou. Začněte pomalu:</p>
        <p>
          <strong>Tento týden:</strong> Všímejte si, kdy a proč berete telefon do ruky. Nic neměňte,
          jen pozorujte.
        </p>
        <p>
          <strong>Příští týden:</strong> Požádejte někoho z rodiny, ať vám pomůže vypnout upozornění
          u aplikací, které nepotřebujete (hry, obchody, reklamy).
        </p>
        <p>
          <strong>Za měsíc:</strong> Možná už budete mít svůj večerní zvyk – telefon odpočívá v
          kuchyni a vy si užíváte klidný večer.
        </p>
        <h2>Kde najdete pomoc</h2>
        <p>Nejste na to sami! Pomoc můžete najít:</p>
        <ul class="checklist">
          <li>
            <strong>U rodiny a přátel</strong> – požádejte děti nebo vnoučata, ať vám ukážou, jak
            upravit nastavení telefonu.
          </li>
          <li>
            <strong>V knihovně</strong> – mnoho knihoven nabízí besedy a kurzy pro seniory zdarma.
          </li>
          <li>
            <strong>V klubu seniorů</strong> – o zkušenostech s digisvětem se dobře povídá ve
            společnosti.
          </li>
          <li>
            <strong>Na Univerzitě třetího věku</strong> – nabízejí kurzy práce s počítačem i
            telefonem.
          </li>
          <li>
            <strong>U svého lékaře</strong> – pokud dlouho špatně spíte nebo vás trápí neklid,
            svěřte se mu.
          </li>
        </ul>
        <div class="box digital text-center mt-4">
          <p><strong>Linka seniorů: 800 200 007</strong></p>
          <p>bezplatná a anonymní – můžete se na cokoli zeptat nebo si jen popovídat</p>
          <p><strong>Linka první psychické pomoci: 116 123</strong></p>
          <p>bezplatná – když je vám na duši těžko</p>
        </div>
        <h2>Závěrem</h2>
        <p>
          Digisvět není dobrý ani zlý. Je to nástroj – jako nůž v kuchyni. Šikovné ruce s ním
          připraví skvělý oběd, neopatrné se říznou. Když budete vědět, jak na vás telefon a počítač
          působí, můžete si od nich vzít radost, poznání a kontakt s blízkými, a nechat si přitom
          klidnou hlavu i spokojenou duši.
        </p>
        <p>
          Nikdy není pozdě naučit se nové návyky. A pamatujte – i ten nejchytřejší telefon má
          tlačítko pro vypnutí. Vy ho ovládáte, ne on vás.
        </p>
        <p><strong>Tak do toho! Váš klid stojí za to.</strong></p>
        <Highlight>
          <div class="font-semibold">Papoušek Nestor říká:</div>
          <p>
            <em
              >Já taky umím opakovat cokoliv. Ale nejraději opakuju to, co mi dělá dobře. Vyberte si
              i vy, co si od digisvěta necháte opakovat – a co klidně vypnete. Hezký den přeje
              Nestor!</em
            >
          </p>
        </Highlight>
      </div>
    </div>
  </div>
</template>

<style scoped>
td {
  @apply p-2;
}

th {
  @apply font-semibold py-2;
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
</style>
