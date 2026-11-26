<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/digitalni' },
          { name: 'Jak zůstat v kontaktu s rodinou', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold text-center text-5xl">
          🗨 Jak zůstat v kontaktu s rodinou<br />
          <span class="font-regular text-3xl">Průvodce digitální komunikací pro seniory</span>
        </h1>
        <p><strong>Vážení čtenáři,</strong></p>
        <p>
          možná máte děti nebo vnoučata, kteří bydlí daleko. Možná byste s nimi rádi mluvili
          častěji, viděli jejich tváře nebo posílali fotky. Dnes je to snazší než kdykoliv předtím –
          stačí telefon nebo počítač a trocha odvahy to zkusit. Tento článek vám ukáže, jak na to.
          Žádné složité pojmy, jen praktické rady krok za krokem.
        </p>
        <h2>Proč je důležité zůstat v kontaktu</h2>
        <p>
          Když pravidelně mluvíme s blízkými, cítíme se lépe. Výzkumy potvrzují, že lidé, kteří jsou
          v častém kontaktu s rodinou:
        </p>
        <ul class="checklist">
          <li>jsou šťastnější a spokojenější,</li>
          <li>méně se cítí osamělí,</li>
          <li>lépe zvládají těžké chvíle,</li>
          <li>mají lepší náladu a zdraví.</li>
        </ul>
        <p>
          Možná si říkáte: Ale já telefonuji! To je skvělé. Ale co takhle vidět vnouče, jak se
          směje? Nebo dostat fotku z dovolené hned, když ji pořídí?
        </p>
        <h2>Jaké máte možnosti</h2>
        <p>
          Dnes existuje mnoho způsobů, jak být s rodinou v kontaktu. Podívejme se na ty
          nejjednodušší:
        </p>
        <h3>Přehled komunikačních nástrojů</h3>
        <div class="rounded-2xl overflow-x-auto border border-digital-200 flex flex-col">
          <table class="w-full">
            <thead class="bg-digital-200">
              <tr>
                <th scope="col">Nástroj</th>
                <th scope="col">K čemu slouží</th>
                <th scope="col">Pro koho je vhodný</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Telefon</strong></td>
                <td>Volání, hlasové zprávy</td>
                <td>Pro všechny</td>
              </tr>
              <tr>
                <td><strong>SMS zprávy</strong></td>
                <td>Krátké textové zprávy</td>
                <td>Pro všechny</td>
              </tr>
              <tr>
                <td><strong>E-mail</strong></td>
                <td>Delší zprávy, fotky</td>
                <td>Pro počítač i telefon</td>
              </tr>
              <tr>
                <td><strong>WhatsApp</strong></td>
                <td>Zprávy, fotky, videohovory</td>
                <td>Pro chytrý telefon</td>
              </tr>
              <tr>
                <td><strong>WhatsApp na tabletu či počítači</strong></td>
                <td>Videohovory na velké obrazovce</td>
                <td>Pro tablet i počítač</td>
              </tr>
              <tr>
                <td><strong>Messenger</strong></td>
                <td>Zprávy, hovory, skupiny</td>
                <td>Pro Facebook uživatele</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Highlight hide-parrot>
          <p>
            <strong>Tip:</strong> Zeptejte se svých dětí nebo vnoučat, co používají oni.
            Nejjednodušší je používat stejnou aplikaci jako rodina!
          </p>
        </Highlight>
        <Highlight>
          <div class="font-semibold">Papoušek Nestor říká:</div>
          <p>
            <em
              >Já si nejraději povídám s těmi, které mám rád. A víte co? Nemusíte se učit všechny
              aplikace najednou. Stačí jedna – ta, kterou používá vaše rodina. Zeptejte se jich a
              nechte si ji ukázat. Uvidíte, jak rychle to půjde!</em
            >
          </p>
        </Highlight>
        <h2>Videohovory – jako byste byli spolu</h2>
        <p>Videohovor je jako telefonování, ale navíc se vidíte. Je to krásný způsob, jak:</p>
        <ul class="checklist">
          <li>vidět vnoučata, jak rostou,</li>
          <li>ukázat rodině, co jste uvařili nebo upekli,</li>
          <li>společně oslavit narozeniny, i když jste daleko,</li>
          <li>cítit se blíže těm, které milujete.</li>
        </ul>
        <h3>Jak na první videohovor</h3>
        <ol class="list-decimal ml-6 flex flex-col gap-2">
          <li>
            <strong>Požádejte někoho z rodiny o pomoc</strong> – ať vám nainstaluje aplikaci (např.
            WhatsApp) a ukáže, jak ji používat.
          </li>
          <li>
            <strong>Vyberte si klidné místo</strong> – posaďte se tam, kde je dobré světlo (nejlépe
            u okna) a klid.
          </li>
          <li>
            <strong>Držte telefon nebo tablet stabilně</strong> – můžete ho opřít o něco pevného.
          </li>
          <li><strong>Mluvte normálně</strong> – nemusíte křičet, mikrofon vás slyší dobře.</li>
          <li>
            <strong>Nebojte se</strong> – když něco nevyjde, prostě to zkusíte znovu. Nikdo se
            nezlobí!
          </li>
        </ol>
        <h2>Co říkají ostatní senioři</h2>
        <div class="md:flex justify-around gap-4">
          <blockquote class="md:mb-0 mb-2 md:w-1/2">
            <p>
              <em
                >„Nejdřív jsem se bála, že to nezvládnu. Ale vnučka mi to ukázala a teď si voláme
                každý týden přes video. Vidím, jak roste, a ona mi ukazuje své obrázky. Je to
                nádhera!“</em
              >
            </p>
            <p class="italic"><strong>– Marie, 72 let, Praha</strong></p>
          </blockquote>
          <blockquote class="md:mb-0 mb-2 md:w-1/2">
            <p>
              <em
                >„Syn žije v Německu. Dříve jsme si volali jednou za měsíc. Teď, když umím WhatsApp,
                posílám mu fotky z procházek a on mi posílá fotky vnoučat. Cítím se jim blíž.“</em
              >
            </p>
            <p class="italic"><strong>– Josef, 78 let, Brno</strong></p>
          </blockquote>
        </div>
        <h2>Jak se chránit na internetu</h2>
        <p>Než začnete komunikovat online, zapamatujte si několik jednoduchých pravidel:</p>
        <Highlight hide-parrot>
          <h3 class="text-xl text-center mt-0">ZLATÁ PRAVIDLA BEZPEČNOSTI</h3>
          <ul class="checklist">
            <li><strong>Nikomu neříkejte své heslo</strong> – ani rodině, ani technikovi.</li>
            <li><strong>Neposílejte peníze</strong> nikomu, koho neznáte osobně.</li>
            <li><strong>Když vám něco přijde divné</strong> – zavolejte rodině a zeptejte se.</li>
            <li><strong>Neklikejte na odkazy</strong> v podezřelých zprávách.</li>
            <li>
              <strong>Při pochybnostech: raději se zeptejte</strong>, než abyste něco udělali.
            </li>
          </ul>
          <p class="mt-2 font-semibold">
            Pamatujte:<br />Banka, policie ani úřady po vás nikdy nechtějí heslo ani peníze přes
            internet nebo telefon!
          </p>
        </Highlight>
        <Highlight>
          <div class="font-semibold">Papoušek Nestor říká:</div>
          <p>
            <em
              >Já opakuju všechno, co slyším – ale heslo bych nikdy nikomu neprozradil! Kdyby po vás
              někdo chtěl heslo nebo peníze, i kdyby říkal, že je z banky, zavěste a zavolejte
              rodině. Opatrnost není hloupost.</em
            >
          </p>
        </Highlight>
        <h2>Začněte ještě dnes</h2>
        <p>Nemusíte se učit všechno najednou. Začněte pomalu:</p>
        <p>
          <strong>Tento týden:</strong> Požádejte někoho z rodiny, aby vám ukázal, jak poslat
          fotografii přes telefon.
        </p>
        <p>
          <strong>Příští týden:</strong> Zkuste si s někým zavolat přes video. Jen na chvilku, na
          zkoušku.
        </p>
        <p>
          <strong>Za měsíc:</strong> Možná už budete pravidelně posílat fotky a volat s vnoučaty!
        </p>
        <h2>Kde najdete pomoc</h2>
        <p>Nejste na to sami! Pomoc můžete najít:</p>
        <ul class="checklist">
          <li>
            <strong>U rodiny a přátel</strong> – požádejte děti nebo vnoučata o trpělivou ukázku.
          </li>
          <li><strong>V knihovně</strong> – mnoho knihoven nabízí kurzy pro seniory zdarma.</li>
          <li><strong>V klubu seniorů</strong> – společné učení je zábavnější.</li>
          <li><strong>Na Univerzitě třetího věku</strong> – nabízejí kurzy práce s počítačem.</li>
        </ul>
        <div class="box digital text-center mt-4">
          <p><strong>Linka seniorů: 800 200 007</strong></p>
          <p>bezplatná a anonymní – můžete se na cokoli zeptat</p>
        </div>
        <h2>Závěrem</h2>
        <p>
          Digitální komunikace není jen pro mladé. Je to nástroj, který vám může přinést více
          radosti, více kontaktu s těmi, které milujete, a méně osamělosti.
        </p>
        <p>
          Nikdy není pozdě začít. A pamatujte – každý expert byl jednou začátečník. I vaše vnoučata
          se musela naučit chodit, než začala běhat.
        </p>
        <p><strong>Tak do toho! Vaše rodina se na vás těší.</strong></p>
        <Highlight>
          <div class="font-semibold">Papoušek Nestor říká:</div>
          <p>
            <em
              >Tak co, zkusíme to spolu? Já už se těším, až mi ukážete první fotku, kterou pošlete
              vnoučatům. Hodně štěstí přeje Nestor!</em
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

tbody {
  & > tr:nth-child(even) {
    @apply bg-digital-50/50;
  }

  & > tr:nth-child(odd) {
    @apply bg-digital-50;
  }
}
</style>
