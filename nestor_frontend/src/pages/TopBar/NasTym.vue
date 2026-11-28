<script setup lang="ts">
import bartlovaPhoto from '@/assets/nas-tym-foto/bartlova.jpg'
import brabcovaPhoto from '@/assets/nas-tym-foto/brabcova.jpg'
import hellerovaPhoto from '@/assets/nas-tym-foto/hellerova.jpg'
import prochazkaPhoto from '@/assets/nas-tym-foto/prochazka.jpg'
import viteckovaPhoto from '@/assets/nas-tym-foto/viteckova.jpg'
import janaPhoto from '@/assets/yc/jana_yourchance.jpg'
import jiriPhoto from '@/assets/yc/jirka_yourchance.jpg'
import katerinaPhoto from '@/assets/yc/kacka_yourchance.jpg'
import nestorLogo from '@/assets/yc/nestor_yourchance.png'
import AboutPersonCard from '@/components/AboutPersonCard.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Náš tým', to: '/nas-tym' },
        ]"
        class="mb-4"
      />
      <div class="markdown flex flex-col w-full gap-2">
        <h1>Náš tým</h1>
        <h2>Jihočeská Univerzita v Českých Budějovicích</h2>
        <div class="flex flex-col">
          <AboutPersonCard
            name="doc. PhDr. Sylva Bártlová, Ph.D."
            email="sbartlova@zsf.jcu.cz"
            :photo="bartlovaPhoto"
          >
            <p>
              Pracuje na Ústavu ošetřovatelství, porodní asistence a neodkladné péče Zdravotně
              sociální fakulty Jihočeské univerzity v Českých Budějovicích od roku 2004. Vystudovala
              filozofickou fakultu UJEP v Brně, obor: sociologie – historie. Dlouhodobě se zabývá
              sociologickou problematikou medicíny a zdravotnictví, výzkumem v ošetřovatelství a
              managementem zdravotnických služeb. Ve vědecko-výzkumné činnosti se zaměřuje na
              problematiku postavení sestry v současné společnosti, její postavení v
              multidisciplinárním týmu, na problematiku komunitní péče a zvyšování bezpečnosti
              ošetřovatelské péče. Mezi další její vědecké zaměření patří problematika zdravotní
              gramotnosti. Je šéfredaktorkou vědecko-výzkumného časopisu KONTAKT.
            </p>
          </AboutPersonCard>
          <AboutPersonCard
            name="doc. Ing. Iva Brabcová, Ph.D."
            email="brabcova@zsf.jcu.cz"
            :photo="brabcovaPhoto"
          >
            <p>
              Působí na Ústavu ošetřovatelství, porodní asistence a neodkladné péče Zdravotně
              sociální fakulty Jihočeské univerzity v Českých Budějovicích, kde pracuje od roku
              2004. Má dlouholetou praxi ve zdravotnictví jako zdravotní sestra. Vystudovala Fakultu
              managementu Vysoké školy ekonomické v Jindřichově Hradci, obor zdravotnický
              management.
            </p>
            <p>
              Její odborný zájem se dlouhodobě zaměřuje na kvalitu a bezpečnost zdravotní péče,
              výzkum v ošetřovatelství a management zdravotnických služeb. Ve vědecko-výzkumné
              činnosti se věnuje zejména problematice zdravotní gramotnosti, indikátorům kvality a
              postavení pacientů v současném zdravotnictví.
            </p>
          </AboutPersonCard>
          <AboutPersonCard
            name="Mgr. Věra Hellerová, Ph.D."
            email="hellerova@zsf.jcu.cz"
            :photo="hellerovaPhoto"
          >
            <p>
              Působí na Ústavu ošetřovatelství, porodní asistence a neodkladné péče Zdravotně
              sociální fakulty Jihočeské univerzity v Českých Budějovicích, kde pracuje od roku
              2011. Má praxi ve zdravotnictví jako všeobecná sestra. Vystudovala Zdravotně sociální
              fakultu Jihočeské univerzity v Českých Budějovicích, obor Ošetřovatelství ve vybraných
              klinických oborech – interní modul a následně doktorský studijní program
              Ošetřovatelství. Odborně se dlouhodobě věnuje významu prevence v primární a komunitní
              péči, ošetřovatelským modelům a teoriím a problematice menšin v ošetřovatelské péči.
              Aktivně se zapojuje do populárně-naučných aktivit směřujících ke zvyšování zdravotní
              gramotnosti dospělé populace.
            </p>
          </AboutPersonCard>
          <AboutPersonCard
            name="doc. PhDr. Miluše Vítečková, Ph.D., MBA"
            email="mviteckova@pf.jcu.cz"
            :photo="viteckovaPhoto"
          >
            <p>
              Působí na Pedagogické fakultě Jihočeské univerzity v Českých Budějovicích, kde se
              dlouhodobě věnuje kromě pregraduální přípravy učitelů také vzdělávání dětí (např. v
              rámci Dětské univerzity) i dospělých (v rámci celoživotního vzdělávání, Univerzity
              třetího věku). Ve své praxi spojuje zkušenosti z pedagogiky, psychologie a sociální
              oblasti. Je řešitelkou, spoluřešitelkou projektů, které mj. podporují vzájemné učení,
              mezigenerační učení, rozvoj osobnostních a sociálních kompetencí. Mimo univerzitní
              půdu spolupracuje s obcemi, knihovnami a neziskovými organizacemi, které nabízejí
              vzdělávání a volnočasové aktivity pro mladší i starší generaci. Je autorkou a
              spoluautorkou mnoha odborných publikací, metodických materiálů i knih pro předškolní
              děti. Vychází z přesvědčení, že vzdělávání má smysl v každém věku – a že právě sdílení
              zkušeností mezi generacemi obohacuje všechny zúčastněné.
            </p>
          </AboutPersonCard>
          <AboutPersonCard
            name="PhDr. Miroslav Procházka, Ph.D., MBA"
            email="mproch@pf.jcu.cz"
            :photo="prochazkaPhoto"
          >
            <p>
              Působí na Pedagogické fakultě Jihočeské univerzity v Českých Budějovicích. Odborně se
              zaměřuje na školní a sociální pedagogiku, na problematiku profese učitele, sleduje
              otázky vzdělávání dospělých a prevence rizikového chování. Ve své práci propojuje
              pedagogickou teorii s praxí a dlouhodobě se věnuje výchovné roli učitele a profesi
              lektora vzdělávání dospělých. Je autorem a spoluautorem odborných publikací zaměřených
              na oblast sociální pedagogiky, prevence rizikového chování, osobnostního rozvoje
              učitelů a andragogiky. Aktivně působí i v odborných společnostech (Česká pedagogická
              společnost, Asociace pedagogického výzkumu, Asociace sociálních pedagogů a Asociace
              institucí vzdělávání dospělých). Ve své profesní filozofii zdůrazňuje, že výchova a
              vzdělávání mají vždy sociální rozměr – formují vztahy mezi lidmi, podporují
              odpovědnost a umožňují každému nalézt vlastní místo v komunitě i ve společnosti.
            </p>
          </AboutPersonCard>
        </div>
        <h2>yourchance</h2>
        <p>
          Věříme v sílu vzdělávání, rozvoje podnikavých dovedností, inspiraci příběhem a cílený
          mentoring.
        </p>
        <p>
          Pomáháme těm, kterým život nadělil velké překážky, a přesto nechtějí být obětí závislou na
          sociálním systému, ale chtějí vzít budoucnost do svých rukou.
        </p>
        <p>
          Pokud se tvá minulost podobá hromadě citronů, pomůžeme ti nejen vyrobit skvělou citronádu,
          ale vybudovat nejlepší prodejnu citronády širokou daleko!
        </p>
        <p>
          Pokud chcete být součástí a pomáhat těm, kteří nás potřebují: mladí odcházející z dětských
          domovů a pěstounské péče, lidé na životní křižovatce, váleční uprchlíci, kteří hledají
          nový začátek v naší zemi... !
        </p>
        <div class="flex flex-col">
          <AboutPersonCard name="Jana Merunková" email="jana@yourchance.cz" :photo="janaPhoto">
            <p>
              Jana Merunková je podnikatelka, mentorka a zakladatelka yourchance o.p.s. Dlouhodobě
              se věnuje tématúm<br />
              finanční gramotnosti, podnikavosti, osobního rozvoje a společenské odpovědnosti. V
              projektu NESTOR+<br />
              je garantkou pro oblast finanční gramotnosti.
            </p>
          </AboutPersonCard>
          <AboutPersonCard name="Papoušek Nestor" :photo="nestorLogo">
            <p>
              Opeřený průvodce projektu NESTOR+ nese jméno se dvojím kořenem. V řecké mytologii byl
              Nestor nejmoudřejším ze starců — rádcem, který u Tróje moudře předával mladším své
              zkušenosti. V přírodě pak jméno Nestor patří novozélandským papouškům kea — chytrým,
              zvídavým a dlouhověkým ptákům, kteří prosluli schopností učit se a spolupracovat.
              Spojuje je totéž: moudrost zkušenosti a hravá chuť objevovat. Proto se stal symbolem
              projektu — připomíná, že zvídavost, učenlivost a přátelskost nemají věkový limit.
              Papoušek Nestor provází novými tématy s nadhledem a odvahou, protože ani ve finančním
              nebo digitálním světě není člověk nikdy starý na to, aby objevil a naučil se něco
              nového.
            </p>
          </AboutPersonCard>
          <AboutPersonCard
            name="Kateřina Lichtenberková"
            email="katka@yourchance.cz"
            :photo="katerinaPhoto"
          >
            <p>
              Kateřina Lichtenberková je odbornice na finanční gramotnost a vzdělávání, dlouholetá
              spolupracovnice<br />
              yourchance o.p.s. Věnuje se tvorbě vzdělávacích metodik a programů, které převádějí
              svět financí do<br />
              srozumitelného jazyka a praktických situací každodenního života.
            </p>
          </AboutPersonCard>
          <AboutPersonCard name="Jiří Sissak" email="sissak@yourchance.group" :photo="jiriPhoto">
            <p>
              Ekonom, historik, pedagog a andragog se zaměřením na výpočetní techniku; vede katedru
              informačních věd a metodologie pro psychology. Propojuje svět technologií s ekonomií,
              etikou, historií a zdravým rozumem — v přesvědčení, že učit se novému lze v každém
              věku. V projektu NESTOR+ je garantem pro oblast digitální gramotnosti; chce přiblížit
              digitální svět generaci 65+ tak, aby technologie nebyly zdrojem obav, ale spolehlivým
              pomocníkem a bránou k větší svobodě. Celoživotní student a vášnivý čtenář, který rád
              připomíná, že zvídavost je ta nejlepší investice do života.
            </p>
          </AboutPersonCard>
        </div>
      </div>
    </div>
  </div>
</template>
