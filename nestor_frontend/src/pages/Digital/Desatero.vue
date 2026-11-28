<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SupplementaryLinkCard from '@/components/SupplementaryLinkCard.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faDesktop,
  faMobileAlt,
  faStar,
  faShieldAlt,
  faHands,
  faHeart,
  faBalanceScale,
  faWeightHanging,
  faHourglassHalf,
  faHandsHelping,
  faDove,
  faCheck,
} from '@fortawesome/free-solid-svg-icons'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/digitalni' },
          { name: 'Digitální desatero podle Komenského', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold text-center text-5xl">
          <font-awesome-icon class="text-digital-500" :icon="faDesktop"></font-awesome-icon>
          Digitální desatero
          <font-awesome-icon class="text-digital-500" :icon="faMobileAlt"></font-awesome-icon><br />
          <span class="font-regular text-3xl">podle Komenského</span>
        </h1>
        <Highlight class="mx-auto">
          <div class="text-xl">
            <font-awesome-icon class="text-digital-500" :icon="faStar"></font-awesome-icon> Sledujte
            hodnoty a poctivost, vyhýbejte se podvodům a zneužívání počítačů a internetu.
            <font-awesome-icon class="text-digital-500" :icon="faStar"></font-awesome-icon>
          </div>
        </Highlight>
        <div class="term-grid md:grid-cols-2 digital">
          <div>
            <h3>
              1.
              <font-awesome-icon class="text-digital-500" :icon="faShieldAlt"></font-awesome-icon>
              Buďte OPATRNÍ
            </h3>
            <p>
              Nesdílejte všechno, co víte; nevěřte všemu, co vidíte nebo slyšíte na internetu;
              nechtějte vše, co vám počítač nabízí; nevyužívejte všechny možnosti jen proto, že
              můžete – dělejte jen to, za co nesete odpovědnost.
            </p>
            <SupplementaryLinkCard
              href="https://www.kybertest.cz"
              title="Rozpoznávání podvodů na internetu"
              description="Interaktivní test s ukázkami podvodných zpráv a telefonátů."
              source="Kybertest.cz"
              class="mt-3"
              new-tab
            />
          </div>
          <div>
            <h3>
              2.
              <font-awesome-icon class="text-digital-500" :icon="faHands"></font-awesome-icon> Buďte
              SKROMNÍ
            </h3>
            <p>
              Ne sebechvální; umějte mlčet, nejen mluvit. Když někdo říká svůj názor, naslouchejte;
              když vám někdo dává radu nebo připomínku, přemýšlejte o ní; když vám někdo zadává
              úkol, dodržujte dohodnutá pravidla – i na internetu.
            </p>
            <SupplementaryLinkCard
              href="https://portaldigi.cz"
              title="Rozvoj digitálních dovedností"
              description="Kurzy, test digitálních dovedností a další materiály k učení."
              source="PortálDigi"
              class="mt-3"
              new-tab
            />
          </div>
          <div>
            <h3>
              3.
              <font-awesome-icon class="text-digital-500" :icon="faHeart"></font-awesome-icon> Buďte
              VLÍDNÍ
            </h3>
            <p>
              Ke všem buďte přátelští, i v diskuzích a zprávách na internetu, ale nepodbízejte se
              nikomu a nepochlebujte jen kvůli pochvalám nebo bodům. Vyhýbejte se neslušnému
              chování, urážkám a zbytečným hádkám.
            </p>
            <SupplementaryLinkCard
              href="https://www.e-bezpeci.cz"
              title="Bezpečné chování na internetu"
              description="Články a rady k bezpečnosti na internetu, včetně kyberšikany."
              source="E-Bezpečí"
              class="mt-3"
              new-tab
            />
          </div>
          <div>
            <h3>
              4.
              <font-awesome-icon
                class="text-digital-500"
                :icon="faBalanceScale"
              ></font-awesome-icon>
              Buďte SPRAVEDLIVÍ
            </h3>
            <p>
              Nenechte si přisuzovat cizí práci (opsané texty, ukradené obrázky); nezneužívejte
              umělou inteligenci, aby za vás dělala to, co máte umět sami, bez uvedení zdroje.
              Dodržujte autorská práva, uvádějte autory a respektujte pravidla i zákony.
            </p>
            <SupplementaryLinkCard
              href="https://www.creativecommons.cz"
              title="Licence Creative Commons"
              description="Vysvětlení licencí a podmínek sdílení a používání cizích děl."
              source="Creative Commons Česká republika"
              class="mt-3"
              new-tab
            />
          </div>
          <div>
            <h3>
              5.
              <font-awesome-icon
                class="text-digital-500"
                :icon="faWeightHanging"
              ></font-awesome-icon>
              Buďte ODVÁŽNÍ
            </h3>
            <p>
              Nebojte se učit novým věcem – programům, aplikacím a novým technologiím; pracujte
              aktivně a neschovávejte se za výmluvu „já na počítače nejsem“. Lenost přenechejte těm,
              kdo se chtějí nechat technikou jen bavit, ne vzdělávat.
            </p>
            <SupplementaryLinkCard
              href="https://odysea.nadacevodafone.cz"
              title="Digitální odysea"
              description="Kurzy pro seniory zaměřené na používání chytrých telefonů a internetu."
              source="Nadace Vodafone"
              class="mt-3"
              new-tab
            />
          </div>
          <div>
            <h3>
              6.
              <font-awesome-icon
                class="text-digital-500"
                :icon="faHourglassHalf"
              ></font-awesome-icon>
              Buďte TRPĚLIVÍ
            </h3>
            <p>
              Svět počítačů a internetu se stále mění: novinky, programy, pravidla se mění a někdy
              přinášejí zklamání, kritiku nebo chyby. Trpěliví lidé se z toho učí, opravují se a
              rostou; netrpěliví jen nadávají, stěžují si a vzdávají to.
            </p>
            <SupplementaryLinkCard
              href="https://www.moudrasovicka.cz"
              title="Pomoc s počítačem a telefonem"
              description="Digitální kurzy a individuální pomoc s počítačem, tabletem nebo telefonem."
              source="Moudrá Sovička"
              class="mt-3"
              new-tab
            />
          </div>
          <div>
            <h3>
              7.
              <font-awesome-icon
                class="text-digital-500"
                :icon="faHandsHelping"
              ></font-awesome-icon>
              Buďte DOBROTIVÍ
            </h3>
            <p>
              Buďte ochotní pomoci: když má někdo potíže s počítačem nebo telefonem, vysvětlete mu
              to, pokud můžete; podělte se o užitečné rady a návody; pomáhejte slabším, aby se stali
              samostatnějšími, ne závislými na vás.
            </p>
            <SupplementaryLinkCard
              href="https://www.jaknainternet.cz"
              title="Jak na Internet"
              description="Krátká videa a doprovodné texty o používání internetu."
              source="CZ.NIC"
              class="mt-3"
              new-tab
            />
          </div>
          <div>
            <h3>
              8.
              <font-awesome-icon class="text-digital-500" :icon="faDove"></font-awesome-icon> UMĚJTE
              ODPUSTIT
            </h3>
            <p>
              Ublížil-li vám někdo na internetu urážkou, posměchem či nefér kritikou, zvažte možnost
              odpustit a nevyhrocovat spor. Když vy někomu ublížíte, přiznejte chybu, omluvte se a
              napravte škodu. Zvládnout vlastní hněv a pýchu je na internetu krásná dovednost.
            </p>
            <SupplementaryLinkCard
              href="https://prevencekriminality.cz"
              title="Prevence kriminality"
              description="Preventivní projekty a materiály k bezpečnosti na internetu i v běžném životě."
              source="Ministerstvo vnitra ČR"
              class="mt-3"
              new-tab
            />
          </div>
          <div>
            <h3>
              9.
              <font-awesome-icon class="text-digital-500" :icon="faStar"></font-awesome-icon>
              NEZÁVIĎTE
            </h3>
            <p>
              Nezáviďte druhým jejich úspěch, počet přátel na internetu, vybavení nebo znalosti.
              Přejte jim úspěch a učte se z toho, co dělají dobře. Oceňujte práci druhých, pochvalte
              je a poděkujte – tak si získáte úctu ostatních, ne jen povrchní pozornost.
            </p>
            <SupplementaryLinkCard
              href="https://www.seniornanetu.cz"
              title="Senior na netu"
              description="Výukové materiály o bezpečném používání internetu určené seniorům."
              source="Národní úřad pro kybernetickou a informační bezpečnost (NÚKIB)"
              class="mt-3"
              new-tab
            />
          </div>
          <div>
            <h3>
              10.
              <font-awesome-icon class="text-digital-500" :icon="faCheck"></font-awesome-icon>
              MLUVTE A PIŠTE PRAVDU
            </h3>
            <p>
              Nešiřte lži a nepravdy, nezkreslujte údaje, neupravujte obrázky ani videa tak, aby
              klamaly. Když používáte umělou inteligenci, buďte poctiví v tom, co je vaše práce a co
              ne – a neschovávejte se za to, že na internetu vás nikdo nezná.
            </p>
            <SupplementaryLinkCard
              href="https://demagog.cz"
              title="Ověřování výroků a zpráv"
              description="Rozbory výroků politiků a tvrzení, která se šíří na sociálních sítích."
              source="Demagog.cz"
              class="mt-3"
              new-tab
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
