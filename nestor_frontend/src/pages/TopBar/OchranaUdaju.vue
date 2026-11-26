<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faPrint } from '@fortawesome/free-solid-svg-icons'
import { useRouter } from 'vue-router'
import { authService } from '@/services/auth'

const router = useRouter()

function print() {
  window.print()
}

async function loginAnonymous() {
  authService.loginAnonymous()
  await router.push('/')
  router.go(0)
}
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Ochrana osobních údajů', to: '/ochrana-osobnich-udaju' },
        ]"
        class="mb-4 print:hidden"
      />
      <div class="markdown privacy-policy flex flex-col w-full gap-2 text-lg">
        <h1>Jak nakládáme s vašimi údaji</h1>
        <p>Informace o zpracování osobních údajů podle článku 13 nařízení (EU) 2016/679 (GDPR)</p>
        <p><small>Účinné od 12.9.2026 · verze 1</small></p>

        <button
          type="button"
          class="button primary self-start text-base print:hidden"
          @click="print"
        >
          <FontAwesomeIcon :icon="faPrint" />
          Vytisknout
        </button>

        <h2>Kdo za stránku odpovídá</h2>
        <p>
          Za zpracování vašich údajů odpovídají společně Jihočeská univerzita v Českých
          Budějovicích, Branišovská 1645/31a, 370 05 České Budějovice, a yourchance o. p. s.,
          Riegrova 1756/51, 370 01 České Budějovice. Rozhodujeme spolu o tom, co se na stránce sbírá
          a co se z výsledků zveřejňuje, a jsme proto podle nařízení GDPR společnými správci.
        </p>
        <p>
          Na koho se obrátit ve věcech vašich údajů:
          <a href="mailto:jsissak@jcu.cz">jsissak@jcu.cz</a>, telefon +420 607 209 505. Můžete se
          obrátit na kteroukoli z obou organizací a vaši žádost vyřídíme společně.
        </p>
        <p>
          Pověřenec pro ochranu osobních údajů Jihočeské univerzity: Mgr. Bc. Jiří Tříska,
          <a href="mailto:poverenec@jcu.cz">poverenec@jcu.cz</a>, telefon +420 389 036 045.
        </p>
        <p>
          Stránka vznikla v projektu NESTOR+ „Podpora a rozvoj finanční, digitální, sociální a
          zdravotní gramotnosti u populace 65+“, který podpořila Technologická agentura České
          republiky pod číslem TQ01000591.
        </p>

        <h2>Proč údaje zpracováváme</h2>
        <p>
          Ze dvou důvodů. Za prvé abyste mohli mít účet, vracet se a vidět, jak se vaše výsledky
          vyvíjejí. Za druhé kvůli výzkumu — zjišťujeme, co lidem starším 65 let v digitálním,
          finančním, sociálním a zdravotním světě dělá potíže, aby se podpora dala navrhnout podle
          skutečnosti, a ne podle dohadů.
        </p>
        <p>
          <strong>Na jakém základě.</strong> Váš účet vedeme, protože jsme se na tom s vámi dohodli
          při registraci. Vaše výsledky použijeme k výzkumu na základě souhlasu, který jste při
          registraci dali a který můžete kdykoli odvolat. Provozní záznamy stránky uchováváme kvůli
          jejímu bezpečnému provozu.
        </p>

        <h2>Které údaje to jsou</h2>
        <table>
          <thead>
            <tr>
              <th class="w-2/5">Údaj</th>
              <th>K čemu slouží</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>E-mailová adresa</td>
              <td>
                Abyste se mohli přihlásit a abychom vám mohli obnovit heslo, když ho zapomenete.
              </td>
            </tr>
            <tr>
              <td>Heslo</td>
              <td>
                Ukládá se pouze v zašifrované podobě, ze které se původní heslo nedá zpětně zjistit.
                Nevidí ho ani správce stránky.
              </td>
            </tr>
            <tr>
              <td>Číslo účtu</td>
              <td>Pořadové označení, pod kterým jsou vedeny vaše výsledky.</td>
            </tr>
            <tr>
              <td>Výsledky testů, cvičení a sebehodnocení</td>
              <td>Abyste viděli svůj pokrok, a pro výzkum v souhrnné podobě.</td>
            </tr>
            <tr>
              <td>Údaje o používání stránky</td>
              <td>
                Například kdy jste byli přihlášeni nebo na jakém zařízení. Slouží k provozu a k
                opravám chyb, ne k výzkumu.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Na nic dalšího se neptáme. Nezjišťujeme vaše jméno, adresu, rodné číslo, zdravotní stav
          ani majetkové poměry.
        </p>

        <h2>Kdo se k údajům dostane</h2>
        <p>
          Členové výzkumného týmu projektu a firma, která stránku technicky provozuje a spravuje pro
          nás jako zpracovatel na základě smlouvy. Nikdo jiný. Údaje neprodáváme, nepředáváme
          reklamním společnostem ani je nezveřejňujeme v podobě, ze které by šlo někoho poznat.
        </p>
        <p>
          Údaje zůstávají na serverech Jihočeské univerzity v České republice, tedy na území
          Evropské unie. Do zemí mimo Evropskou unii je nepředáváme.
        </p>

        <h2>Co se zveřejňuje</h2>
        <p>
          Projekt je financován z veřejných prostředků a jeho výsledky mají být veřejně dostupné.
          Zveřejňujeme proto souhrnné tabulky — kolik lidí v které věkové skupině zvládlo kterou
          úlohu a podobně. Kde by ve skupině bylo méně než pět osob, číslo neuvádíme vůbec, aby
          nešlo nikoho odvodit.
        </p>
        <p>
          Vaše jednotlivé odpovědi se nezveřejňují za žádných okolností. Vaše e-mailová adresa,
          heslo ani číslo účtu nejsou součástí ničeho, co se zveřejňuje.
        </p>

        <h2>Jak dlouho si údaje necháváme</h2>
        <p>
          Váš účet a výsledky vedeme po dobu, kdy je stránka v provozu. Pokud se na účet tři roky
          nepřihlásíte, smažeme jej i s vašimi výsledky — nebudeme si je nechávat, když je
          nepoužíváte. Před smazáním vám napíšeme na e-mail, který jste zadali.
        </p>
        <p>
          Pracovní kopie výzkumných dat uchováváme do listopadu 2029, poté je odstraníme. Souhrnné
          tabulky uložené ve veřejném archivu zůstávají trvale — ty už ale nejsou osobními údaji,
          protože z nich nelze nikoho určit.
        </p>
        <p>Když požádáte o smazání účtu, smažeme ho i s vašimi výsledky.</p>

        <h2>Na co máte právo</h2>
        <p>
          Kdykoli nám můžete napsat nebo zavolat a požádat o kteroukoli z těchto věcí. Nemusíte
          uvádět důvod a nic za to neplatíte.
        </p>
        <table>
          <thead>
            <tr>
              <th class="w-2/5">Co požádáte</th>
              <th>Co uděláme</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Chci vědět, co o mně máte</td>
              <td>Dáme vám přehled všech údajů, které o vás vedeme, a jejich kopii.</td>
            </tr>
            <tr>
              <td>Něco je špatně, opravte to</td>
              <td>Nesprávný údaj opravíme, neúplný doplníme.</td>
            </tr>
            <tr>
              <td>Smažte mě</td>
              <td>Účet i výsledky odstraníme.</td>
            </tr>
            <tr>
              <td>Zatím s tím nic nedělejte</td>
              <td>Zpracování omezíme, dokud se věc nevyjasní.</td>
            </tr>
            <tr>
              <td>Nesouhlasím s tím</td>
              <td>Proti zpracování můžete vznést námitku.</td>
            </tr>
            <tr>
              <td>Chci svoje data k sobě</td>
              <td>Vydáme vám je ve formátu, který si přenesete jinam.</td>
            </tr>
            <tr>
              <td>Beru souhlas zpět</td>
              <td>
                Souhlas můžete kdykoli odvolat. Co jsme zpracovali do té doby, zůstává v pořádku;
                dál už s vašimi údaji pracovat nebudeme. Pokud už byly vaše výsledky započítány do
                zveřejněné souhrnné tabulky, nelze je z ní zpětně vyjmout — jednotlivé odpovědi v ní
                ale nejsou.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Napište na
          <a href="mailto:jsissak@jcu.cz">jsissak@jcu.cz</a>
          nebo zavolejte na +420 607 209 505. Odpovíme nejpozději do jednoho měsíce.
        </p>
        <p>
          Když budete mít pocit, že s vašimi údaji nezacházíme správně, můžete se obrátit na Úřad
          pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7,
          <a href="https://www.uoou.gov.cz" target="_blank" rel="noopener">www.uoou.gov.cz</a>.
          Budeme ale rádi, když to nejdřív zkusíte s námi.
        </p>

        <h2>Musíte nám údaje dát?</h2>
        <p>
          Nemusíte. Žádný zákon vám to neukládá a nic vám nehrozí, když je nedáte. Bez e-mailové
          adresy a hesla vám ale nemůžeme založit účet, takže byste neviděli svůj pokrok.
        </p>
        <p>
          V takovém případě použijte
          <button
            type="button"
            class="text-primary-400 underline cursor-pointer"
            @click="loginAnonymous"
          >
            režim hosta
          </button>
          — vyzkoušíte si všechno stejné, jen se nic neuloží.
        </p>

        <h2>Rozhoduje o vás automat?</h2>
        <p>
          Stránka vám z vašich odpovědí spočítá skóre a podle něj vám doporučí, co si procvičit. Je
          to výpočet, nikoli rozhodnutí — nemá pro vás žádné právní ani jiné závažné důsledky, nikam
          se neposílá a nikdo podle něj o vás nerozhoduje. Slouží jen vám jako vodítko.
        </p>

        <h2>Když se něco změní</h2>
        <p>
          Tuto informaci můžeme upravit. Vždy zde bude uvedeno datum, od kdy platí aktuální znění.
          Při podstatné změně vás upozorníme při přihlášení.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.privacy-policy h1 {
  @apply !text-3xl;
}

.privacy-policy h2 {
  @apply !text-2xl;
}

@media print {
  .privacy-policy p,
  .privacy-policy li,
  .privacy-policy tr {
    break-inside: avoid;
  }

  .privacy-policy h1,
  .privacy-policy h2 {
    break-after: avoid;
  }

  .privacy-policy p {
    orphans: 2;
    widows: 2;
  }
}
</style>
