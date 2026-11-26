import type { SelfReflectionStatement } from './selfReflection'

export interface AnswerModel {
  text: string
  isCorrect: boolean
  message: string
}

export class QuizModel {
  readonly type = 'sim'

  constructor(
    public id: string,
    public name: string,
    public text: string,
    public question: string,
    public answers: AnswerModel[],
    public dc: string,
    public ur: string,
    public explanation: string,
  ) {}
}

export interface SelfReflectionModel extends SelfReflectionStatement {
  type: 'sr'
  name: string
}

export type SimulatorActivity = QuizModel | SelfReflectionModel

export const quiz_DG_SIM_01 = new QuizModel(
  'DG-SIM-01',
  'Hodnocení dat a informací',
  'Pan Miroslav dostane na WhatsApp: „Vědci prokázali, že citron se sodou vyléčí rakovinu lépe než chemoterapie. Pošli všem!“ Má 47 lajků a kamarád ji schvaluje.',
  'Co by měl pan Miroslav udělat?',
  [
    {
      text: 'Zprávu nepošle dál. Zdravotní informace ověří na mzcr.cz nebo uzis.cz.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Pošle zprávu dál — 47 lajků a kamarád ji schvaluje.',
      isCorrect: false,
      message: 'davový efekt — počet sdílení nezaručuje pravdivost',
    },
    {
      text: 'Zeptá se vnuka, jestli je zpráva pravdivá.',
      isCorrect: false,
      message: 'delegování — vnuk není medicínský zdroj',
    },
    {
      text: 'Zprávu schová a pošle ji lékaři.',
      isCorrect: false,
      message: 'odložení — Miroslav by mezitím mohl zprávě věřit',
    },
  ],
  '1.2',
  '2',
  'Zdravotní informace z řetězových zpráv nelze používat jako medicínská doporučení. Spolehlivé zdroje: mzcr.cz, uzis.cz.',
)

export const quiz_DG_SIM_02 = new QuizModel(
  'DG-SIM-02',
  'Správa dat a informací',
  'Pan Josef fotil na dovolené vnoučata a teď chce fotku poslat tetě. Neví, kde ji v telefonu najít. Má Android.',
  'Jak by měl pan Josef nejrychleji najít poslední fotku z dovolené?',
  [
    {
      text: 'Otevře aplikaci Fotky (Google Photos) nebo Galerie — fotky jsou seřazeny od nejnovějších.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Prohledává všechny složky v „Moje soubory“ jednu po druhé.',
      isCorrect: false,
      message: 'neefektivní postup — aplikace Fotky třídí dle data automaticky',
    },
    {
      text: 'Zeptá se vnuka, ať mu fotku najde.',
      isCorrect: false,
      message: 'delegování — Josef by měl zvládat základní operace sám',
    },
    {
      text: 'Udělá novou fotku a tu starou přestane hledat.',
      isCorrect: false,
      message: 'vzdání se — dovolená fotka má emocionální hodnotu',
    },
  ],
  '1.3',
  '1',
  'Všechny fotky pořízené fotoaparátem Android se automaticky ukládají do Fotky (Google Photos) nebo Galerie — seřazené dle data, nejnovější první.',
)

export const quiz_DG_SIM_03 = new QuizModel(
  'DG-SIM-03',
  'Interakce digitálními technologiemi',
  'Paní Věra potřebuje napsat e-mail svému praktickému lékaři — chce požádat o opakování receptu na léky.',
  'Jak by měla paní Věra postupovat?',
  [
    {
      text: 'Klikne na „Napsat“, do „Komu“ napíše e-mailovou adresu ordinace, do předmětu „Žádost o opakování receptu“, napíše krátký text a odešle.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Otevře přijatý e-mail od lékárny a odpoví na něj.',
      isCorrect: false,
      message: 'chybná logika — odpověď odejde lékárně, ne lékaři',
    },
    {
      text: 'Pošle lékaři SMS.',
      isCorrect: false,
      message: 'náhrada kanálem — SMS nemusí lékař číst jako oficiální žádost',
    },
    {
      text: 'Zeptá se vnuka, ať e-mail napíše místo ní.',
      isCorrect: false,
      message: 'delegování — vnuk nemá přístup k Věřině zdravotnímu problému',
    },
  ],
  '2.1',
  '2',
  'E-mail lékaři se odesílá přes tlačítko „Napsat“. Důležité: správná adresa ordinace, srozumitelný předmět, krátký text.',
)

export const quiz_DG_SIM_04 = new QuizModel(
  'DG-SIM-04',
  'Zapojení online do občanské společnosti — e-gov',
  'Pan Ladislav si chce ověřit, kolik bude jeho starobní důchod od příštího roku. Má BankID.',
  'Jak by měl pan Ladislav postupovat?',
  [
    {
      text: 'Jde na cssz.cz, klikne na ePortál ČSSZ, přihlásí se přes BankID a v sekci „Důchod“ zobrazí důchod.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Pošle písemný dopis na ČSSZ.',
      isCorrect: false,
      message: 'vyhýbání se — dopis funguje, ale trvá týdny',
    },
    {
      text: 'Zavolá na infolinku ČSSZ.',
      isCorrect: false,
      message: 'náhradní kanál — telefon neposkytne písemný dokument',
    },
    {
      text: 'Zeptá se na obecním úřadě.',
      isCorrect: false,
      message: 'špatný zdroj — obecní úřad nemá přístup k důchodovým datům',
    },
  ],
  '2.3',
  '2',
  'ePortál ČSSZ (eportal.cssz.cz) — přihlášení přes BankID — sekce „Důchod“ — zobrazit a stáhnout výměr.',
)

export const quiz_DG_SIM_05 = new QuizModel(
  'DG-SIM-05',
  'Spolupráce digitálními technologiemi',
  'Pan František organizuje rodinné setkání. Posílá Word dokument e-mailem synovi, syn ho upraví a pošle zpět, dcera pošle jinou verzi — a František neví, která je aktuální.',
  'Jak by mohla rodina mít vždy jednu aktuální verzi?',
  [
    {
      text: 'František vytvoří dokument v Google Docs a pošle rodině sdílený odkaz — všichni vidí a upravují jednu verzi, změny se automaticky ukládají.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Vždy pošle Word soubor e-mailem a napíše „FINÁLNÍ VERZE“ do předmětu.',
      isCorrect: false,
      message: 'neefektivní — při dalších úpravách opět zmatení',
    },
    {
      text: 'Udělá skupinový hovor na WhatsApp a všem nadiktuje seznam.',
      isCorrect: false,
      message: 'nevhodný kanál — hovor nelze zpětně editovat',
    },
    {
      text: 'Nechá organizaci na synovi.',
      isCorrect: false,
      message: 'delegování — František by měl postupně zvládat základní sdílení',
    },
  ],
  '2.4',
  '2',
  'Google Dokumenty (docs.google.com): Nový dokument > napsat seznam > Sdílet > zadat e-maily rodiny. Všichni vidí změny v reálném čase.',
)

export const quiz_DG_SIM_06 = new QuizModel(
  'DG-SIM-06',
  'Ochrana zařízení',
  'Paní Božena dostane e-mail: „Důležitá aktualizace bezpečnosti Vašeho telefonu“ s tlačítkem „Stáhnout aktualizaci“. Odesílatel vypadá jako Google.',
  'Co by měla paní Božena udělat?',
  [
    {
      text: 'Neklikne. Aktualizace se nešíří přes e-mail — ověří v Nastavení > O telefonu > Aktualizace systému.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Klikne — Google je spolehlivá firma a aktualizace jsou důležité.',
      isCorrect: false,
      message: 'naivita — autorita použitá jako důvod k důvěře podvodnému odkazu',
    },
    {
      text: 'Pošle e-mail vnučce.',
      isCorrect: false,
      message: 'delegování — mezitím by mohla kliknout',
    },
    {
      text: 'Aktualizaci nestáhne, ale e-mail nechá v doručených.',
      isCorrect: false,
      message: 'podcenění rizika — podvodný e-mail smazat jako spam',
    },
  ],
  '4.1',
  '2',
  'Legitimní aktualizace Androidu ani iOS nepřicházejí přes odkaz v e-mailu. Aktualizace jsou v Nastavení > O telefonu > Aktualizace systému.',
)

export const quiz_DG_SIM_07 = new QuizModel(
  'DG-SIM-07',
  'Ochrana osobních dat a soukromí — vishing',
  'Pan Karel dostane telefonát od muže tvrdícího, že je bezpečnostní technik KB. Říká, že z Karlova účtu se někdo pokusí odeslat 40 000 Kč. Potřebuje PIN a číslo karty.',
  'Co by měl pan Karel udělat?',
  [
    {
      text: 'Okamžitě zavěsí. Banka nikdy nežádá PIN po telefonu. Karel zavolá přímo na KB (800 111 055).',
      isCorrect: true,
      message: '',
    },
    { text: 'Sdělí muži číslo karty a PIN.', isCorrect: false, message: 'naivita pod tlakem' },
    {
      text: 'Zavěsí, ale zavolá dceři.',
      isCorrect: false,
      message: 'pasivita — dcera nemá přístup k bankovnímu systému',
    },
    {
      text: 'Jede osobně na pobočku banky.',
      isCorrect: false,
      message: 'přehnaná reakce — správné je zavolat na linku',
    },
  ],
  '4.2',
  '2',
  'Banka nikdy nežádá PIN po telefonu. Okamžitě zavěsit a zavolat na číslo z karty. KB: 800 111 055, ČS: 800 207 207.',
)

export const quiz_DG_SIM_08 = new QuizModel(
  'DG-SIM-08',
  'Ochrana osobních dat a soukromí — podvodný e-shop',
  'Paní Marie najde růžovou kabelku za 299 Kč (jinde 1 200 Kč). Stránka vypadá hezky, ale kontaktní údaje jsou jen e-mail bez adresy a hodnocení mají všechna 5 hvězd od uživatelů bez jména.',
  'Co by měla paní Marie udělat předtím, než zadá číslo karty?',
  [
    {
      text: 'Neobjedná — chybí adresa provozovatele (povinná ze zákona), hodnocení jsou podezřelá, cena je nereálně nízká. Kabelku hledá na ověřeném e-shopu.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Objedná — cena je skvělá a stránka vypadá profesionálně.',
      isCorrect: false,
      message: 'naivita — vizuální vzhled není měřítkem důvěryhodnosti',
    },
    {
      text: 'Pošle nejprve jen 1 Kč jako test.',
      isCorrect: false,
      message: 'chybná logika — i malý převod předá číslo karty podvodníkům',
    },
    {
      text: 'Zeptá se vnučky, jestli zná tento e-shop.',
      isCorrect: false,
      message: 'nevhodný zdroj — správné je ověřit e-shop na Heureka.cz',
    },
  ],
  '4.2',
  '2',
  'Před nákupem na neznámém e-shopu: (1) adresa a IČO provozovatele; (2) recenze na Heureka.cz; (3) kontaktní telefon; (4) cena v rozsahu tržní hodnoty.',
)

export const quiz_DG_SIM_09 = new QuizModel(
  'DG-SIM-09',
  'Ochrana zdraví a wellbeing',
  'Paní Jana si všimla, že včera večer ve 23:30 četla zprávy na WhatsApp a pak nemohla usnout. Dcera jí říká, aby odložila telefon hodinu před spaním.',
  'Co by Jana mohla vyzkoušet, aby spala lépe?',
  [
    {
      text: 'Nastaví „Nerušit“ od 22:00 do 7:00 — zprávy přijdou, ale telefon nebude pípat ani svítit.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Bude telefon kontrolovat jen každou hodinu.',
      isCorrect: false,
      message: 'částečné řešení — modré světlo displeje stále ruší spánek',
    },
    {
      text: 'Opustí skupinu „Senior klub“.',
      isCorrect: false,
      message: 'přehnaná reakce — stačí tichý režim',
    },
    {
      text: 'Koupí si druhý telefon jen na noc.',
      isCorrect: false,
      message: 'nepraktické — „Nerušit“ řeší problém bezplatně',
    },
  ],
  '4.3',
  '2',
  'Režim „Nerušit“ (Android: Nastavení > Zvuk > Nerušit; iOS: Nastavení > Soustředění > Nerušit) — časové okno bez zvuku a světla. Modré světlo narušuje tvorbu melatoninu.',
)

export const quiz_DG_SIM_10 = new QuizModel(
  'DG-SIM-10',
  'Řešení technických problémů',
  'Paní Zdeně přestal doma fungovat internet — na tabletu i telefonu se stránky nenačítají. Wi-Fi router bliká oranžově.',
  'Co by měla paní Zdena zkusit jako první?',
  [
    {
      text: 'Vypne router ze zásuvky, počká 30 sekund a znovu ho zapne (restart) — a vyčká, až kontrolka svítí zeleně.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Ihned zavolá k poskytovateli a nahlásí poruchu.',
      isCorrect: false,
      message: 'předčasné delegování — většinu výpadků vyřeší restart routeru rychleji',
    },
    {
      text: 'Koupí nový router.',
      isCorrect: false,
      message: 'přehnaná reakce — zařízení pravděpodobně není rozbité',
    },
    {
      text: 'Přestane internet používat a počká, jestli se spraví sám.',
      isCorrect: false,
      message: 'pasivita — bez zásahu se závada obvykle nevyřeší',
    },
  ],
  '5.1',
  '2',
  'Většinu domácích výpadků internetu vyřeší restart routeru: vypnout ze zásuvky, počkat ~30 sekund, zapnout a vyčkat na zelenou kontrolku. Teprve pokud restart nepomůže, kontaktovat poskytovatele.',
)

export const quiz_DG_SIM_11 = new QuizModel(
  'DG-SIM-11',
  'AI gramotnost',
  'Pan Vojtěch se na webu zeptá chatbota (AI asistenta), jakou dávku léku na tlak si má vzít. Chatbot mu sebejistě odpoví konkrétní číslo.',
  'Jak by měl pan Vojtěch s odpovědí naložit?',
  [
    {
      text: 'Odpověď bere jen jako orientační a dávkování si ověří u svého lékaře nebo lékárníka.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Řídí se přesně tím, co chatbot napsal — odpověděl rychle a sebejistě.',
      isCorrect: false,
      message: 'přecenění AI — sebejistý tón nezaručuje správnost; AI může „halucinovat“',
    },
    {
      text: 'Zeptá se stejného chatbota ještě jednou a věří druhé odpovědi.',
      isCorrect: false,
      message: 'chybné ověření — druhá odpověď téhož nástroje není nezávislé ověření',
    },
    {
      text: 'Dávku raději zdvojnásobí pro jistotu.',
      isCorrect: false,
      message: 'zdravotní riziko — svévolná změna dávky je nebezpečná',
    },
  ],
  '5.4',
  '2',
  'AI asistent (chatbot) může znít přesvědčivě, ale odpovědi mohou být chybné („halucinace“). U zdravotních, finančních a právních otázek slouží AI nanejvýš k orientaci — rozhodnutí je třeba ověřit u odborníka.',
)

export const quiz_DG_SIM_12 = new QuizModel(
  'DG-SIM-12',
  'Prohlížení, vyhledávání a filtrování  (samostatná, úroveň 3–4)',
  'Paní Ludmila hledá informaci, kdy se změní valorizace důchodů. Najde: (A) cssz.cz z letošního listopadu, (B) penize.cz z letošního října — novější datum, ale komerční web, (C) cssz.cz z roku 2022 — starý státní web, (D) duchodci.info z tohoto týdne — neznámý web, nejnovější datum.',
  'Které stránce by měla paní Ludmila věřit nejvíce?',
  [
    {
      text: 'cssz.cz z letošního listopadu — státní portál s aktuálním datem dává největší záruku přesnosti.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'penize.cz z letošního října — má novější datum než cssz.cz, takže musí být aktuálnější.',
      isCorrect: false,
      message: 'záměna aktuálnosti za důvěryhodnost — komerční web může citovat nesprávně',
    },
    {
      text: 'cssz.cz z roku 2022 — státní portál, takže informace jsou vždy spolehlivé.',
      isCorrect: false,
      message: 'záměna instituce za aktuálnost — informace z roku 2022 jsou zastaralé',
    },
    {
      text: 'duchodci.info z tohoto týdne — nejnovější datum ze všech.',
      isCorrect: false,
      message:
        'záměna čerstvosti za kvalitu — neznámý web bez redakční rady může mít chybné informace',
    },
  ],
  '1.1',
  '3',
  'Nestačí jen nejnovější datum — je třeba kombinovat aktuálnost s důvěryhodností zdroje. Hierarchie: (1) cssz.cz/mpsv.cz s aktuálním datem; (2) jiný státní portál; (3) ověřená média (ČT, ČRo); (4) komerční weby — jen orientačně.',
)

export const quiz_DG_SIM_13 = new QuizModel(
  'DG-SIM-13',
  'Hodnocení dat a informací — dezinformace s falešnou citací  (B varianta k SIM-01)',
  'Paní Božena dostane e-mail: „Studie Harvardovy univerzity z roku 2024 prokázala, že užívání aspirinu denně snižuje riziko rakoviny o 40 %. Autor: Dr. James Mitchell, MD, PhD.“ Přiložen PDF s anglickým textem.',
  'Jak by měla paní Božena zjistit, jestli je tato informace pravdivá?',
  [
    {
      text: 'Ověří informaci na webu svého praktického lékaře, na mzcr.cz nebo vyhledá „aspirin rakovina Harvard 2024“ na PubMed.gov. Pokud studii nenajde, nesdílí.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Studie cituje Harvard a konkrétního lékaře — to jsou spolehlivé záruky, že informace je pravdivá.',
      isCorrect: false,
      message:
        'falešná autorita — útočníci zákeřně uvádějí jména prestižních institucí a smyšlených lékařů',
    },
    {
      text: 'Přiložené PDF přečte — pokud je text vědecký a obsahuje tabulky, je to pravá studie.',
      isCorrect: false,
      message:
        'vizuální věrohodnost — vědecký vzhled PDF lze snadno napodobit; pravá studie musí mít DOI číslo',
    },
    {
      text: 'Zeptá se dcery, která je zdravotní sestra.',
      isCorrect: false,
      message: 'delegování — dcera nemusí znát tuto konkrétní studii; správné je ověřit v PubMed',
    },
  ],
  '1.2',
  '3',
  'Sofistikované dezinformace obsahují zdánlivě věrohodné prvky — prestižní instituce, jména lékařů, datum. Ověření: (1) PubMed.gov; (2) DOI číslo studie; (3) praktický lékař nebo mzcr.cz. Čím senzačnější tvrzení, tím vyšší nároky na ověření.',
)

export const quiz_DG_SIM_14 = new QuizModel(
  'DG-SIM-14',
  'Správa dat a informací — fotky z Instagramu  (B varianta k SIM-02)',
  'Paní Vlasta fotila vnouče aplikací Instagram Stories. Chce fotku najít a poslat ji tetě. V aplikaci Fotky ani Galerii fotku nenajde.',
  'Kde by měla paní Vlasta hledat fotku pořízenou přes Instagram Stories?',
  [
    {
      text: 'Otevře Instagram > profil > Archiv Stories — Instagram Stories se standardně neukládají do Galerie, ale zůstávají v Archivu Stories trvale.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Hledá v „Moje soubory“ > Interní úložiště > Pictures > Instagram.',
      isCorrect: false,
      message:
        'částečně správná logika, špatné místo — složka Instagram obsahuje stažené příspěvky, ne pořízené Stories',
    },
    {
      text: 'Fotku pořídí znovu — Instagram Stories trvají jen 24 hodin, takže originál je pryč.',
      isCorrect: false,
      message: 'neznalost funkce Archivu — Instagram automaticky archivuje všechny Stories trvale',
    },
    {
      text: 'Přihlásí se k Instagramu na počítači a stáhne fotku odtud.',
      isCorrect: false,
      message:
        'částečně správné, ale složitější — Archiv Stories v mobilní aplikaci je přímější cesta',
    },
  ],
  '1.3',
  '3',
  'Různé aplikace ukládají fotky na různá místa: fotoaparát/Galerie — standardní; Instagram Stories — Archiv Stories (profil > menu > Archiv); WhatsApp — Galerie > WhatsApp Images. Pokud fotku nenajdete, prohledejte archiv té aplikace, v níž byla pořízena.',
)

export const quiz_DG_SIM_15 = new QuizModel(
  'DG-SIM-15',
  'Interakce digitálními technologiemi — e-mail s přílohou  (B varianta k SIM-03)',
  'Pan Rudolf potřebuje poslat kardiologovi výsledky krevního testu jako PDF. Doktor Novák má dvě adresy: obecnou ordinace@kardiocentrum.cz a přímou rudolf.novak@kardiocentrum.cz. Doktor mu říká posílat vždy přímo na jeho adresu.',
  'Jak by měl pan Rudolf e-mail s výsledky správně odeslat?',
  [
    {
      text: 'Adresuje na rudolf.novak@kardiocentrum.cz, do předmětu napíše „Výsledky krevního testu — Rudolf [příjmení] — [datum]“, přiloží PDF a krátce napíše text. Odešle.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Pošle na obecnou adresu ordinace — je to bezpečnější, ordinace zprávu předá doktoru Novákovi.',
      isCorrect: false,
      message: 'ignorování instrukce lékaře — doktor Novák explicitně požádal o přímý kontakt',
    },
    {
      text: 'Pošle na přímou adresu s předmětem „Výsledky“, ale PDF neposílá — je příliš velké.',
      isCorrect: false,
      message:
        'zbytečná obava — PDF výsledku je typicky 100–500 KB; bez přílohy je e-mail bez obsahu',
    },
    {
      text: 'Přepíše výsledky z PDF ručně do textu e-mailu.',
      isCorrect: false,
      message:
        'ztráta dat — přepisování zvyšuje riziko chyby; lékař potřebuje originální PDF s razítkem',
    },
  ],
  '2.1',
  '3',
  'Správný e-mail s lékařskými výsledky: (1) přímá adresa lékaře; (2) jasná identifikace v předmětu; (3) originální PDF příloha; (4) krátký text. PDF soubory jsou malé a e-mail je bez problémů přijme.',
)

export const quiz_DG_SIM_16 = new QuizModel(
  'DG-SIM-16',
  'Zapojení online do občanské společnosti — výběr správného portálu  (B varianta k SIM-04)',
  'Paní Hana potřebuje získat potvrzení o dobách pojištění pro účely reklamace u pojišťovny. Má BankID, datovou schránku i e-mail. Zná Portál občana i ePortál ČSSZ.',
  'Jak by měla paní Hana nejefektivněji získat potvrzení o dobách pojištění?',
  [
    {
      text: 'Přihlásí se na ePortál ČSSZ (eportal.cssz.cz) přes BankID a v sekci „Doby pojištění“ stáhne přehled jako PDF — dokument obsahuje razítko ČSSZ a je úředně platný.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Přihlásí se na Portál občana — tam najde všechny státní dokumenty včetně pojištění.',
      isCorrect: false,
      message: 'záměna portálu — specifické záznamy o pojistné době spravuje výhradně ePortál ČSSZ',
    },
    {
      text: 'Pošle e-mail na info@cssz.cz a požádá o zaslání potvrzení.',
      isCorrect: false,
      message:
        'neefektivní kanál — e-mailem ČSSZ odpoví za 15–30 dnů; ePortál poskytne PDF okamžitě',
    },
    {
      text: 'Pošle žádost přes datovou schránku — je bezpečnější.',
      isCorrect: false,
      message: 'správná forma pro formální podání, ale neefektivní — ePortál ČSSZ je samoobslužný',
    },
  ],
  '2.3',
  '3',
  'Různé e-gov portály slouží různým účelům: ePortál ČSSZ — důchody a pojistná doba; Portál občana — výpisy z registrů; datová schránka — podání úředních dokumentů. Pro záznamy o pojistné době je ePortál ČSSZ primární a nejrychlejší.',
)

export const quiz_DG_SIM_17 = new QuizModel(
  'DG-SIM-17',
  'Spolupráce digitálními technologiemi — správa oprávnění  (B varianta k SIM-05)',
  'Paní Dagmar organizuje sbírku na narozeniny babičky. Chce sdílet Google Docs se seznamem dárků — ale jen 3 koordinátoři mohou editovat, babička a malí vnuci mají jen číst.',
  'Jak by měla paní Dagmar nastavit sdílení dokumentu s různými oprávněními?',
  [
    {
      text: 'V dokumentu klikne na „Sdílet“, přidá e-maily tří koordinátorů s rolí „Editor“; babičce a vnukům pošle odkaz „Může zobrazit“ (ne editovat).',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Vytvoří dva různé dokumenty — jeden pro koordinátory a jeden pro babičku a vnuky.',
      isCorrect: false,
      message:
        'neefektivní — dva dokumenty se musí synchronizovat ručně; Google Docs umožňuje různá oprávnění v jednom dokumentu',
    },
    {
      text: 'Pošle všem stejný odkaz „Může zobrazit“ — koordinátoři ho mohou změnit na editaci sami.',
      isCorrect: false,
      message: 'nesprávné — odkaz „Může zobrazit“ neumožňuje příjemcům změnit vlastní oprávnění',
    },
    {
      text: 'Nastaví dokument jako „Veřejný“ — kdokoliv s odkazem může editovat.',
      isCorrect: false,
      message: 'bezpečnostní riziko — veřejný odkaz může sdílet kdokoliv',
    },
  ],
  '2.4',
  '4',
  'Google Docs: Sdílet > Přidat osoby > vybrat roli (Editor / Komentátor / Čtenář). Individuální oprávnění jsou bezpečnější než sdílené odkazy.',
)

export const quiz_DG_SIM_18 = new QuizModel(
  'DG-SIM-18',
  'Vývoj digitálního obsahu — různí příjemci a kanály  (samostatná, úroveň 3–4)',
  'Pan Václav chce poslat rodinné foto: (1) sestře v plné kvalitě pro tisk, (2) bratrovi, který nemá smartphone — jen e-mail, (3) vnukovi, který chce přidat fotku do sdíleného alba Google Photos.',
  'Jak by měl pan Václav fotku správně poslat každému z příjemců?',
  [
    {
      text: 'Sestře přes e-mail jako přílohu (WhatsApp komprimuje); bratrovi e-mailem (nemá smartphone); vnukovi sdílením přímo z Google Photos (zachová plnou kvalitu a přidá do sdíleného alba).',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Všem třem pošle fotku přes WhatsApp — je to nejjednodušší.',
      isCorrect: false,
      message:
        'ignorování rozdílných potřeb — bratr nemá WhatsApp, sestra chce plnou kvalitu, vnuk chce album',
    },
    {
      text: 'Vytvoří skupinový chat na WhatsApp a přidá tam všechny tři.',
      isCorrect: false,
      message: 'technická překážka — bratr nemá WhatsApp; navíc WhatsApp komprimuje kvalitu',
    },
    {
      text: 'Nahraje fotku na Facebook a označí všechny tři.',
      isCorrect: false,
      message: 'nevhodný kanál — Facebook komprimuje fotky a soukromí je omezené',
    },
  ],
  '3.1',
  '3',
  'Volit kanál dle potřeb příjemce: E-mail — plná kvalita přílohy; WhatsApp — rychlé sdílení, ale komprimuje fotky o cca 60–70 %; Google Photos — sdílení do sdílených alb se zachováním plné kvality. Pro tisk je minimální rozlišení 300 DPI.',
)

export const quiz_DG_SIM_19 = new QuizModel(
  'DG-SIM-19',
  'Ochrana zařízení — smishing  (B varianta k SIM-06)',
  'Pan Zdeněk dostane SMS: „Bezpečnostní upozornění Google: Váš telefon má kritickou chybu (CVE-2025-1234). Instalujte záplatku: google-update.cz/oprava.“ Odkaz vypadá jako Google, ale doména je google-update.cz.',
  'Co by měl pan Zdeněk udělat?',
  [
    {
      text: 'Odkaz neklikne. Jde přímo do Nastavení > O telefonu > Aktualizace systému a zkontroluje, zda existuje legitimní aktualizace.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Odkaz zkontroluje v prohlížeči — pokud URL začíná „google“, je to pravděpodobně legitimní.',
      isCorrect: false,
      message: 'podvod přes podobnou doménu — google-update.cz není Google; začátek URL nestačí',
    },
    {
      text: 'Pošle SMS synovi a zeptá se ho.',
      isCorrect: false,
      message: 'zbytečné zdržení — správné je nejprve nekliknout, pak se poradit',
    },
    {
      text: 'Zavolá Google zákaznické podpoře.',
      isCorrect: false,
      message:
        'Google nemá zákaznickou podporu pro běžné uživatele v ČR; ověření probíhá přes Nastavení',
    },
  ],
  '4.1',
  '3',
  'Smishing (podvod přes SMS) — útočníci registrují domény podobné známým firmám. Legitimní aktualizace nikdy nepřichází přes SMS ani e-mail — vždy přes Nastavení zařízení. CVE čísla jsou reálná, ale jejich zneužití v podvodných SMS je běžná taktika.',
)

export const quiz_DG_SIM_20 = new QuizModel(
  'DG-SIM-20',
  'Ochrana osobních dat a soukromí — vishing s osobními údaji  (B varianta k SIM-07)',
  'Paní Aleně zavolá muž z ČSOB. Ví její plné jméno, adresu bydliště a poslední čtyři číslice karty. Říká, že zaznamenali podezřelou platbu 8 000 Kč a potřebují celé číslo karty a PIN pro zrušení.',
  'Co by měla paní Alena udělat?',
  [
    {
      text: 'Okamžitě zavěsí — znalost údajů neznamená, že volá skutečně banka. Zavolá přímo na linku ČSOB z čísla na kartě.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Důvěřuje mu — zná její jméno, adresu i čísla karty, takže musí být z banky.',
      isCorrect: false,
      message:
        'nejnebezpečnější omyl úrovně 3 — útočníci získávají data z úniků; znalost údajů NEdokazuje legitimitu',
    },
    {
      text: 'Ověří číslo, ze kterého volá — pokud je to číslo banky, může mu věřit.',
      isCorrect: false,
      message: 'spoofing čísel — podvodníci dokáží zobrazit číslo banky jako ID volajícího',
    },
    {
      text: 'Zeptá se muže na jeho zaměstnanecké číslo a pak ho zavolá zpět na stejné číslo.',
      isCorrect: false,
      message: 'zpětné volání na stejné číslo nestačí — útočník může zůstat na lince',
    },
  ],
  '4.2',
  '3',
  'Banka NIKDY nežádá PIN po telefonu — bez ohledu na to, kolik informací volající zná. Útočníci získávají osobní data z úniků databází. Jediná bezpečná reakce: zavěsit a zavolat bance na číslo z VAŠÍ karty.',
)

export const quiz_DG_SIM_21 = new QuizModel(
  'DG-SIM-21',
  'Ochrana osobních dat a soukromí — ověření e-shopu v rejstříku  (B varianta k SIM-08)',
  'Pan Miroslav chce koupit herní sluchátka za 890 Kč (jinde 2 400 Kč). E-shop má IČO 08234567, adresu Václavská 12, Praha 1, telefon a SSL certifikát. Vypadá legitimně.',
  'Jak by měl pan Miroslav správně ověřit, jestli je e-shop legitimní?',
  [
    {
      text: 'Zadá IČO 08234567 do obchodního rejstříku (or.justice.cz nebo ares.gov.cz) a ověří: je firma aktivní? Odpovídá adresa? Je předmět podnikání maloobchod? Také zkontroluje recenze na Heureka.cz.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'E-shop má zámeček (https) a IČO — to jsou dostatečné záruky legitimity.',
      isCorrect: false,
      message:
        'přecenění povrchních signálů — SSL certifikát si může pořídit kdokoliv; IČO může být ukradené nebo neaktivní',
    },
    {
      text: 'Zavolá na kontaktní telefon a zeptá se na dostupnost — pokud zvednou, je to legitimní firma.',
      isCorrect: false,
      message: 'nedostatečné ověření — podvodné e-shopy provozují i telefonní linky',
    },
    {
      text: 'Zkusí zaplatit přes PayPal — PayPal chrání kupujícího.',
      isCorrect: false,
      message: 'přenesení rizika místo prevence — ověření IČO před nákupem je prevence',
    },
  ],
  '4.2',
  '4',
  'Ověření IČO v obchodním rejstříku (or.justice.cz nebo ares.gov.cz): (1) je firma aktivní? (2) odpovídá sídlo firmy adrese na e-shopu? (3) je předmět podnikání relevantní? SSL certifikát prokazuje jen šifrování — ne důvěryhodnost prodejce. Cena výrazně pod tržní hodnotou je vždy varovný signál.',
)

export const quiz_DG_SIM_22 = new QuizModel(
  'DG-SIM-22',
  'Ochrana zdraví a wellbeing — Nerušit s výjimkami  (B varianta k SIM-09)',
  'Pan Jaroslav se rozhodl omezit telefon od 21:00 do 7:00. Chce klid, ale chce být dostupný pro dceru v případě nouze.',
  'Jak by měl pan Jaroslav nastavit telefon?',
  [
    {
      text: 'Aktivuje „Nerušit“ od 21:00 do 7:00 a nastaví výjimku pro dceřin kontakt — hovory od dcery projdou, ostatní ne.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Aktivuje „Nerušit“ bez výjimek — dcera může počkat do rána.',
      isCorrect: false,
      message: 'příliš rigidní — v nouzové situaci musí mít dcera možnost se dovolat',
    },
    {
      text: 'Nastaví „Nerušit“ pouze pro notifikace aplikací, ale hovory nechá projít všechny.',
      isCorrect: false,
      message: 'neúplné řešení — pokud projdou všechny hovory, klid není zajištěn',
    },
    {
      text: 'Smaže si WhatsApp.',
      isCorrect: false,
      message: 'přehnaná reakce — smazání aplikace znamená ztrátu komunikačního kanálu',
    },
  ],
  '4.3',
  '3',
  '„Nerušit“ s výjimkami: Android: Nastavení > Zvuk > Nerušit > Výjimky > Volání > Oblíbené kontakty. iOS: Nastavení > Soustředění > Nerušit > Povolené osoby. Dcera přidaná jako výjimka se dovolá vždy.',
)

export const quiz_DG_SIM_23 = new QuizModel(
  'DG-SIM-23',
  'Řešení technických problémů — počítač vs. síť  (B varianta k SIM-10)',
  'Panu Bohumilovi se notebook nepřipojí k domácí Wi-Fi (hlásí „bez připojení“), ale telefon na téže Wi-Fi funguje normálně a stránky načítá.',
  'Kde je pravděpodobně problém a jak by měl pan Bohumil postupovat?',
  [
    {
      text: 'Problém je na straně notebooku, ne sítě (telefon funguje). Ve Wi-Fi nastavení notebooku síť „zapomene“ a znovu se připojí zadáním hesla; případně notebook restartuje.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Restartuje router — internet zjevně nefunguje.',
      isCorrect: false,
      message:
        'chybná diagnostika — telefon na téže Wi-Fi funguje, takže síť ani router problém nemají',
    },
    {
      text: 'Zavolá poskytovateli internetu a nahlásí výpadek.',
      isCorrect: false,
      message: 'špatný adresát — výpadek by postihl i telefon; závada je v notebooku',
    },
    {
      text: 'Koupí novou Wi-Fi kartu do notebooku.',
      isCorrect: false,
      message: 'předčasné a nákladné — nejdřív zkusit znovupřipojení a restart',
    },
  ],
  '5.1',
  '3',
  'Když jedno zařízení na Wi-Fi funguje a druhé ne, problém je v tom nefunkčním zařízení, ne v síti. Postup: (1) na daném zařízení Wi-Fi vypnout a zapnout; (2) síť „zapomenout“ a znovu připojit heslem; (3) restart zařízení. Teprve pokud nefunguje žádné zařízení, je na řadě router nebo poskytovatel.',
)

export const quiz_DG_SIM_24 = new QuizModel(
  'DG-SIM-24',
  'AI gramotnost — ověření tvrzení od AI  (B varianta k SIM-11)',
  'Paní Emilie požádá AI asistenta o postup, jak zažádat o příspěvek na péči. AI odpoví podrobně a uvede i „§ 7 zákona č. 999/2011 Sb.“ a konkrétní webový odkaz.',
  'Jak by měla paní Emilie s odpovědí naložit, než se podle ní zařídí?',
  [
    {
      text: 'Postup i uvedený paragraf a odkaz si ověří na oficiálním zdroji (mpsv.cz, Portál občana) — AI může zákon i odkaz uvést nepřesně nebo smyšleně.',
      isCorrect: true,
      message: '',
    },
    {
      text: 'Řídí se odpovědí — uvádí konkrétní paragraf a odkaz, takže musí být přesná.',
      isCorrect: false,
      message:
        'falešná přesnost — AI umí vygenerovat věrohodně vypadající, ale neexistující paragrafy a odkazy',
    },
    {
      text: 'Klikne na uvedený odkaz; pokud se stránka otevře, je informace správná.',
      isCorrect: false,
      message: 'otevřená stránka nezaručuje správnost obsahu ani platnost citovaného zákona',
    },
    {
      text: 'Zeptá se AI, zda si je jistá; když potvrdí, uvěří.',
      isCorrect: false,
      message: 'AI potvrdí i nesprávnou informaci — vlastní potvrzení není ověření',
    },
  ],
  '5.4',
  '4',
  'AI dokáže vygenerovat sebejisté a konkrétní údaje (čísla zákonů, paragrafy, odkazy), které ale mohou být nepřesné nebo zcela smyšlené („halucinace“). U úředních, zdravotních a právních věcí je AI nanejvýš vodítko — vždy ověřit u primárního oficiálního zdroje (mpsv.cz, Portál občana, příslušný úřad).',
)

export const activitiesByCategory: Record<string, SimulatorActivity[]> = {
  digitalni: [
    quiz_DG_SIM_01,
    quiz_DG_SIM_02,
    quiz_DG_SIM_03,
    quiz_DG_SIM_04,
    quiz_DG_SIM_05,
    quiz_DG_SIM_06,
    quiz_DG_SIM_07,
    quiz_DG_SIM_08,
    quiz_DG_SIM_09,
    quiz_DG_SIM_10,
    quiz_DG_SIM_11,
    quiz_DG_SIM_12,
    quiz_DG_SIM_13,
    quiz_DG_SIM_14,
    quiz_DG_SIM_15,
    quiz_DG_SIM_16,
    quiz_DG_SIM_17,
    quiz_DG_SIM_18,
    quiz_DG_SIM_19,
    quiz_DG_SIM_20,
    quiz_DG_SIM_21,
    quiz_DG_SIM_22,
    quiz_DG_SIM_23,
    quiz_DG_SIM_24,
  ],
  // Začátek části generované pomocí utilities/extract_quizzes.mjs
  financni: [
    {
      "type": "sim",
      "id": "FG-SIM-01",
      "name": "vishing",
      "text": "Pan Antonín dostane podvodný telefonát od ženy tvrdící, že je z banky. Žádá PIN a číslo karty pod hrozbou zablokování účtu.",
      "question": "Co by měl pan Antonín udělat?",
      "answers": [
        {
          "text": "Okamžitě zavěsí a zavolá bance na číslo z karty (ČS: 800 207 207).",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Sdělí údaje — zní přesvědčivě a nechce přijít o peníze.",
          "isCorrect": false,
          "message": "naivita pod finančním tlakem"
        },
        {
          "text": "Zavěsí a zavolá synovi.",
          "isCorrect": false,
          "message": "delegování — syn nemá přístup k účtu"
        },
        {
          "text": "Zeptá se na zaměstnanecké číslo a zavolá zpět.",
          "isCorrect": false,
          "message": "nedostatečné ověření — spoofing čísel"
        }
      ],
      "dc": "4.2",
      "ur": "2",
      "explanation": "Banka nikdy nežádá PIN po telefonu. Zavěsit a zavolat na číslo z VAŠÍ karty."
    },
    {
      "type": "sim",
      "id": "FG-SIM-02",
      "name": "jak nepadnout na výnos",
      "text": "Paní Bohumila dostane nabídku zaručeného 18% výnosu bez rizika. Má 200 000 Kč na spořicím účtu.",
      "question": "Jak by měla paní Bohumila k této nabídce přistoupit?",
      "answers": [
        {
          "text": "Odmítne — zaručený 18% výnos bez rizika neexistuje. Ověří firmu v registru ČNB.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Převede část úspor jako test.",
          "isCorrect": false,
          "message": "falešná bezpečnost — podvodníci první výnos často vyplatí"
        },
        {
          "text": "Zeptá se sousedky.",
          "isCorrect": false,
          "message": "nevhodný zdroj"
        },
        {
          "text": "Zaregistruje se a zeptá se více na podmínky.",
          "isCorrect": false,
          "message": "pozdní ověření — ověřit ČNB PŘED registrací"
        }
      ],
      "dc": "1.2",
      "ur": "2",
      "explanation": "Vysoký výnos + nízké riziko = vždy varovný signál. Ověřit licenci na cnb.cz/cs/spotrebitel."
    },
    {
      "type": "sim",
      "id": "FG-SIM-03",
      "name": "phishing",
      "text": "Pan Jaroslav dostane vizuálně věrný podvodný e-mail „z banky“ s tlačítkem „Ověřit totožnost“.",
      "question": "Co by měl pan Jaroslav udělat?",
      "answers": [
        {
          "text": "Neklikne. Přistoupí přímo na kb.cz nebo zavolá na linku KB (800 111 055).",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Klikne na tlačítko.",
          "isCorrect": false,
          "message": "naivita — podvodné stránky napodobují banky"
        },
        {
          "text": "Odpoví na e-mail.",
          "isCorrect": false,
          "message": "nevhodný postup"
        },
        {
          "text": "Pošle synovi.",
          "isCorrect": false,
          "message": "delegování"
        }
      ],
      "dc": "4.2",
      "ur": "2",
      "explanation": "Banka nikdy nezasílá urgentní výzvy přes e-mail. Vždy zadat URL banky ručně."
    },
    {
      "type": "sim",
      "id": "FG-SIM-04",
      "name": "FG-A1 Platební nástroje",
      "text": "Paní Ludmila má novou kreditní kartu a neví, jak obě karty používat.",
      "question": "Jak by měla paní Ludmila správně používat obě karty?",
      "answers": [
        {
          "text": "Debetní na běžné nákupy. Kreditní jen v nouzi — vždy splatí celek do konce měsíce.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Kreditní platí vše — má kredit 20 000 Kč.",
          "isCorrect": false,
          "message": "chybné pochopení kreditu — min. splátka vede k nárůstu dluhu"
        },
        {
          "text": "Používá jen debetní, kreditní dá do zásuvky.",
          "isCorrect": false,
          "message": "zbytečná opatrnost"
        },
        {
          "text": "Používá libovolnou — jsou stejné.",
          "isCorrect": false,
          "message": "neznalost základních rozdílů"
        }
      ],
      "dc": "4.1",
      "ur": "1",
      "explanation": "Debetní = vlastní peníze. Kreditní = půjčka. Kreditní vždy splatit v plné výši do termínu."
    },
    {
      "type": "sim",
      "id": "FG-SIM-05",
      "name": "FG-B4 Půjčka a RPSN",
      "text": "Pan Miloslav porovnává: banka RPSN 8,5 % / 3 roky vs. nebankovní společnost 990 Kč měsíčně / RPSN 29,9 % / 5 let.",
      "question": "Která nabídka je výhodnější?",
      "answers": [
        {
          "text": "Nabídka A (RPSN 8,5 %) — celkem ~57 000 Kč vs. ~80 000 Kč u nabídky B.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Nabídka B — měsíční splátka 990 Kč je nižší.",
          "isCorrect": false,
          "message": "záměna měsíční splátky za celkové náklady"
        },
        {
          "text": "Porovná přes online srovnávač.",
          "isCorrect": false,
          "message": "suboptimální — již má dvě nabídky s RPSN"
        },
        {
          "text": "Nepůjčí si vůbec.",
          "isCorrect": false,
          "message": "příliš konzervativní"
        }
      ],
      "dc": "1.3",
      "ur": "2",
      "explanation": "RPSN je jediné číslo ukazující skutečnou cenu půjčky. Vždy porovnávejte RPSN, ne měsíční splátku."
    },
    {
      "type": "sim",
      "id": "FG-SIM-06",
      "name": "FG-D4 Bezpečné IB a mobilní bankovnictví",
      "text": "Paní Věra chce zaplatit složenku online. Bojí se, jak to funguje bezpečně.",
      "question": "Které pravidlo pro bezpečné mobilní bankovnictví je správné?",
      "answers": [
        {
          "text": "Vždy ověří číslo účtu a částku. Jen oficiální aplikaci z App Store / Google Play. PIN nikomu nesděluje.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Uloží PIN do poznámek v telefonu.",
          "isCorrect": false,
          "message": "kritická chyba"
        },
        {
          "text": "Platí jen přes veřejnou Wi-Fi.",
          "isCorrect": false,
          "message": "chybná logika — veřejná Wi-Fi je méně bezpečná"
        },
        {
          "text": "Stáhne aplikaci z odkazu v e-mailu.",
          "isCorrect": false,
          "message": "bezpečnostní riziko"
        }
      ],
      "dc": "4.1 + 4.2",
      "ur": "2",
      "explanation": "Bezpečné IB: jen oficiální aplikace, PIN nikomu, ověřit před odesláním, soukromá síť."
    },
    {
      "type": "sim",
      "id": "FG-SIM-07",
      "name": "FG-A2 Kontrola bankovního účtu",
      "text": "Pan Bohuslav si všimne položky 550 Kč — „NETFLIXCZ“ na výpisu. Netflix nemá.",
      "question": "Co by měl pan Bohuslav udělat?",
      "answers": [
        {
          "text": "Zavolá bance a nahlásí neautorizovanou transakci. Požádá o reklamaci.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Počká na další výpis.",
          "isCorrect": false,
          "message": "pasivita — neautorizované platby se neopravují samy"
        },
        {
          "text": "Zeptá se syna.",
          "isCorrect": false,
          "message": "zbytečné zpoždění"
        },
        {
          "text": "550 Kč je malá částka.",
          "isCorrect": false,
          "message": "podcenění rizika"
        }
      ],
      "dc": "1.3",
      "ur": "2",
      "explanation": "Každou neznámou transakci reklamovat co nejdříve. Banka musí prošetřit do 15 pracovních dnů."
    },
    {
      "type": "sim",
      "id": "FG-SIM-08",
      "name": "FG-A3 Nakupování a práva spotřebitele",
      "text": "Paní Marcela objednala boty online ve špatné velikosti. E-shop tvrdí, že je nelze vrátit, protože byly zkoušeny.",
      "question": "Jak by měla paní Marcela postupovat?",
      "answers": [
        {
          "text": "Boty může vrátit do 14 dnů bez udání důvodu — zákonné právo při nákupu na dálku.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Akceptuje odmítnutí.",
          "isCorrect": false,
          "message": "neznalost práv — zkoušení neomezuje právo na odstoupení"
        },
        {
          "text": "Zeptá se na Heurece.",
          "isCorrect": false,
          "message": "nevhodný zdroj pro řešení sporu"
        },
        {
          "text": "Obrátí se na CZC.cz.",
          "isCorrect": false,
          "message": "nerelevantní zdroj"
        }
      ],
      "dc": "2.3",
      "ur": "2",
      "explanation": "Při nákupu na dálku: právo odstoupit do 14 dnů BEZ UDÁNÍ DŮVODU — i po zkoušení."
    },
    {
      "type": "sim",
      "id": "FG-SIM-09",
      "name": "FG-A4 Čtení smluv",
      "text": "Paní Růžena podepisuje smlouvu na mobilní tarif. Poradce naléhá. Všimne si klauzule o změně ceny.",
      "question": "Jak by měla paní Růžena postupovat?",
      "answers": [
        {
          "text": "Odmítne podepsat na místě. Vezme smlouvu domů a až pak se rozhodne.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Podepíše — poradce říká, že jde o standardní smlouvu.",
          "isCorrect": false,
          "message": "slepá důvěra autoritě"
        },
        {
          "text": "Podepíše a hned zruší.",
          "isCorrect": false,
          "message": "chybná logika"
        },
        {
          "text": "Zeptá se poradce na klauzuli.",
          "isCorrect": false,
          "message": "konflikt zájmů"
        }
      ],
      "dc": "1.2",
      "ur": "2",
      "explanation": "Klauzule o změně ceny je zásadní red flag. Právo na čas k přečtení smlouvy je zákonné."
    },
    {
      "type": "sim",
      "id": "FG-SIM-10",
      "name": "FG-C1 Pojištění a ochrana rizik",
      "text": "Pan František platí 3 pojistky — celkem 1 800 Kč měsíčně. Neví, co kryjí.",
      "question": "Jak by měl pan František ke svým pojistkám přistoupit?",
      "answers": [
        {
          "text": "Poradí se s nezávislým poradcem nebo porovná pojistky na srovnávači.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Zruší všechny.",
          "isCorrect": false,
          "message": "přehnaná reakce"
        },
        {
          "text": "Ponechá vše.",
          "isCorrect": false,
          "message": "pasivita — zbytečný přeplatek"
        },
        {
          "text": "Zeptá se agenta vlastní pojišťovny.",
          "isCorrect": false,
          "message": "konflikt zájmů"
        }
      ],
      "dc": "1.3",
      "ur": "2",
      "explanation": "Revize pojistek jednou za 2–3 roky je správná finanční hygiena. Nezávislý poradce nemá zájem udržet zbytečné pojistky."
    },
    {
      "type": "sim",
      "id": "FG-SIM-11",
      "name": "FG-B5 Důchod a dědictví",
      "text": "Paní Alena odejde za 2 měsíce do důchodu. Neví, kolik dostane.",
      "question": "Jak by měla paní Alena zjistit předpokládanou výši svého důchodu?",
      "answers": [
        {
          "text": "Přihlásí se na ePortál ČSSZ (eportal.cssz.cz) přes BankID a zobrazí výši důchodu.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Zeptá se přítelkyně.",
          "isCorrect": false,
          "message": "nerelevantní zdroj"
        },
        {
          "text": "Navštíví pobočku ČSSZ.",
          "isCorrect": false,
          "message": "zbytečné — ePortál je okamžitý"
        },
        {
          "text": "Počká, až jí ČSSZ pošle oznámení.",
          "isCorrect": false,
          "message": "pozdní — klíčové je znát před odchodem"
        }
      ],
      "dc": "5.1",
      "ur": "2",
      "explanation": "ePortál ČSSZ (eportal.cssz.cz) — přihlášení přes BankID — zobrazí předpokládanou výši důchodu ihned."
    },
    {
      "type": "sim",
      "id": "FG-SIM-12",
      "name": "FG-D1 Práva na finančním trhu",
      "text": "Pan Oldřich má spor s bankou o neautorizované poplatky. Banka reklamaci odmítla.",
      "question": "Jak by měl pan Oldřich postupovat bez nutnosti jít k soudu?",
      "answers": [
        {
          "text": "Obrátí se na Finančního arbitra ČR (finarbitr.cz) — bezplatné a mimosoudní řešení sporu.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Najme právníka a jde k soudu.",
          "isCorrect": false,
          "message": "zbytečně nákladné"
        },
        {
          "text": "Napíše stížnost na ČNB.",
          "isCorrect": false,
          "message": "ČNB řeší dohled, ne individuální spory"
        },
        {
          "text": "Napíše negativní recenzi.",
          "isCorrect": false,
          "message": "nemá právní efekt"
        }
      ],
      "dc": "2.3",
      "ur": "2",
      "explanation": "Finanční arbitr ČR (finarbitr.cz) — bezplatně, do 90 dnů. Podmínka: klient podal reklamaci u instituce a nebyl uspokojen."
    },
    {
      "type": "sim",
      "id": "FG-SIM-13",
      "name": "vishing (pokročilý)",
      "text": "Paní Boženě zavolá muž, který jmenuje její plné jméno, číslo účtu a poslední tři platby. Říká, že zaznamenali podvod a potřebují ověřit její heslo do IB pro zablokování.",
      "question": "Co by měla paní Božena udělat?",
      "answers": [
        {
          "text": "Okamžitě zavěsí. Znalost údajů neznamená, že volá skutečná banka — útočníci získávají data z úniků. Zavolá na číslo z VAŠÍ karty.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Důvěřuje mu — zná všechny její transakce, což může vědět jen banka.",
          "isCorrect": false,
          "message": "nejnebezpečnější omyl úrovně 3 — útočníci kupují uniklá data"
        },
        {
          "text": "Zavěsí a ověří identitu přes web banky.",
          "isCorrect": false,
          "message": "nedostatečné — web neobsahuje jména zaměstnanců"
        },
        {
          "text": "Zeptá se na služební číslo a ověří na webu.",
          "isCorrect": false,
          "message": "služební čísla nejsou veřejně dostupná"
        }
      ],
      "dc": "4.2",
      "ur": "3",
      "explanation": "Útočníci systémově nakupují uniklé databáze s plnými finančními profily obětí. Znalost jména, čísla účtu i transakcí je možná bez přístupu k bankovnímu systému. Banka nikdy neverifikuje identitu přes heslo nebo PIN po telefonu."
    },
    {
      "type": "sim",
      "id": "FG-SIM-14",
      "name": "sofistikovaný investiční podvod",
      "text": "Pan Vladislav vložil 30 000 Kč do „InvestCZ Premier“ a po měsíci skutečně dostal 4 500 Kč výnos. Nyní ho vyzývají vložit dalších 150 000 Kč za „akci VIP“.",
      "question": "Jak by měl pan Vladislav k nové výzvě přistoupit?",
      "answers": [
        {
          "text": "Nepošle další peníze. Ověří certifikát ČNB přímo na cnb.cz — ne přes odkaz společnosti. První výnos je návnada.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Vloží 150 000 Kč — již dostal výnos, takže je to legitimní firma.",
          "isCorrect": false,
          "message": "lure tactic — první výnos je záměr jak získat důvěru; po druhé vkladu společnost zmizí"
        },
        {
          "text": "Vloží menší částku — třeba 50 000 Kč.",
          "isCorrect": false,
          "message": "stále riziko — jaká částka je vložena není podstatné"
        },
        {
          "text": "Zveřejní zkušenost na Facebooku.",
          "isCorrect": false,
          "message": "nevhodný zdroj — přátelé nemusí znát tuto společnost"
        }
      ],
      "dc": "1.2",
      "ur": "3",
      "explanation": "Lure tactic: společnost skutečně vyplatí první výnos, aby získala důvěru, pak přesvědčí k vyššímu vkladu a zmizí. Ověření ČNB: vždy zadat cnb.cz ručně do prohlížeče — ne přes odkaz."
    },
    {
      "type": "sim",
      "id": "FG-SIM-15",
      "name": "pokročilý phishing",
      "text": "Paní Helena dostane e-mail identický s komunikací KB — logo, barvy, podpis. V adresovém řádku vidí https://kb-secure.cz/overeni se zámečkem. Text říká, že musí do 48 hodin ověřit účet.",
      "question": "Co by měla paní Helena udělat?",
      "answers": [
        {
          "text": "Neklikne. Zámeček není zárukou legitimity — ověřuje jen šifrování. Přistoupí přímo na kb.cz zadáním ručně.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Klikne — zámeček (https) znamená, že stránka je bezpečná.",
          "isCorrect": false,
          "message": "nejčastější omyl úrovně 3 — https ověřuje jen šifrování, ne kdo stránku provozuje"
        },
        {
          "text": "Zeptá se syna přes SMS.",
          "isCorrect": false,
          "message": "delegování — mezitím by mohla kliknout"
        },
        {
          "text": "Odpoví na e-mail.",
          "isCorrect": false,
          "message": "nebezpečné — potvrdí aktivitu adresy"
        }
      ],
      "dc": "4.2",
      "ur": "3",
      "explanation": "HTTPS zámeček dokazuje pouze to, že datový přenos je šifrovaný — neříká nic o tom, kdo web provozuje. Podvodníci zaregistrují kb-secure.cz a získají bezplatný SSL certifikát během minut. Jediné ověření: zadat URL RUČNĚ."
    },
    {
      "type": "sim",
      "id": "FG-SIM-16",
      "name": "mobilní platby a limity",
      "text": "Pan Zdeněk platí v obchodě 850 Kč. POS nepřijímá kartu zasunutím. Možnosti: (A) Google Pay, (B) bezkontaktně kartou — limit 500 Kč, (C) hotovost — má 600 Kč, (D) zavolat synovi.",
      "question": "Jak by měl pan Zdeněk zaplatit?",
      "answers": [
        {
          "text": "Použije Google Pay — bezkontaktní platba bez limitu po ověření biometrií. Pokryje 850 Kč.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Přiloží kartu k terminálu — bezkontaktní platba musí projít.",
          "isCorrect": false,
          "message": "chybná znalost limitu — bezkontaktní karta bez PINu max 500 Kč"
        },
        {
          "text": "Zaplatí hotovostí 600 Kč, zbytek doplatí příště.",
          "isCorrect": false,
          "message": "nelze částečně zaplatit; Google Pay pokryje 850 Kč"
        },
        {
          "text": "Zavolá synovi.",
          "isCorrect": false,
          "message": "zbytečné delegování — má Google Pay"
        }
      ],
      "dc": "4.1",
      "ur": "3",
      "explanation": "Bezkontaktní karta bez PINu: limit 500 Kč. Google Pay / Apple Pay s biometrií: bez limitu — ověření otiskem nebo obličejem nahrazuje PIN. Google Pay je stejně bezpečné jako karta — používá jednorázový token."
    },
    {
      "type": "sim",
      "id": "FG-SIM-17",
      "name": "refinancování",
      "text": "Paní Dagmar splácí půjčku RPSN 24 % / 3 roky (zbývá 65 000 Kč). Banka nabízí refinancování RPSN 9 %, ale nebankovní společnost si účtuje 8% poplatek za předčasné splacení (5 200 Kč).",
      "question": "Jak by měla paní Dagmar rozhodnout?",
      "answers": [
        {
          "text": "Spočítá celkové náklady: stávající ~47 000 Kč úroky vs. refinancování 5 200 Kč poplatek + ~17 550 Kč úroky = ~22 750 Kč. Refinancování ušetří — vyplatí se.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Nerefinancuje — poplatek 5 200 Kč je hodně.",
          "isCorrect": false,
          "message": "pohled jen na poplatek — úspora na úrokových nákladech je výrazně vyšší"
        },
        {
          "text": "Refinancuje okamžitě bez počítání — RPSN 9 % je vždy lepší než 24 %.",
          "isCorrect": false,
          "message": "příliš zjednodušená logika — poplatek může v některých případech refinancování prodražit"
        },
        {
          "text": "Zeptá se v bance, co doporučují.",
          "isCorrect": false,
          "message": "konflikt zájmů — banka má zájem na refinancování"
        }
      ],
      "dc": "1.3",
      "ur": "3",
      "explanation": "Rozhodování o refinancování: vždy spočítat celkové náklady — RPSN + jednorázové poplatky. V tomto případě refinancování ušetří ~19 000 Kč. Pomoc: dluhova.cz nebo AFIZ (afiz.cz)."
    },
    {
      "type": "sim",
      "id": "FG-SIM-18",
      "name": "podvod přes falešnou aplikaci",
      "text": "Pan Rudolf dostane SMS: „Servis24 vyžaduje bezpečnostní aktualizaci — csas-update.cz/app“. Má starou verzi aplikace a ví, že aktualizace jsou důležité.",
      "question": "Jak by měl pan Rudolf postupovat?",
      "answers": [
        {
          "text": "Neklikne. Otevře Google Play nebo App Store, vyhledá Servis24 přímo tam a nainstaluje aktualizaci z oficiálního obchodu.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Klikne na odkaz — ČS opravdu posílá notifikace o aktualizacích.",
          "isCorrect": false,
          "message": "kritická chyba — ČS nikdy neposílá odkaz na stažení přes SMS; instalace vede k bankovnímu trojanovi"
        },
        {
          "text": "Zavolá na linku ČS (800 207 207) a zeptá se.",
          "isCorrect": false,
          "message": "částečně správné, ale zbytečné — použít jednoduché pravidlo: aplikace vždy z oficiálního obchodu"
        },
        {
          "text": "Přesune SMS do spamu a aplikaci neaktualizuje vůbec.",
          "isCorrect": false,
          "message": "správně neklikat, ale aplikace nesprávně neaktualizována; správně je aktualizovat přes obchod"
        }
      ],
      "dc": "4.1 + 4.2",
      "ur": "3",
      "explanation": "Bankovní aplikace se vždy stahuje a aktualizuje POUZE přes Google Play nebo App Store — nikdy přes odkaz v SMS nebo e-mailu. Bankovní trojané způsobují úplnou ztrátu kontroly nad financemi."
    },
    {
      "type": "sim",
      "id": "FG-SIM-19",
      "name": "opakující se podvod",
      "text": "Paní Květa si všimne 6 plateb za 2 měsíce: 39 Kč, 49 Kč, 29 Kč, 59 Kč, 39 Kč, 49 Kč — různým neznámým subjektům. Celkem 264 Kč měsíčně.",
      "question": "Jak by měla paní Květa tuto situaci řešit?",
      "answers": [
        {
          "text": "Nahlásí bance VŠECHNY podezřelé transakce najednou jako kompromitaci karty. Požádá o zablokování a vydání nové. Podá oznámení na policii (cybercrime.cz).",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Reklamuje každou platbu zvlášť postupně.",
          "isCorrect": false,
          "message": "neefektivní — kompromitovaná karta mezitím generuje další platby; správně je zablokovat okamžitě"
        },
        {
          "text": "Zruší kartu a bude platit jen hotově.",
          "isCorrect": false,
          "message": "příliš radikální — správně je zablokovat kompromitovanou a vydat novou"
        },
        {
          "text": "Zkontroluje, jestli nemá zaplacená předplatná, která zapomněla.",
          "isCorrect": false,
          "message": "podcenění — 6 různých neznámých subjektů je jasný signál kompromitace"
        }
      ],
      "dc": "1.3",
      "ur": "3",
      "explanation": "Vzorec malých opakujících se plateb je signál kompromitace karty — útočníci testovacími mikroplatbami ověřují funkčnost ukradených údajů. Postup: nahlásit jako kompromitaci, zablokovat kartu, oznámení policii. Banka je povinna vrátit všechny neautorizované platby."
    },
    {
      "type": "sim",
      "id": "FG-SIM-20",
      "name": "spor s e-shopem po lhůtě",
      "text": "Pan František si před 6 týdny objednal nastavitelný stolek za 4 200 Kč. Po 5 týdnech se mechanismus přestal pohybovat — vada. E-shop říká, že reklamační lhůta skončila.",
      "question": "Má pan František nějaké právo?",
      "answers": [
        {
          "text": "Ano — ze zákona má 2letou zákonnou záruku. Vada se projevila po 5 týdnech — je v záruce. Odešle písemnou reklamaci.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Nemá — 14 dnů na vrácení už uplynulo.",
          "isCorrect": false,
          "message": "záměna dvou práv — 14 dnů je odstoupení bez důvodu; záruka je úplně jiné právo (2 roky)"
        },
        {
          "text": "Může reklamovat, jen když vadu způsobil e-shop.",
          "isCorrect": false,
          "message": "vada do 12 měsíců se předpokládá jako výrobní; František nemusí dokazovat původ"
        },
        {
          "text": "Zeptá se na ČOI.",
          "isCorrect": false,
          "message": "ČOI až při odmítnutí; nejprve reklamovat u e-shopu"
        }
      ],
      "dc": "2.3",
      "ur": "3",
      "explanation": "Zákonná záruka (2 roky) a právo na odstoupení do 14 dnů jsou dvě RŮZNÁ zákonná práva. Vada do 12 měsíců se předpokládá existující při předání (vyvratitelná domněnka). E-shop má 30 dnů na vyřízení reklamace."
    },
    {
      "type": "sim",
      "id": "FG-SIM-21",
      "name": "arbitrážní doložka",
      "text": "Paní Milada dostane smlouvu na spořicí účet. Na straně 6: „Všechny spory budou řešeny výhradně rozhodčím řízením. Klient se zříká práva na obecný soud.“ Poradce říká, že je to standardní podmínka.",
      "question": "Jak by měla paní Milada na tuto doložku reagovat?",
      "answers": [
        {
          "text": "Odmítne podepsat. Arbitrážní doložky zbavující práva na soud jsou ze zákona neplatné (NS ČR 2024). Požádá o smlouvu bez této doložky.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Podepíše — arbitrážní řízení je rychlejší a levnější než soud.",
          "isCorrect": false,
          "message": "zkreslená interpretace — soukromé rozhodčí soudy nemají garanci nezávislosti"
        },
        {
          "text": "Podepíše, ale bude doložku ignorovat.",
          "isCorrect": false,
          "message": "rizikový přístup — pozdější bránění se jejímu vymáhání může být komplikované"
        },
        {
          "text": "Zeptá se právníka.",
          "isCorrect": false,
          "message": "zbytečné — NS ČR 2024 jasně stanovil neplatnost; může odmítnout bez právního poradenství"
        }
      ],
      "dc": "1.2",
      "ur": "4",
      "explanation": "Arbitrážní doložky zbavující spotřebitele práva na soud jsou od NS ČR 2024 neplatné. „Rozhodčí soud ČR, s.r.o.“ je soukromý komerční subjekt. Práva spotřebitele: obecný soud, finanční arbitr, ČOI."
    },
    {
      "type": "sim",
      "id": "FG-SIM-22",
      "name": "skryté výjimky a podpojištění",
      "text": "Pan Bedřich má cestovní pojištění. Onemocněl v Řecku — hospitalizace 45 000 Kč. Pojišťovna odmítla platit: cukrovka 2. typu existovala před pojištěním — pre-existing condition výjimka čl. 8.3.",
      "question": "Jak by měl pan Bedřich postupovat?",
      "answers": [
        {
          "text": "Přečte čl. 8.3 smlouvy. Pokud hospitalizace nesouvisela s cukrovkou, reklamuje. Pokud pojišťovna odmítne, podá stížnost na ČAP nebo finančnímu arbitrovi.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Akceptuje odmítnutí — cukrovka existovala před pojištěním.",
          "isCorrect": false,
          "message": "příliš pasivní — výjimka se vztahuje jen na příčiny přímo spojené s pre-existing condition"
        },
        {
          "text": "Najme právníka a jde okamžitě k soudu.",
          "isCorrect": false,
          "message": "příliš agresivní první krok — nejprve reklamace, pak ČAP nebo arbitr"
        },
        {
          "text": "Zaplatí ze svých úspor.",
          "isCorrect": false,
          "message": "vzdání se bez pokusu — reklamace může uspět"
        }
      ],
      "dc": "1.3",
      "ur": "3",
      "explanation": "Pre-existing condition výjimky se vztahují jen na léčbu přímo spojenou s preexistující nemocí — ne na všechna onemocnění. Reklamační postup: potvrzení od lékaře, že hospitalizace nesouvisela s cukrovkou. Při odmítnutí: ČAP (cap.cz) nebo Finanční arbitr (finarbitr.cz)."
    },
    {
      "type": "sim",
      "id": "FG-SIM-23",
      "name": "break-even analýza a třetí pilíř",
      "text": "Pan Antonín (62 let) může jít do důchodu — důchod 19 500 Kč. Když počká do 65, bude 23 000 Kč (+3 500 Kč). Má penzijní připojištění 180 000 Kč.",
      "question": "Co by měl pan Antonín zvážit při rozhodování?",
      "answers": [
        {
          "text": "Spočítá break-even: 36 měsíců × 19 500 = 702 000 Kč / 3 500 = cca 200 měsíců = cca 16–17 let (věk 78–79). Zváží zdravotní stav, rodinnou anamnézu a PP 180 000 Kč.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Počká do 65 let — vyšší důchod je vždy lepší.",
          "isCorrect": false,
          "message": "chybějící kontext — break-even je ~78 let; při kratší předpokládané délce života je okamžitý důchod výhodnější"
        },
        {
          "text": "Jde do důchodu okamžitě — peníze dnes jsou lepší.",
          "isCorrect": false,
          "message": "příliš zjednodušené — bez break-even analýzy nelze říci, co je lepší"
        },
        {
          "text": "Zeptá se v ČSSZ, co doporučují.",
          "isCorrect": false,
          "message": "ČSSZ neradí — nezávislý poradce nebo vlastní výpočet je lepší"
        }
      ],
      "dc": "5.1",
      "ur": "4",
      "explanation": "Optimalizace důchodu: break-even analýza (odložené měsíce × okamžitý důchod) / měsíční navýšení. Break-even Antonína: ~17 let = věk 79. PP 180 000 Kč lze vybrat od 60 let. Pro personalizované poradenství: AFIZ (afiz.cz)."
    },
    {
      "type": "sim",
      "id": "FG-SIM-24",
      "name": "mis-selling",
      "text": "Paní Vlasta vložila 300 000 Kč do investičního produktu, protože poradce řekl, že „je to jako spořicí účet, jen lepší“. Po roce je hodnota 257 000 Kč (−43 000 Kč). V dotazníku měla zaznamenanou nízkou toleranci rizika.",
      "question": "Jaké právo má paní Vlasta?",
      "answers": [
        {
          "text": "Má nárok z důvodu mis-sellingu: banka měla doporučit produkt odpovídající profilu „nízká tolerance rizika“. Podá stížnost na ČNB a finančnímu arbitrovi.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Nemá nárok — podepsala smlouvu a investice podléhají riziku.",
          "isCorrect": false,
          "message": "ignorování mis-sellingu — podpis nezbavuje banku povinnosti doporučit vhodný produkt"
        },
        {
          "text": "Může reklamovat, jen když banka udělala formální chybu.",
          "isCorrect": false,
          "message": "příliš úzké — mis-selling je hmotněprávní porušení, ne jen formální chyba"
        },
        {
          "text": "Prodá investici a vezme ztrátu.",
          "isCorrect": false,
          "message": "vzdání se bez pokusu — mis-selling je zákonné porušení a Vlasta může uspět"
        }
      ],
      "dc": "2.3",
      "ur": "4",
      "explanation": "Mis-selling je zákonné porušení §15b zákona o kapitálovém trhu. Banka je povinna doporučit produkt odpovídající investičnímu profilu klienta. Stížnost: ČNB (cnb.cz) + finanční arbitr (finarbitr.cz). Dokumentace: investiční dotazník, záznam schůzky, smlouvy."
    },
    {
      "type": "sr",
      "id": "FG-SR-01",
      "name": "Rozpoznání podvodu",
      "question": "Když mi někdo zavolá a říká, že je z banky a potřebuje ověřit moje údaje, vím, jak správně zareagovat.",
      "answers": [
        {
          "text": "Nevím — pravděpodobně bych sdělil/a, co chtějí.",
          "level": 1
        },
        {
          "text": "Tuším, že něco není v pořádku, ale pod naléháním bych možná údaje sdělil/a.",
          "level": 2
        },
        {
          "text": "Většinou bych zavěsil/a a zavolal/a na číslo z karty, ale mám pochybnosti.",
          "level": 3
        },
        {
          "text": "Vždy okamžitě zavěsím — banka nikdy nežádá PIN. Zavolám na číslo z karty.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "FG-SR-02",
      "name": "Riziko a výnos",
      "question": "Když dostanu nabídku investice se zaručeně vysokým výnosem bez rizika, vím, jak ji vyhodnotit.",
      "answers": [
        {
          "text": "Zaručený vysoký výnos zní dobře — zvážil/a bych to.",
          "level": 1
        },
        {
          "text": "Tuším, že něco není v pořádku, ale nejsem si jistý/á, co hledat.",
          "level": 2
        },
        {
          "text": "Většinou takovou nabídku odmítnu a ověřím ČNB, ale ne vždy vím jak.",
          "level": 3
        },
        {
          "text": "Zaručený vysoký výnos bez rizika neexistuje — vždy ověřím v registru ČNB.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "FG-SR-03",
      "name": "Platební nástroje",
      "question": "Vím, jaký je rozdíl mezi debetní a kreditní kartou a jak každou z nich správně používat.",
      "answers": [
        {
          "text": "Nevím, jaký je rozdíl — používám tu, která je po ruce.",
          "level": 1
        },
        {
          "text": "Vím, že je rozdíl, ale nejsem si jistý/á přesně v čem.",
          "level": 2
        },
        {
          "text": "Chápu rozdíl a většinou volím správnou kartu.",
          "level": 3
        },
        {
          "text": "Jasně rozumím rozdílu: debetní na běžné platby, kreditní s okamžitým splacením.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "FG-SR-04",
      "name": "Půjčka a RPSN",
      "question": "Když porovnávám dvě nabídky půjčky, vím, co je RPSN a proč je důležitější než měsíční splátka.",
      "answers": [
        {
          "text": "Nevím, co RPSN znamená — porovnávám jen měsíční splátku.",
          "level": 1
        },
        {
          "text": "Slyším o RPSN, ale přesně nechápu, proč je důležitější.",
          "level": 2
        },
        {
          "text": "Chápu, že RPSN zahrnuje všechny náklady, ale občas si nejsem jistý/á.",
          "level": 3
        },
        {
          "text": "RPSN vždy porovnávám přímo — zahrnuje úroky i poplatky a určuje skutečnou cenu.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "FG-SR-05",
      "name": "Bezpečné IB a mobilní bankovnictví",
      "question": "Jak bezpečně se cítíte při používání internetového nebo mobilního bankovnictví?",
      "answers": [
        {
          "text": "Vůbec IB nepoužívám — bojím se o bezpečnost peněz.",
          "level": 1
        },
        {
          "text": "IB používám jen výjimečně a vždy mám obavy.",
          "level": 2
        },
        {
          "text": "Většinou si jsem IB jistý/á, ale občas nevím, jestli je připojení bezpečné.",
          "level": 3
        },
        {
          "text": "Používám IB pravidelně a bezpečně — vím, jak ověřit připojení, PIN nezapisuji.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "FG-SR-06",
      "name": "Nakupování a práva spotřebitele",
      "question": "Když si objednám zboží online a chci ho vrátit, vím, jaká práva mám jako spotřebitel.",
      "answers": [
        {
          "text": "Nevím, jaká práva mám — doufám, že e-shop zboží vezme zpět.",
          "level": 1
        },
        {
          "text": "Vím, že nějaká práva mám, ale nevím, jak je uplatnit.",
          "level": 2
        },
        {
          "text": "Vím o 14denní lhůtě, ale nejsem si jistý/á všemi podmínkami.",
          "level": 3
        },
        {
          "text": "Vím, že mám 14 dnů na odstoupení bez důvodu, a vím, jak práva uplatnit.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "FG-SR-07",
      "name": "Čtení smluv",
      "question": "Když mi někdo předloží smlouvu k podpisu, cítím se jistý/á, že si ji přečtu a rozumím důležitým podmínkám.",
      "answers": [
        {
          "text": "Smlouvy čtu jen letmo — většinou podepíšu, co mi předloží.",
          "level": 1
        },
        {
          "text": "Přečtu smlouvu, ale ne vždy rozumím finančním podmínkám.",
          "level": 2
        },
        {
          "text": "Většinou si všimnu důležitých podmínek, ale občas potřebuji pomoct.",
          "level": 3
        },
        {
          "text": "Vždy přečtu před podpisem, hlídám klauzule o změně ceny, odmítnu pod tlakem.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "FG-SR-08",
      "name": "Kontrola bankovního účtu",
      "question": "Jak často kontrolujete své bankovní výpisy nebo transakce v internetovém bankovnictví?",
      "answers": [
        {
          "text": "Nikdy — spoléhám, že banka zkontroluje za mě.",
          "level": 1
        },
        {
          "text": "Občas — jen když vím, že jsem hodně utrácel/a.",
          "level": 2
        },
        {
          "text": "Jednou měsíčně — prohlédnu výpis, když mi přijde.",
          "level": 3
        },
        {
          "text": "Pravidelně (týdně nebo častěji) — kontroluji transakce a okamžitě reklamuji neznámé.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "FG-SR-09",
      "name": "Práva na finančním trhu",
      "question": "Když mám spor s bankou nebo pojišťovnou, vím, že existuje bezplatný způsob řešení kromě soudu.",
      "answers": [
        {
          "text": "Nevím — jediná možnost je soud nebo nechat to být.",
          "level": 1
        },
        {
          "text": "Slyším, že něco takového existuje, ale nevím, jak to funguje.",
          "level": 2
        },
        {
          "text": "Vím o finančním arbitrovi, ale nejsem si jistý/á, jak podat stížnost.",
          "level": 3
        },
        {
          "text": "Vím o Finančním arbitrovi ČR (finarbitr.cz) a vím, jak podat stížnost online.",
          "level": 4
        }
      ]
    }
  ],
  socialni: [
    {
      "type": "sim",
      "id": "SG-L2-SIM-01",
      "name": "Prosba vnučce o pomoc s nákupem",
      "text": "Babička sedí u stolu s vnučkou Janou a potřebuje, aby jí následující den pomohla s nákupem. Ví, že těžké tašky se jí nesou obtížně, zároveň ale nechce vnučku stavět před hotovou věc. Přemýšlí, jak svou prosbu vyjádřit jasně, vysvětlit, proč její pomoc potřebuje, a přitom na ni netlačit.",
      "question": "Která formulace nejlépe vyjadřuje jasnou prosbu, vysvětluje její důvod a přitom na vnučku netlačí?",
      "answers": [
        {
          "text": "Jani, zítra bych potřebovala něco zařídit kolem nákupu. Kdybys měla čas, možná bys mi mohla nějak pomoct.",
          "isCorrect": false,
          "message": "Prosba je zdvořilá a nenátlaková, ale není dost konkrétní. Vnučka neví přesně, s čím má pomoci ani proč je její pomoc potřeba."
        },
        {
          "text": "Jani, mohla bys mi zítra pomoct s nákupem? Těžké tašky se mi nesou špatně a tvoje pomoc by mi hodně usnadnila cestu domů.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Jani, zítra se mnou půjdeš na nákup. Potřebuji to a myslím, že po tom všem, co pro tebe dělám, mi můžeš vyhovět.",
          "isCorrect": false,
          "message": "Požadavek je konkrétní, ale je formulován jako příkaz a připomínání předchozí pomoci vytváří nátlak."
        },
        {
          "text": "Jani, pomohla bys mi zítra s nákupem? Sama bych ho asi zvládla, ale bylo by pro mě jednodušší, kdybys šla se mnou.",
          "isCorrect": false,
          "message": "Prosba naznačuje potřebu pomoci, ale babička ji vzápětí oslabuje a ztěžuje tak jasnou domluvu."
        }
      ],
      "dc": "2.1",
      "ur": "2",
      "explanation": "Dobrá žádost je jasná, vysvětluje skutečný důvod a netlačí druhého k určité odpovědi. Říkáme konkrétně, co potřebujeme a proč, ale zároveň respektujeme právo druhého souhlasit nebo odmítnout."
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-02",
      "name": "Domluva na rodinné návštěvě",
      "text": "Paní Ivana (67 let) chce uspořádat v neděli rodinný oběd. V rodinné skupinové konverzaci se už několik dní objevují neurčité zprávy typu „nějak se domluvíme“. Ivana potřebuje vědět, kolik lidí skutečně přijde, aby mohla nakoupit, zároveň ale nechce na ostatní tlačit ani jim určovat, co mají udělat.",
      "question": "Která odpověď paní Ivany je pro domluvu nejvhodnější?",
      "answers": [
        {
          "text": "Tak jak to s vámi v neděli vlastně je? Už několik dní nikdo pořádně neodpovídá a já opravdu nevím, co si o tom mám myslet.",
          "isCorrect": false,
          "message": "Zpráva vyjadřuje frustraci, ale neformuluje konkrétní požadavek ani termín, do kdy je potřeba odpovědět."
        },
        {
          "text": "V neděli bych ráda udělala oběd. Kdo bude chtít, může přijít, nějaké jídlo připravím a uvidíme podle situace, kolik nás bude.",
          "isCorrect": false,
          "message": "Je vstřícná, ale příliš neurčitá. Paní Ivana se z odpovědí stále nemusí dozvědět, pro kolik lidí má jídlo připravit."
        },
        {
          "text": "Prosím všechny, aby dorazili v neděli ve dvanáct. Už jsem s tím počítala, takže doufám, že si kvůli tomu nic jiného nezařídíte.",
          "isCorrect": false,
          "message": "Konkrétní čas je výhodou, formulace však předpokládá souhlas a vytváří tlak místo prostoru pro odpověď."
        },
        {
          "text": "Ráda bych vás v neděli ve 12 hodin pozvala na oběd. Napište mi prosím do pátku večer, zda přijdete, ať vím, pro kolik lidí mám nakoupit.",
          "isCorrect": true,
          "message": ""
        }
      ],
      "dc": "2.1",
      "ur": "2",
      "explanation": "Srozumitelná komunikace říká, co potřebuji, proč to potřebuji a do kdy. Jasnost není totéž co rozkaz, dobrou domluvu podporuje i možnost druhé strany svobodně odpovědět."
    },
    {
      "type": "sim",
      "id": "SG-L4-SIM-03",
      "name": "Domluva se sousedy na společné péči o předzahrádku",
      "text": "Paní Marie (70 let) bydlí v menším bytovém domě. Před domem je společná předzahrádka, o kterou se poslední dobou nikdo pravidelně nestará. Marie by ráda přispěla k jejímu zvelebení, ale ví, že sama vše zvládnout nemůže. V domovní skupinové konverzaci chce sousedům navrhnout společnou péči tak, aby bylo jasné, s čím by mohli pomoci, ale každý se mohl zapojit podle svých možností.",
      "question": "Která zpráva paní Marie nejlépe vyjadřuje jasný návrh spolupráce a zároveň respektuje možnosti ostatních?",
      "answers": [
        {
          "text": "Chtěla bych v sobotu dopoledne upravit naši předzahrádku. Sama zvládnu ostříhat suché rostliny, ale potřebovala bych pomoc se shrabáním listí a odnesením větví. Kdo by měl čas a chuť se přidat? Můžeme se předem domluvit, kdo s čím pomůže.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "V sobotu dopoledne budu pracovat na předzahrádce. Kdo budete mít čas, přijďte také a na místě se domluvíme, co bude potřeba udělat.",
          "isCorrect": false,
          "message": "Zpráva obsahuje konkrétní termín a dává sousedům možnost připojit se, ale není předem jasné, s čím je pomoc potřeba. Domluva proto zůstává méně přehledná a sousedé nevědí, jakou pomoc mohou nabídnout."
        },
        {
          "text": "Předzahrádka už nevypadá dobře a bylo by potřeba, aby se o ni někdo začal pravidelně starat. Snad se mezi námi najde někdo, kdo bude mít čas.",
          "isCorrect": false,
          "message": "Zpráva upozorňuje na problém, ale neobsahuje konkrétní návrh ani jasnou žádost o spolupráci. Odpovědnost navíc ponechává neurčitě na „někom“, místo aby paní Marie nabídla vlastní zapojení."
        },
        {
          "text": "Mohli bychom se někdy sejít a předzahrádku společně upravit. Napište, kdo by měl zájem, a podle toho bychom později vymysleli, kdy a co uděláme.",
          "isCorrect": false,
          "message": "Zpráva je vstřícná a nenátlaková, ale příliš neurčitá. Chybí konkrétní termín i jasnější představa o tom, co je potřeba udělat, což může společnou domluvu zbytečně oddálit."
        }
      ],
      "dc": "2.1",
      "ur": "4",
      "explanation": "Dobrá domluva je jasná, konkrétní a respektující. Pomáhá říct, co chceme společně udělat, kdy se to má uskutečnit, co můžeme nabídnout sami a s čím potřebujeme pomoc. Zároveň dáváme ostatním prostor zapojit se podle jejich možností, aniž bychom na ně tlačili. 2. Komunikujeme v konfliktní situaci"
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-04",
      "name": "Nezajištěný autobus na výlet",
      "text": "Paní Jana a její příbuzný organizují výlet pro skupinu. Příbuzný je rozčilený a řekne: „Ty jsi na ten výlet vůbec nezajistila autobus!“ Seniorka ví, že autobus skutečně není potvrzený. Potřebují rychle rozhodnout, co udělají dál.",
      "question": "Která reakce seniorky nejlépe pomůže konflikt převést do dohody?",
      "answers": [
        {
          "text": "Nemusíš na mě hned útočit. Kdybys mi včera připomněl, že autobus není potvrzený, nemuseli bychom teď řešit tento problém.",
          "isCorrect": false,
          "message": "Obranná reakce a přenášení části viny na druhou osobu přesouvají pozornost od řešení a mohou napětí dále zvýšit."
        },
        {
          "text": "Dobře, autobus potvrzený není. Nechme to teď být a vrátíme se k tomu zítra, až budeme oba klidnější.",
          "isCorrect": false,
          "message": "Krátké zklidnění může být užitečné, ale zde je potřeba jednat včas; úplné odložení může zhoršit praktický problém."
        },
        {
          "text": "Chápu, že tě to naštvalo. Autobus opravdu ještě potvrzený není. Pojďme teď vyřešit, co můžeme udělat. Můžeme třeba zavolat jiné cestovce.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Máš pravdu, je to moje chyba. Všechno zařídím sama, jen se prosím nezlob a už to neřešme.",
          "isCorrect": false,
          "message": "Převzetí veškeré odpovědnosti jen proto, aby konflikt skončil, není rovnocenná dohoda a může vést k dalšímu napětí."
        }
      ],
      "dc": "2.4",
      "ur": "2",
      "explanation": "V konfliktu pomáhá oddělit emoci, fakt a další krok. Cílem není určit, kdo vyhrál, ale vytvořit prostor pro řešení problému, na kterém se mohou podílet obě strany."
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-05",
      "name": "Obvinění kvůli hluku",
      "text": "Paní Dana (71 let) potká na chodbě souseda, který jí podrážděně řekne, že z jejího bytu byla v noci slyšet hlasitá hudba. Dana byla celý večer u dcery a její byt byl prázdný. Ví tedy, že hluk z jejího bytu nešel. Nechce přijmout neoprávněné obvinění, zároveň si ale přeje zachovat dobré sousedské vztahy.",
      "question": "Jaká reakce paní Dany je nejvhodnější?",
      "answers": [
        {
          "text": "To si nejdřív zjistěte, odkud ten hluk šel. Já jsem celý večer nebyla doma, takže není fér mě z toho hned obviňovat.",
          "isCorrect": false,
          "message": "Paní Dana oprávněně uvádí fakt, že nebyla doma, ale reaguje především obranně a vytýká sousedovi jeho způsob jednání. Tím může konflikt dále vyhrotit místo toho, aby pomohla ověřit, co se skutečně stalo."
        },
        {
          "text": "Asi máte pravdu, omlouvám se. Příště si dám větší pozor, i když jsem včera večer nebyla doma.",
          "isCorrect": false,
          "message": "Paní Dana přijímá vinu, přestože ví, že v době hluku nebyla doma. Asertivní reakce neznamená omluvit se jen proto, aby spor rychle skončil."
        },
        {
          "text": "Chápu, že vás noční hluk obtěžoval. Včera jsem ale nebyla doma. Zkusme zjistit, odkud se hudba skutečně ozývala.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Já jsem včera doma nebyla. Jestli vám hluk vadil, obraťte se prosím na správce domu, ten může zjistit, odkud se ozýval.",
          "isCorrect": false,
          "message": "Zapojení správce může být někdy užitečné, ale okamžité přenesení řešení na třetí osobu předčasně uzavírá možnost přímé věcné domluvy, přestože ji lze v této situaci nejprve využít."
        }
      ],
      "dc": "2.5",
      "ur": "2",
      "explanation": "Ve sporu lze uznat, že druhému něco vadí, a přitom nesouhlasit s jeho závěrem. Asertivní reakce se drží ověřitelných faktů, jasně vyjadřuje vlastní stanovisko a hledá další krok bez útoku nebo přijímání neoprávněné viny."
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-06",
      "name": "Neshoda kvůli dražšímu nákupu",
      "text": "Pan Josef (70 let) poslal synovi přes internetové bankovnictví peníze na materiál, který měli společně koupit. Syn koupil dražší variantu, aniž by se předem domluvili. Josef je rozladěný, protože počítal s jinou částkou, a chystá se synovi zavolat.",
      "question": "Kterou větu by měl pan Josef použít jako začátek rozhovoru?",
      "answers": [
        {
          "text": "Vidím, že nákup vyšel o 1 500 korun dráž, než jsme se domluvili. Můžeš mi říct proč? Pojďme se domluvit, jak podobné změny příště řešit předem.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Ty vždycky utrácíš víc, než je potřeba. Člověk se s tebou na něčem domluví a stejně si nakonec uděláš všechno po svém.",
          "isCorrect": false,
          "message": "Slova „vždycky“ a osobní hodnocení mění konkrétní problém v obecnou výčitku. To může vyvolat obranu místo věcného vysvětlení."
        },
        {
          "text": "Nechci se kvůli penězům hádat, takže to tentokrát nechám být. Jen doufám, že příště už sám poznáš, že takhle se to nedělá.",
          "isCorrect": false,
          "message": "Vyhnutí se rozhovoru problém neřeší. Pan Josef navíc očekává, že syn sám odhadne, co by měl příště udělat, místo aby svou potřebu jasně vyjádřil."
        },
        {
          "text": "Pošli mi prosím těch 1 500 korun zpátky. Domluvili jsme se na jiné částce a chci, aby ta dohoda platila.",
          "isCorrect": false,
          "message": "Pan Josef jasně vyjadřuje svou hranici a odkazuje na původní dohodu, ale požaduje řešení dříve, než zjistí důvod změny. Tím uzavírá prostor pro vysvětlení a společnou domluvu."
        }
      ],
      "dc": "2.1",
      "ur": "2",
      "explanation": "Funkční řešení konfliktu se drží konkrétní situace, nikoli nálepek a zobecnění. Pomáhá jasně říct, co nám vadí, dát druhému prostor vysvětlit jeho pohled a hledat společnou dohodu pro příště. 3. Napětí a stres v komunikaci"
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-07",
      "name": "Rozrušení před důležitým hovorem",
      "text": "Paní Marie (73 let) má zavolat na úřad kvůli nejasnosti v dopise. Před hovorem cítí bušení srdce, sevřené ruce a má obavu, že svůj dotaz nedokáže dobře vysvětlit. Na stole má dopis, telefon a papír na poznámky.",
      "question": "Co je v této chvíli nejvhodnější udělat?",
      "answers": [
        {
          "text": "Zavolat hned bez další přípravy, aby měla hovor co nejdříve za sebou a neměla čas se předem ještě více znervóznit.",
          "isCorrect": false,
          "message": "Okamžité zahájení hovoru bez krátké přípravy může při napětí ztížit formulaci dotazu a vést k vynechání důležitých informací."
        },
        {
          "text": "Hovor odložit na jiný den a dnes se k dopisu už nevracet, protože při silné nervozitě by pravděpodobně nedokázala nic vyřešit.",
          "isCorrect": false,
          "message": "Krátký odklad může být někdy vhodný, pokud je člověk silně rozrušený, ale běžná nervozita sama o sobě není důvodem důležitý rozhovor přesouvat na jiný den. V této situaci může pomoci krátké zklidnění a příprava."
        },
        {
          "text": "Požádat příbuzného, aby na úřad zavolal místo ní a problém vyřídil, protože člověk, který není ve stresu, se snáze domluví.",
          "isCorrect": false,
          "message": "Podpora blízkého může být užitečná, ale úplné převzetí úkolu není nutné, pokud paní Marie zvládne hovor s jednoduchou oporou."
        },
        {
          "text": "Na chvíli se zastavit, několikrát pomalu nadechnout a vydechnout, napsat si hlavní otázku a důležité údaje z dopisu a potom zavolat s poznámkami před sebou.",
          "isCorrect": true,
          "message": ""
        }
      ],
      "dc": "4.3",
      "ur": "2",
      "explanation": "Napětí se může projevit v těle i v myšlenkách. Krátké zklidnění, jasný cíl a jednoduché poznámky často pomohou udržet rozhovor přehledný a zvládnutelný."
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-08",
      "name": "Zpráva napsaná v afektu",
      "text": "Pan Radek (68 let) dostane od známého stručnou zprávu, která na něj působí jako nespravedlivá kritika. Je unavený, rozčilený a hned napíše dlouhou odpověď s několika ostrými větami. Než ji odešle, na chvíli zaváhá.",
      "question": "Jaký postup je nejvhodnější?",
      "answers": [
        {
          "text": "Zprávu odeslat hned, dokud přesně ví, co chce říct. Později by mohl svou reakci zbytečně změkčit a nevysvětlit, jak moc se ho kritika dotkla.",
          "isCorrect": false,
          "message": "První reakce v silné emoci může být upřímná, ale často obsahuje ostré formulace nebo domněnky, které konflikt zbytečně prohloubí."
        },
        {
          "text": "Zprávu zatím neodesílat, dát si krátkou pauzu a později ji znovu přečíst. Zachovat věcnou podstatu, ale upravit ostré formulace a domněnky o druhém.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Rozepsanou zprávu smazat a rozhodnout se, že na kritiku raději nebude reagovat, aby se konflikt dále nezhoršoval.",
          "isCorrect": false,
          "message": "Neodpovědět může být někdy legitimní, ale automatické ukončení komunikace nemusí situaci vyřešit, pokud je potřeba něco vysvětlit nebo vyjasnit."
        },
        {
          "text": "Zprávu zatím neodeslat a zavolat jinému známému, aby se poradil, zda má na kritiku reagovat stejně důrazně, jak původně napsal.",
          "isCorrect": false,
          "message": "Krátká konzultace s blízkým člověkem může někdy pomoci, ale hledání potvrzení vlastní rozčilené reakce nenahrazuje potřebný odstup. Vhodnější je nejprve zklidnit vlastní emoci a zprávu znovu promyslet."
        }
      ],
      "dc": "4.3, 2.5",
      "ur": "2",
      "explanation": "Při silné emoci je užitečné oddělit napsání zprávy od jejího odeslání. Digitální komunikace umožňuje udělat před odesláním pauzu, zkontrolovat tón a ponechat jen to, co pomáhá situaci vyjasnit nebo řešit. 4. Chyby v komunikaci"
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-09",
      "name": "Co znamená „přijdu hned“",
      "text": "Paní Zora (75 let) čeká doma na kamarádku. Ta jí v 15:10 napíše „Přijdu hned.“ Zora neví, zda má ještě odejít se psem, nebo zůstat doma. Cesta od kamarádky k Zoře obvykle trvá asi dvacet minut.",
      "question": "Která další zpráva by situaci vyjasnila nejlépe?",
      "answers": [
        {
          "text": "Tak přijď, až budeš moct. Já se podle toho nějak zařídím, jen mi pak napiš, až budeš blízko.",
          "isCorrect": false,
          "message": "Zpráva je vstřícná, ale neřeší současnou nejistotu, zda paní Zora může odejít z domu, nebo má na kamarádku čekat."
        },
        {
          "text": "Myslíš tím přibližně do dvaceti minut? Potřebuji vědět, jestli ještě můžu krátce vyvenčit psa, nebo mám zůstat doma.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Píšeš, že přijdeš hned, takže počítám, že jsi už skoro u domu. Kdyby ses zdržela, měla jsi napsat přesnější čas rovnou.",
          "isCorrect": false,
          "message": "Paní Zora vychází z neověřeného předpokladu a přidává výčitku. Nedorozumění se tím může spíše prohloubit."
        },
        {
          "text": "Nechám to být. Až zazvoníš, uvidím, jestli budu doma; příště si snad obě vzpomeneme domluvit přesnější čas.",
          "isCorrect": false,
          "message": "Rezignace na vyjasnění neřeší aktuální praktickou potřebu a ponechává nejednoznačné sdělení bez upřesnění."
        }
      ],
      "dc": "2.1",
      "ur": "2",
      "explanation": "Výrazy jako „hned“, „později“ nebo „někdy“ mohou mít pro různé lidi jiný význam. Když na čase záleží, je vhodné význam ověřit a domluvit konkrétnější údaj."
    },
    {
      "type": "sim",
      "id": "SG-L3-SIM-10",
      "name": "Lékařský výraz bez porozumění",
      "text": "Pan Antonín (79 let) při kontrole u lékaře slyší odborné vysvětlení navrhovaného výkonu, kterému nerozumí. Lékař se ho následně ptá, zda s navrženým výkonem souhlasí. Antonín nechce předstírat, že je mu vše jasné, a potřebuje vědět, co výkon znamená, jaké jsou možnosti dalšího postupu a co pro něj jednotlivé možnosti znamenají.",
      "question": "Jak by měl pan Antonín nejlépe pokračovat?",
      "answers": [
        {
          "text": "Dobře, děkuji, asi tomu rozumím. Jestli je to podle vás nejlepší řešení, budu s tím tedy souhlasit a doma si to ještě promyslím.",
          "isCorrect": false,
          "message": "Antonín souhlasí, přestože sdělení nerozumí. Před rozhodnutím má právo požádat o srozumitelné vysvětlení."
        },
        {
          "text": "Nerozumím tomu, ale takhle odborně mi to vysvětlovat nemusíte. Řekněte mi prostě, co mám udělat, a já se podle toho zařídím.",
          "isCorrect": false,
          "message": "Antonín sice žádá jednodušší sdělení, ale přenechává rozhodnutí lékaři místo toho, aby získal informace potřebné pro vlastní souhlas."
        },
        {
          "text": "Můžete mi ten výraz zopakovat pomaleji? Když ho uslyším ještě jednou nebo dvakrát, možná si význam dokážu odvodit sám.",
          "isCorrect": false,
          "message": "Pomalejší zopakování stejného odborného výrazu nemusí objasnit jeho praktický význam."
        },
        {
          "text": "Prosím, můžete mi jednoduše vysvětlit, co navrhovaný výkon znamená, jaké jsou další možnosti a co pro mě bude následovat? Chci tomu správně porozumět, než se rozhodnu.",
          "isCorrect": true,
          "message": ""
        }
      ],
      "dc": "2.3",
      "ur": "3",
      "explanation": "Pacient má právo rozumět informacím, podle kterých se rozhoduje o své péči. Pokud odbornému vysvětlení nerozumí, je vhodné požádat o jednodušší objasnění a rozhodnout se až poté, co má potřebné informace. 5. Komunikace v různých sociálních situacích"
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-11",
      "name": "Hledání pečovatelské služby",
      "text": "Paní Anežka (79 let) se po zlomenině nohy po bytě pohybuje obtížněji a některé běžné činnosti už dočasně nezvládá sama. Dcera bydlí daleko a nemůže dojíždět denně. Sousedka jí poradila, že existuje pečovatelská služba, která by mohla občas pomoci s nákupem a úklidem, ale paní Anežka neví, kam se má obrátit.",
      "question": "Co by měla paní Anežka udělat?",
      "answers": [
        {
          "text": "Počká, zda se její stav sám zlepší, protože vyřizování služby by mohlo být složitější než dočasná pomoc rodiny.",
          "isCorrect": false,
          "message": "Je možné, že se zdravotní stav zlepší, ale samotné čekání neřeší současnou potřebu pomoci. Vhodnější je zjistit, zda je v místě dostupná služba, která by jí mohla pomoci."
        },
        {
          "text": "Požádá sousedku o pravidelné nákupy a úklid, protože osobní výpomoc je podle ní jednodušší než kontaktování služby.",
          "isCorrect": false,
          "message": "Sousedská pomoc může být užitečná, ale nemusí být dlouhodobě dostupná ani nahrazovat službu určenou k pravidelné pomoci. Pokud Anežka ví, že pečovatelská služba existuje, vhodnější je zjistit, zda odpovídá jejím potřebám."
        },
        {
          "text": "Kontaktuje sociální odbor nebo pečovatelskou službu, popíše svou situaci a zjistí, jaká konkrétní pomoc je dostupná.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Požádá dceru, aby službu vybrala a všechno vyřídila podle svého uvážení; sama jí jen řekne, že nějakou pomoc potřebuje.",
          "isCorrect": false,
          "message": "Pomoc dcery může být užitečná, ale výběr služby by měl vycházet z potřeb paní Anežky. Vhodnější je, aby sama nebo s podporou dcery popsala, s čím konkrétně potřebuje pomoci."
        }
      ],
      "dc": "2.3",
      "ur": "2",
      "explanation": "Pečovatelská služba může pomoci například s nákupem, běžnými činnostmi v domácnosti nebo dalšími úkony, které člověk dočasně či dlouhodobě nezvládá. Prvním krokem může být kontaktovat sociální odbor obce nebo přímo pečovatelskou službu, popsat situaci a zjistit možnosti pomoci."
    },
    {
      "type": "sim",
      "id": "SG-L4-SIM-12",
      "name": "Nová členka klubu",
      "text": "Na setkání seniorského klubu přišla poprvé paní Lenka (66 let). Během setkání spíše poslouchá a do hovoru se zapojuje jen málo. Po skončení se členové domlouvají na další akci a uvažují, zda ji přidat do skupinového chatu.",
      "question": "Který postup nejlépe podporuje přirozené začlenění paní Lenky?",
      "answers": [
        {
          "text": "Pozvat ji na další akci, zeptat se, zda chce být ve skupinovém chatu, a nabídnout jí kontakt na jednu členku pro případné dotazy.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Nechat ji nejprve několik setkání jen pozorovat a počkat, až sama řekne, jestli se chce zapojit do dalších aktivit nebo do skupinového chatu.",
          "isCorrect": false,
          "message": "Respekt k tempu nové členky je důležitý, ale úplná pasivita jí nemusí dát jasnou příležitost zjistit, jak se může do skupiny zapojit."
        },
        {
          "text": "Přidat ji do skupinového chatu bez ptaní, aby hned dostávala všechny informace a cítila, že ji ostatní považují za součást skupiny.",
          "isCorrect": false,
          "message": "Přidání do skupinového chatu bez předchozího souhlasu může být myšleno jako vstřícné gesto, ale nerespektuje možnost paní Lenky rozhodnout, zda chce tuto formu kontaktu využívat."
        },
        {
          "text": "Představit ji ostatním jako novou členku a požádat skupinu, aby ji při dalších setkáních více zapojovala do rozhovoru, i když sama zůstane spíše stranou.",
          "isCorrect": false,
          "message": "Snaha skupiny paní Lenku aktivně zapojovat bez předchozí domluvy může vytvářet tlak a nechtěnou pozornost. Vhodnější je nejprve zjistit, jaký způsob zapojení jí vyhovuje."
        }
      ],
      "dc": "2.5",
      "ur": "4",
      "explanation": "Začlenění je účinnější, když vytváří příležitosti místo tlaku. Pomáhá nabídnout informace, kontakt a možnost zapojit se způsobem, který novému členovi vyhovuje. 6. Manipulativní komunikace"
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-13",
      "name": "Naléhavá nabídka po telefonu",
      "text": "Panu Bedřichovi (76 let) zavolá člověk, který se představí jako „partner jeho banky“. Tvrdí, že jen dnes může získat výhodnější ochranu účtu, a žádá datum narození a kód z SMS, aby nabídku aktivoval. Hovor působí profesionálně a volající na rychlé rozhodnutí naléhá.",
      "question": "Jak by měl pan Bedřich reagovat?",
      "answers": [
        {
          "text": "Sdělí datum narození, ale kód z SMS si zatím nechá pro sebe. Pokud bude nabídka po dalším vysvětlení působit důvěryhodně, může se potom rozhodnout.",
          "isCorrect": false,
          "message": "Pan Bedřich stále poskytuje osobní údaj člověku, jehož totožnost si neověřil. Nesdělení SMS kódu sice snižuje bezprostřední riziko, ale neřeší základní problém, a to neověřenou identitu volajícího."
        },
        {
          "text": "Požádá volajícího, aby mu nabídku vysvětlil podrobněji, a zůstane s ním na lince, zatímco si zkontroluje informace o svém účtu.",
          "isCorrect": false,
          "message": "Podrobnější vysvětlení od stejného volajícího nepotvrzuje jeho totožnost. Dokud pan Bedřich zůstává na lince, může být dál vystaven tlaku a pokynům člověka, jehož důvěryhodnost nebyla ověřena."
        },
        {
          "text": "Hovor ukončí bez sdělení údajů a sám kontaktuje banku prostřednictvím ověřeného kontaktu, například čísla uvedeného na jejím oficiálním webu nebo v bankovní aplikaci.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Řekne, že si nabídku rozmyslí do večera, a požádá volajícího, aby mu zatím poslal odkaz do SMS, přes který si může nabídku zkontrolovat.",
          "isCorrect": false,
          "message": "Odkaz zaslaný neověřeným volajícím může být součástí podvodu. Odklad sice snižuje tlak, ale ověření stále vychází ze stejného neověřeného zdroje."
        }
      ],
      "dc": "4.2, 1.2",
      "ur": "2",
      "explanation": "Manipulace často využívá časový tlak, odvolávání na autoritu a zdání naléhavosti. Pokud někdo požaduje osobní nebo bezpečnostní údaje, je vhodné kontakt přerušit a tvrzení ověřit nezávislou cestou."
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-14",
      "name": "Výčitka kvůli hlídání",
      "text": "Paní Olga (69 let) často hlídá vnoučata. Dcera ji požádá o hlídání i tuto sobotu, ale Olga už má domluvené setkání s přáteli. Dcera odpoví: „Kdybys nás měla opravdu ráda, tak bys ten svůj program zrušila.“ Olga cítí vinu.",
      "question": "Která odpověď paní Olgy je nejvhodnější?",
      "answers": [
        {
          "text": "Mám vás ráda a ráda vám pomáhám, ale tuto sobotu už mám svůj program. Tentokrát hlídat nemohu; můžeme se domluvit na jiném termínu.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Dobře, setkání zruším. Nechci, abys měla pocit, že mi na rodině nezáleží, a příště si raději nebudu nic plánovat dopředu.",
          "isCorrect": false,
          "message": "Olga ustupuje proto, aby nemusela čelit pocitu viny. Tím přijímá manipulativní spojení mezi láskou k rodině a povinností vždy vyhovět."
        },
        {
          "text": "Když takhle podmiňuješ moji pomoc tím, jestli vás mám ráda, příště už raději žádné hlídání neslibuji.",
          "isCorrect": false,
          "message": "Olga reaguje absolutním odmítnutím budoucí pomoci místo toho, aby stanovila hranici pouze pro tuto konkrétní situaci. Tím konflikt zbytečně rozšiřuje."
        },
        {
          "text": "Ještě si to rozmyslím. Když říkáš, že by to jinak znamenalo, že mi na vás nezáleží, možná bude lepší setkání zrušit.",
          "isCorrect": false,
          "message": "Olga sice rozhodnutí neudělá okamžitě, ale stále přijímá představu, že odmítnutí hlídání znamená nedostatek lásky nebo zájmu o rodinu. Manipulační rámec tak nezpochybňuje."
        }
      ],
      "dc": "4.3",
      "ur": "2",
      "explanation": "Emoční nátlak může spojovat lásku, loajalitu nebo hodnotu člověka s povinností vyhovět. Zdravá reakce odděluje vztah od konkrétního rozhodnutí a jasně vymezuje vlastní hranici."
    },
    {
      "type": "sim",
      "id": "SG-L3-SIM-15",
      "name": "„Všichni už to podepsali“",
      "text": "Paní Růženě (70 let) přijde od známého odkaz na online petici s textem: „Podepiš to hned, všichni z našeho klubu už jsou tam a kdo nepodepíše, tomu je asi jedno, co se děje.“ Růžena téma příliš nezná a vidí jen stručný emotivní popis.",
      "question": "Co by měla paní Růžena udělat před případným podpisem?",
      "answers": [
        {
          "text": "Petici podepsat, protože názor lidí z jejího klubu je pro ni dobrým vodítkem a společný postup skupiny má větší váhu než individuální pochybnosti.",
          "isCorrect": false,
          "message": "Souhlas skupiny může působit přesvědčivě, ale nenahrazuje vlastní porozumění obsahu a informované rozhodnutí."
        },
        {
          "text": "Známému odpovědět, že zpráva na ni působí nátlakově, a petici raději nepodepisovat, protože podobně emotivní výzvy bývají často nedůvěryhodné.",
          "isCorrect": false,
          "message": "Nátlaková nebo emotivní formulace je varovným signálem, ale sama o sobě nedokazuje, že obsah petice je nepravdivý nebo nedůvěryhodný. Je vhodné oddělit způsob výzvy od ověření samotného obsahu."
        },
        {
          "text": "Zjistit pouze počet podpisů a seznam známých jmen. Pokud je podepsaných dost lidí, lze předpokládat, že obsah petice už někdo dostatečně prověřil.",
          "isCorrect": false,
          "message": "Počet podpisů ani známá jména neověřují pravdivost argumentů. Mohou naopak posilovat stejný tlak většiny, který ovlivňuje rozhodování."
        },
        {
          "text": "Přečíst celé znění petice, zjistit jejího pořadatele a ověřit základní tvrzení z důvěryhodných zdrojů. Teprve potom se rozhodnout podle vlastního názoru.",
          "isCorrect": true,
          "message": ""
        }
      ],
      "dc": "1.2, 2.3",
      "ur": "3",
      "explanation": "„Všichni to dělají“ není samo o sobě důvodem k rozhodnutí. Když na nás zpráva tlačí rychlostí nebo názorem většiny, je vhodné nejprve ověřit obsah, zdroj a základní tvrzení a teprve potom se rozhodnout. 7. Komunikace při řešení stížností a námitek"
    },
    {
      "type": "sim",
      "id": "SG-L3-SIM-16",
      "name": "Odmítnutí kvůli věku",
      "text": "Pan Josef (67 let) se hlásí do rekvalifikačního kurzu, který nabízí úřad práce. Na místě mu řeknou: „Kurz je spíš pro mladší, ve vašem věku už to nemá smysl.“ Pan Josef ví, že podmínky kurzu žádný věkový limit neuvádějí, není si jistý, zda je takové odmítnutí oprávněné, a chce vědět, jak může postupovat.",
      "question": "Jaký postup je v této situaci nejvhodnější?",
      "answers": [
        {
          "text": "Přihlášku stáhne, protože pracovník úřadu pravděpodobně zná zkušenosti s úspěšností starších účastníků podobných kurzů.",
          "isCorrect": false,
          "message": "Pokud podmínky kurzu věk neomezují, není vhodné automaticky předpokládat, že odmítnutí pouze kvůli věku je oprávněné. Josef si může nejprve vyžádat vysvětlení a využít dostupný postup pro podání stížnosti."
        },
        {
          "text": "Požádá o písemné odůvodnění. Pokud z něj vyplyne, že důvodem odmítnutí byl pouze jeho věk, podá stížnost vedoucímu pracoviště a případně se obrátí na veřejného ochránce práv.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Ohradí se hlasitě před ostatními klienty a upozorní úřednici, že si na její jednání bude osobně stěžovat vedení.",
          "isCorrect": false,
          "message": "Ohradit se proti možnému nespravedlivému jednání je oprávněné, ale hlasitá konfrontace před ostatními klienty není nejvhodnějším postupem. Věcnější je vyžádat si odůvodnění a využít formální možnost stížnosti."
        },
        {
          "text": "Zkusí se přihlásit na jiném pracovišti, aby kurz získal bez dalšího sporu, a původní odmítnutí už nebude řešit.",
          "isCorrect": false,
          "message": "Přihlášení jinde může být praktickým řešením pro samotný kurz, ale neřeší možné neoprávněné odmítnutí na původním pracovišti. Vhodnější je nejprve zjistit důvod rozhodnutí a případně využít možnost stížnosti."
        }
      ],
      "dc": "2.3",
      "ur": "3",
      "explanation": "Odmítnutí pouze kvůli věku může být diskriminací, pokud pro věkové omezení není oprávněný důvod. V takové situaci je vhodné požádat o písemné vysvětlení, případně podat stížnost a obrátit se na veřejného ochránce práv."
    },
    {
      "type": "sim",
      "id": "SG-L4-SIM-17",
      "name": "Námitka proti změně programu",
      "text": "Pan Václav (72 let) navrhl, aby klub přesunul pravidelné setkání z úterý na čtvrtek. V online skupině paní Irena napíše: „Tohle mi vůbec nevyhovuje, vždycky se všechno mění bez ohledu na nás.“ Václav ví, že změna byla zatím jen návrh.",
      "question": "Jak by měl pan Václav reagovat?",
      "answers": [
        {
          "text": "To není fér, ještě jsme nic nezměnili. Kdybyste si zprávu přečetla pozorně, věděla byste, že jde jen o návrh, takže není důvod se rozčilovat.",
          "isCorrect": false,
          "message": "Václav sice správně připomíná, že jde zatím jen o návrh, ale reaguje obranně a zpochybňuje Irenin způsob čtení místo toho, aby zjistil důvod její námitky."
        },
        {
          "text": "Rozumím, že vám čtvrtek nevyhovuje. Můžete napsat, co je pro vás překážkou? Zjistíme možnosti ostatních a pak se rozhodneme společně.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Dobře, změnu tedy stáhnu. Když už se objevil tak silný nesouhlas, bude jednodušší nechat termín tak, jak je, i když ostatním nevyhovuje.",
          "isCorrect": false,
          "message": "Jedna námitka je relevantní, ale automatické stažení návrhu nebere v úvahu potřeby celé skupiny."
        },
        {
          "text": "Uděláme anketu a rozhodne většina. Důvody jednotlivých lidí už řešit nemusíme, protože hlasování je nejobjektivnější způsob, jak podobné spory uzavřít.",
          "isCorrect": false,
          "message": "Anketa může být užitečná, ale bez znalosti důvodů může přehlédnout zásadní překážky jednotlivých členů a redukuje společnou domluvu pouze na hlasování."
        }
      ],
      "dc": "2.4",
      "ur": "4",
      "explanation": "Námitka je informace, se kterou lze pracovat. Nejprve je užitečné zjistit její důvod, potom porovnat potřeby a teprve následně hledat nebo vybírat řešení. 8. Asertivita"
    },
    {
      "type": "sim",
      "id": "SG-L3-SIM-18",
      "name": "Nechtěná rada od známého",
      "text": "Paní Jitka (74 let) se známé zmíní, že vybírá nový telefon. Známá jí opakovaně posílá odkazy a tvrdí, že přesně ví, co by si Jitka měla koupit. Jitka už má své požadavky a chce si výběr dokončit sama, ale nechce vztah poškodit.",
      "question": "Která odpověď paní Jitky nejlépe hájí její vlastní rozhodnutí a zároveň zachovává respektující komunikaci?",
      "answers": [
        {
          "text": "Děkuji, asi máš pravdu. Vyber mi tedy nějaký telefon ty, protože se v tom orientuješ lépe a nechci udělat chybu jen kvůli vlastní tvrdohlavosti.",
          "isCorrect": false,
          "message": "Jitka předává vlastní rozhodnutí druhé osobě, přestože sama ví, co od telefonu potřebuje. Tím svou hranici nevyjadřuje."
        },
        {
          "text": "Už jsem ti několikrát naznačila, že o další rady nestojím. Prosím, neposílej mi další odkazy. Mám pocit, že se pořád snažíš rozhodovat za mě.",
          "isCorrect": false,
          "message": "Jitka sice jasně vymezuje hranici, ale zároveň druhé osobě přisuzuje, že se snaží rozhodovat za ni. Vhodnější je říct přímo, co Jitka potřebuje a jak chce o telefonu rozhodnout sama."
        },
        {
          "text": "Díky za odkazy. Podívám se na ně, až budu mít čas, a pak se uvidí. Zatím ti raději neřeknu, že už jsem si skoro vybrala sama.",
          "isCorrect": false,
          "message": "Jitka svou skutečnou potřebu neřekne otevřeně a pouze oddaluje řešení. Tím může nevědomky podporovat pokračování dalších nevyžádaných rad."
        },
        {
          "text": "Děkuji, že na mě myslíš. Další odkazy už ale nepotřebuji, protože si chci telefon vybrat podle svých požadavků. Když budu chtít radu, ozvu se.",
          "isCorrect": true,
          "message": ""
        }
      ],
      "dc": "2.1",
      "ur": "3",
      "explanation": "Sebevědomí a autonomie znamenají také právo rozhodovat o vlastních záležitostech. Lze ocenit zájem nebo nabídku pomoci a současně jasně říct, že konečné rozhodnutí chceme udělat sami."
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-19",
      "name": "Odmítnutí dalšího úkolu",
      "text": "Pan Roman (67 let) pomáhá v místním spolku. Vedoucí mu večer napíše, zda by kromě přípravy sálu mohl ještě do rána vytvořit seznam účastníků. Roman už má večer rodinný program a ráno musí být brzy na místě.",
      "question": "Jak by měl pan Roman odpovědět?",
      "answers": [
        {
          "text": "Seznam do rána připravit nezvládnu, protože už mám domluvený program a ráno chystám sál. Mohu ho udělat zítra odpoledne, případně vám mohu předat podklady, aby ho mohl dokončit někdo jiný.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Dobře, nějak to stihnu. Rodinný program asi zkrátím a půjdu spát později, protože když jsem slíbil pomoc spolku, měl bych být k dispozici, když je potřeba.",
          "isCorrect": false,
          "message": "Roman přijímá další úkol navzdory své současné kapacitě a ustupuje z vlastních plánů i odpočinku. Tím svou hranici nevyjadřuje a může podporovat další přetěžování."
        },
        {
          "text": "Ne, tentokrát už nic dalšího dělat nebudu. Poslední dobou se na mě všechno nakládá a ostatní by se také měli naučit převzít svůj díl práce.",
          "isCorrect": false,
          "message": "Odmítnutí je legitimní, ale obecná výčitka vůči ostatním zbytečně mění konkrétní hranici v širší konflikt."
        },
        {
          "text": "Zkusím to, ale nemohu nic slíbit. Když se k tomu večer dostanu, pošlu vám to, a pokud ne, budete si muset ráno poradit bez seznamu.",
          "isCorrect": false,
          "message": "Neurčitý slib nechává vedoucího bez jistoty a může vytvořit větší organizační problém než včasné jasné odmítnutí."
        }
      ],
      "dc": "4.3",
      "ur": "2",
      "explanation": "Asertivní „ne“ může být věcné a spolupracující. Důležité je neslibovat nereálné, pojmenovat vlastní možnosti a nabídnout alternativu jen tehdy, když je skutečně proveditelná."
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-20",
      "name": "Když někdo sahá do osobních věcí",
      "text": "Paní Květa (78 let) má návštěvu neteře. Neteř bez zeptání vezme ze stolu její mobil a řekne, že jí „rovnou pročistí kontakty a nastaví věci správně“. Květa o pomoc s telefonem nežádala a vadí jí, když někdo bez dovolení prochází její telefon.",
      "question": "Co by měla paní Květa říct?",
      "answers": [
        {
          "text": "Když už ho držíš, tak se na to podívej, ale prosím nic důležitého nemaž. Asi tomu rozumíš lépe než já a nechci vypadat, že si pomoci nevážím.",
          "isCorrect": false,
          "message": "Květa potlačuje vlastní nepohodu a souhlasí hlavně ze strachu, aby nevypadala nevděčně. Svou hranici tak jasně nevyjadřuje."
        },
        {
          "text": "Okamžitě mi ten telefon vrať. Jak si vůbec můžeš dovolit brát cizí věci? Jestli to uděláš ještě jednou, už k sobě domů tě nezvu.",
          "isCorrect": false,
          "message": "Požadavek na vrácení telefonu je oprávněný, ale osobní výčitka a hrozba ukončením návštěv jsou pro tuto situaci zbytečně vyhrocující."
        },
        {
          "text": "Prosím, vrať mi telefon. Nechci, aby někdo měnil nastavení nebo procházel moje kontakty bez mého souhlasu. Když budu chtít pomoc, řeknu si.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Telefon teď raději vypnu a schovám. Nechci z toho dělat nepříjemnost; příště si dám pozor, abych ho nenechávala na stole.",
          "isCorrect": false,
          "message": "Schování telefonu může zabránit opakování v danou chvíli, ale přesouvá odpovědnost na Květu a její hranice vůči chování neteře zůstává nevyslovená."
        }
      ],
      "dc": "4.2",
      "ur": "2",
      "explanation": "Asertivní hranice pojmenovává konkrétní chování, které nechci, a jasně říká, co potřebuji. Soukromí a souhlas jsou důležité i mezi blízkými lidmi a platí také při používání digitálních zařízení. 9. Sociální a emoční inteligence"
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-21",
      "name": "Zamlklý vnuk při návštěvě",
      "text": "Paní Milada (73 let) si všimne, že její sedmnáctiletý vnuk je během návštěvy nezvykle zamlklý a často se dívá do telefonu. Miladu napadne, že ho její společnost nudí, a cítí se odstrčená. Neví ale, zda se nudí, něco ho trápí, nebo jen potřebuje chvíli pro sebe.",
      "question": "Jak by měla paní Milada reagovat?",
      "answers": [
        {
          "text": "Mrzí mě, že se během návštěvy pořád díváš do telefonu. Odlož ho prosím na chvíli, ať si spolu můžeme popovídat.",
          "isCorrect": false,
          "message": "Milada automaticky spojuje používání telefonu s nezájmem o společný čas. Její přání si popovídat je legitimní, ale vhodnější je nejprve zjistit, co vnukovo nezvyklé chování znamená."
        },
        {
          "text": "Nebude na něj během návštěvy naléhat, ale později se zeptá jeho rodičů, zda se s ním něco neděje, protože nechce otevírat citlivé téma přímo.",
          "isCorrect": false,
          "message": "Zájem o vnuka je pochopitelný, ale pokud je možné citlivě oslovit přímo jeho, není vhodné nejprve zjišťovat informace prostřednictvím rodičů. Přímý kontakt více respektuje jeho soukromí a samostatnost."
        },
        {
          "text": "Připadáš mi dnes zamyšlený. Je všechno v pořádku? Jestli teď nechceš mluvit, respektuji to; můžeme si chvíli jen posedět.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Začne mu vyprávět veselou historku a snaží se ho rozptýlit, protože když člověk působí ustaraně, je lepší mu jeho starosti nepřipomínat.",
          "isCorrect": false,
          "message": "Snaha vnuka rozptýlit může být dobře míněná, ale přehlíží změnu v jeho chování a předem rozhoduje, jakou podporu potřebuje. Vhodnější je nejprve dát mu možnost vyjádřit vlastní potřebu."
        }
      ],
      "dc": "2.5",
      "ur": "2",
      "explanation": "Sociální a emoční inteligence pomáhá odlišit to, co skutečně pozorujeme, od toho, co si o chování druhého domýšlíme. Místo rychlého závěru je vhodné citlivě se zeptat a respektovat, zda druhý chce o své situaci mluvit."
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-22",
      "name": "Kritika, která zabolela",
      "text": "Pan Ladislav (71 let) pošle známé návrh plakátu pro klub. Známá odpoví: „Tohle je dost nepřehledné, asi bych to celé udělala jinak.“ Ladislava zpráva zraní a první myšlenka je, že si jeho práce neváží. Zároveň ví, že známá bývá ve zprávách stručná.",
      "question": "Jaký další krok nejlépe využívá emoční inteligenci?",
      "answers": [
        {
          "text": "Uvědomit si, že ho zpráva zranila, ale nebrat první výklad jako jistotu. Zeptat se, které části jsou nepřehledné a jakou konkrétní změnu známá navrhuje.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Odpovědět, že kritika je zbytečně tvrdá, a vysvětlit, kolik času plakátu věnoval, aby známá pochopila, proč by měla svou formulaci vzít zpět.",
          "isCorrect": false,
          "message": "O tónu zprávy může být vhodné později mluvit, ale obranná reakce před vyjasněním obsahu může zablokovat užitečnou zpětnou vazbu."
        },
        {
          "text": "Plakát bez dalšího celý přepracovat podle vlastního odhadu, protože negativní zpětná vazba znamená, že současná verze zřejmě není dost dobrá pro použití.",
          "isCorrect": false,
          "message": "Obecná kritika neposkytuje dost informací pro úplné přepracování a nemusí znamenat odmítnutí celé práce."
        },
        {
          "text": "Zprávu zatím ignorovat a počkat, zda se známá sama ozve s omluvou nebo vysvětlením, protože její další chování ukáže, jak kritiku skutečně myslela.",
          "isCorrect": false,
          "message": "Čekání na omluvu předpokládá, že známá ví, že její zpráva Ladislava zranila, což nemusí být pravda. Vhodnější je význam sdělení přímo ověřit."
        }
      ],
      "dc": "2.1",
      "ur": "2",
      "explanation": "Emoce jsou důležitou informací, ale nejsou automaticky důkazem o úmyslu druhého. Pomáhá pojmenovat vlastní reakci, ověřit význam sdělení a hledat konkrétní informace. 10. Well-being – jak si udržet klid a pohodu"
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-23",
      "name": "Příliš mnoho zpráv",
      "text": "Paní Sylva (69 let) je v několika rodinných a komunitních skupinách. Telefon jí během dne často zvoní a večer má navíc pocit, že musí zkontrolovat každou novou zprávu. Kvůli tomu se hůře soustředí na čtení a chodí později spát, přestože většina zpráv není naléhavá.",
      "question": "Která změna nejlépe podporuje dlouhodobý well-being?",
      "answers": [
        {
          "text": "Vystoupit ze všech skupin a večer telefon úplně vypínat, aby ji žádné zprávy nerušily a nemusela řešit, které jsou důležité.",
          "isCorrect": false,
          "message": "Úplné odpojení by sice snížilo množství podnětů, ale může zbytečně omezit užitečný sociální kontakt a důležité informace. Cílem je najít vyváženější způsob používání telefonu."
        },
        {
          "text": "Nechat všechna upozornění zapnutá, ale rozhodnout se, že se na telefon podívá jen tehdy, když bude mít čas a chuť.",
          "isCorrect": false,
          "message": "Samotné rozhodnutí zprávy nekontrolovat může být při stále přicházejících upozorněních obtížné dodržet. Pomáhá upravit i samotné nastavení telefonu."
        },
        {
          "text": "Kontrolovat zprávy častěji v krátkých intervalech, aby se jí nehromadily a neměla večer pocit, že musí všechno dohánět.",
          "isCorrect": false,
          "message": "Častější kontrola může posílit návyk neustále sledovat telefon a dále rozdělovat pozornost během dne."
        },
        {
          "text": "Vypnout upozornění u méně důležitých skupin, zprávy kontrolovat v určených časech a večer telefon na určitou dobu odložit. Důležité kontakty může nechat dostupné.",
          "isCorrect": true,
          "message": ""
        }
      ],
      "dc": "4.3",
      "ur": "2",
      "explanation": "Digitální well-being neznamená technologie odmítnout, ale používat je tak, aby podporovaly vztahy a praktické potřeby bez zbytečného přetížení. Pomáhá upravit notifikace (upozornění), čas i hranice dostupnosti."
    },
    {
      "type": "sim",
      "id": "SG-L2-SIM-24",
      "name": "Týden bez energie",
      "text": "Pan Jaroslav (77 let) se poslední týden cítí bez energie. Přestal chodit na své obvyklé procházky a odmítl dvě setkání s přáteli. Rád by se postupně vrátil k běžnému rytmu, ale nechce si na sebe naložit příliš mnoho.",
      "question": "Který plán je pro začátek nejpřiměřenější?",
      "answers": [
        {
          "text": "Naplánovat si na každý den několik běžných aktivit a snažit se je postupně všechny splnit, aby se co nejdříve vrátil k pravidelnému režimu.",
          "isCorrect": false,
          "message": "Návrat k běžnému režimu může být užitečný, ale několik závazků najednou může při nízké energii představovat příliš velkou zátěž. Vhodnější je začít menším, zvládnutelným krokem."
        },
        {
          "text": "Vybrat si jednu nenáročnou aktivitu, například krátkou procházku, a domluvit se s jedním přítelem na kontaktu během týdne; další plán přizpůsobit tomu, jak se bude cítit.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Dopřát si několik dní bez plánovaných aktivit a teprve podle toho, zda se energie začne vracet, postupně rozhodnout, kdy obnoví procházky a setkávání.",
          "isCorrect": false,
          "message": "Krátký odpočinek může být potřebný, úplné odložení všech běžných aktivit však nemusí být jediným ani nejvhodnějším postupem. Přiměřená aktivita může pomoci zachovat denní rytmus i kontakt s okolím."
        },
        {
          "text": "Zapojit se do online skupiny s pravidelným programem aktivit, která mu nabídne konkrétní plán a motivaci k tomu, aby se postupně vrátil k aktivnějšímu režimu.",
          "isCorrect": false,
          "message": "Online skupina může být pro některé lidi užitečná, ale zároveň představuje nový program a další závazek. Jako první krok je vhodnější vycházet z Jaroslavových současných potřeb a z činností, které již zná a jejichž rozsah si může sám přizpůsobit."
        }
      ],
      "dc": "4.3",
      "ur": "2",
      "explanation": "Well-being mohou podporovat malé a zvládnutelné kroky – přiměřený pohyb, sociální kontakt, dostatek odpočinku a činnosti, které člověku dávají smysl. Důležité je přizpůsobit jejich rozsah aktuální energii a nepřetěžovat se snahou rychle zvládnout vše najednou. Pokud výrazný úbytek energie přetrvává, zhoršuje se nebo se objeví další obtíže, je vhodné poradit se s lékařem. Kontrolní přehled (rozložení správných odpovědí: A = 6, B = 6, C = 6, D = 6) přímé digitální vazby: SIM-02, 03, 06, 08, 09, 13, 15, 17, 18, 20, 22, 23; nepřímé/sekundární vazby tam, kde digitální technologie nejsou tím, co se přímo testuje: SIM-04, 05, 10, 11, 16, 24 apod."
    },
    {
      "type": "sr",
      "id": "SG-SR-01",
      "name": "Sebevědomí a autonomie",
      "question": "Když někdo — člen rodiny nebo instituce — naléhá, abych se rozhodl/a jinak, než chci, dokáži klidně a jasně bránit své rozhodnutí.",
      "answers": [
        {
          "text": "Těžko se bráním tlaku — často ustoupím, abych se vyhnul/a konfliktu.",
          "level": 1
        },
        {
          "text": "Vím, že mám právo na svůj názor, ale pod tlakem ho obtížně prosazuji.",
          "level": 2
        },
        {
          "text": "Většinou dokáži klidně a jasně říci svůj názor, i když je to nepříjemné.",
          "level": 3
        },
        {
          "text": "Asertivně a klidně bráním své rozhodnutí a pomáhám ostatním totéž udělat.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "SG-SR-02",
      "name": "Odolnost a zvládání stresu",
      "question": "Když zažiji náročnou situaci (nemoc, ztráta, konflikt), vím, kde hledat pomoc, a nebojím se ji vyhledat.",
      "answers": [
        {
          "text": "Náročné situace překonávám sám/sama — obtěžovat okolí se nesluší.",
          "level": 1
        },
        {
          "text": "Vím, že pomoc existuje, ale obtížně se odhodlám ji vyhledat.",
          "level": 2
        },
        {
          "text": "Většinou vím, na koho se obrátit, a aktivně pomoc vyhledám.",
          "level": 3
        },
        {
          "text": "Aktivně vyhledám pomoc a pomáhám ostatním ze svého okolí najít podporu.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "SG-SR-03",
      "name": "Wellbeing a rovnováha",
      "question": "Jak často aktivně pečujete o svůj wellbeing — navštěvujete přátele, účastníte se aktivit, hledáte smysluplné činnosti?",
      "answers": [
        {
          "text": "Téměř nikdy — zůstávám doma a sociální kontakt moc nevyhledávám.",
          "level": 1
        },
        {
          "text": "Občas — když mě někdo pozve nebo když je něco blízko.",
          "level": 2
        },
        {
          "text": "Pravidelně — mám rutinu sociálního kontaktu, která mi prospívá.",
          "level": 3
        },
        {
          "text": "Aktivně pečuji o svůj wellbeing a povzbuzuji ostatní ve svém okolí.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "SG-SR-04",
      "name": "Asertivní komunikace",
      "question": "Když někdo dělá něco, co mě obtěžuje (např. hluk, narušení hranic), dokáži mu to klidně a jasně říci.",
      "answers": [
        {
          "text": "Raději nic neříkám — nechci způsobit konflikt ani nikoho urazit.",
          "level": 1
        },
        {
          "text": "Občas řeknu svůj názor, ale s pocitem viny nebo nejistoty.",
          "level": 2
        },
        {
          "text": "Většinou dokáži klidně a jasně říci, co mi nevyhovuje.",
          "level": 3
        },
        {
          "text": "Asertivně komunikuji bez výčitek a pomáhám ostatním formulovat své potřeby.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "SG-SR-05",
      "name": "Rozpoznání manipulace",
      "question": "Když někdo naléhá, abych rychle rozhodl/a o penězích nebo abych něco podepsal/a, dokáži situaci zastavit a promyslet.",
      "answers": [
        {
          "text": "Pod tlakem často podlehnu — je těžké odolat, když někdo naléhá.",
          "level": 1
        },
        {
          "text": "Tuším, že něco není v pořádku, ale obtížně reaguji rozhodně.",
          "level": 2
        },
        {
          "text": "Většinou dokážu říci „potřebuji čas“ a situaci zastavit.",
          "level": 3
        },
        {
          "text": "Rozpoznám manipulaci, pojmenuji ji a zvolím vhodnou obrannou reakci; sdílím zkušenost s ostatními.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "SG-SR-06",
      "name": "Empatie a mezigenerační komunikace",
      "question": "Jak často aktivně komunikujete s mladšími členy rodiny nebo s mladšími lidmi ve svém okolí?",
      "answers": [
        {
          "text": "Téměř nikdy — mladší mají svůj život a já nechci být přítěží.",
          "level": 1
        },
        {
          "text": "Občas — když mladší iniciují kontakt.",
          "level": 2
        },
        {
          "text": "Pravidelně — nabízím zkušenosti nebo společné činnosti.",
          "level": 3
        },
        {
          "text": "Aktivně propojuji generace — sdílím zkušenosti a zajímám se o pohled mladších.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "SG-SR-07",
      "name": "Orientace v sociálních službách",
      "question": "Vím, jaké sociální služby jsou k dispozici pro seniory v mém městě a jak o ně požádat.",
      "answers": [
        {
          "text": "Nevím — myslím, že sociální služby jsou jen pro ty, kdo leží.",
          "level": 1
        },
        {
          "text": "Slyším, že služby existují, ale nevím, jaký mají obsah ani jak je získat.",
          "level": 2
        },
        {
          "text": "Vím o pečovatelské službě, dovozu jídla a sociálním pracovníkovi — vím, jak se informovat.",
          "level": 3
        },
        {
          "text": "Znám dostupné služby v mém městě a pomáhám ostatním je získat.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "SG-SR-08",
      "name": "Práva pacienta a ochrana před diskriminací",
      "question": "Vím, že mám právo požádat lékaře o druhý názor a že věková diskriminace ve službách je zakázána zákonem.",
      "answers": [
        {
          "text": "Nevím — lékař ví nejlépe a diskriminaci považuji za normální jev.",
          "level": 1
        },
        {
          "text": "Tuším, že nějaká práva mám, ale nevím, jak je uplatnit v praxi.",
          "level": 2
        },
        {
          "text": "Vím o právu na druhý názor a o antidiskriminačním zákoně; vím, na koho se obrátit.",
          "level": 3
        },
        {
          "text": "Aktivně uplatňuji svá práva a informuji ostatní, jak to udělat.",
          "level": 4
        }
      ]
    }
  ],
  zdravotni: [
    {
      "type": "sim",
      "id": "ZG-SIM-01",
      "name": "Rozvržení užívání antibiotik",
      "text": "Pan Novák (74 let) dostal od lékaře antibiotika na bakteriální anginu — užívat každé 4 hodiny, 10 dní. Lékárník mu v lékárně vysvětlil, že pravidelné intervaly jsou důležité. Doma si pan Novák spočítal, že když začne v 10 hodin dopoledne, další tabletu by musel vzít ve 2 hodiny v noci. Přemýšlí, jak si užívání správně rozvrhnout.",
      "question": "Co by měl pan Novák udělat?",
      "answers": [
        {
          "text": "Užívat léky jen přes den, aby se v noci mohl prospat. Noční dávku vynechá.",
          "isCorrect": false,
          "message": "pohodlnost — vynechání noční dávky je lákavé, ale snižuje hladinu antibiotik v krvi a ohrožuje léčbu"
        },
        {
          "text": "Nastavit si užívání tak, aby intervaly vycházely správně — např. 6, 14 a 22 hodin. Na 22:00 si nastaví alarm v telefonu.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Antibiotika nebude užívat vůbec, protože po přečtení příbalového letáku má obavy z nežádoucích účinků.",
          "isCorrect": false,
          "message": "strach z nežádoucích účinků — běžná zábrana, ale neužívání antibiotik může vést ke zhoršení stavu nebo neúspěšné léčbě"
        },
        {
          "text": "Počká, až půjde za týden na kontrolu k lékaři, a teprve potom se zeptá, jak má antibiotika užívat.",
          "isCorrect": false,
          "message": "odložení — léčbu je potřeba zahájit správně hned od první dávky, nikoli čekat na kontrolu"
        }
      ],
      "dc": "5.1",
      "ur": "2",
      "explanation": "Antibiotika je důležité užívat v pravidelných časových rozestupech — tím se udržuje správná hladina léku v organismu a léčba má největší šanci na úspěch. Praktická pomůcka: nastavení alarmu v telefonu nebo lékový organizér pomáhají dodržet správný interval. Pokud si nejste jisti způsobem užívání, zavolejte lékárníkovi — konzultace je zdarma."
    },
    {
      "type": "sim",
      "id": "ZG-SIM-02",
      "name": "Lékové interakce (železo × štítná žláza)",
      "text": "Paní Alena (72 let) se dlouhodobě léčí s vysokým krevním tlakem, cukrovkou a sníženou funkcí štítné žlázy. Léky jí předepisují praktický lékař a endokrinolog. Při preventivní prohlídce jí lékař zjistil nedostatek železa a předepsal nový přípravek. Zároveň ji upozornil, že železo nemá užívat ve stejnou dobu jako léky na štítnou žlázu. Paní Alena si doma není jistá, jak si užívání správně rozvrhnout.",
      "question": "Co by měla paní Alena udělat?",
      "answers": [
        {
          "text": "Přidá železo k dosavadním ranním lékům — všechny vezme najednou, aby na nic nezapomněla.",
          "isCorrect": false,
          "message": "jednoduchost — užívání všech léků najednou je pohodlné, ale železo snižuje vstřebávání léků na štítnou žlázu"
        },
        {
          "text": "Začne užívat železo a přeruší užívání léků na štítnou žlázu. Za čtvrt roku je kontrola u endokrinologa, tak se s ním poradí.",
          "isCorrect": false,
          "message": "nebezpečné odložení — léky na štítnou žlázu nelze bez doporučení lékaře vysazovat; mohlo by dojít ke zhoršení zdravotního stavu"
        },
        {
          "text": "Železo nebude užívat vůbec — železo si doplní stravou, lékař to asi zmínil zbytečně.",
          "isCorrect": false,
          "message": "podceňování doporučení — při klinicky potvrzeném nedostatku železa samotná úprava jídelníčku obvykle nestačí"
        },
        {
          "text": "Zavolá svému lékaři nebo lékárníkovi a zeptá se, v jakém časovém rozestupu má železo užívat, aby se léky vzájemně neovlivňovaly.",
          "isCorrect": true,
          "message": ""
        }
      ],
      "dc": "",
      "ur": "2",
      "explanation": "Při užívání více léků nebo doplňků stravy může docházet k jejich vzájemnému ovlivnění — lékárník je odborník na lékové interakce a poradí zdarma. Důležité: nikdy nevysazujte předepsané léky bez doporučení lékaře. Stejné pravidlo platí pro bylinné přípravky, vitaminy a volně prodejné léky — vždy o nich informujte svého lékaře nebo lékárníka."
    },
    {
      "type": "sim",
      "id": "ZG-SIM-03",
      "name": "Předání zpráv praktickému lékaři",
      "text": "Paní Hanka (70 let) žije na vsi v jižních Čechách. Zdárně překonala nádorové onemocnění a nyní dochází pravidelně ke čtyřem specialistům — gastroenterologovi, endokrinologovi, diabetologovi a kardiologovi. Každý lékař jí po kontrole dá tištěnou zprávu s doporučením a vždy připomene: „Předejte to praktickému lékaři.“ Dnes se vrátila od kardiologa. Položila zprávu na stůl, kde už leží další odložené zprávy z minulých kontrol. Přemýšlí, co s nimi udělat.",
      "question": "Co by měla paní Hanka udělat?",
      "answers": [
        {
          "text": "Zprávu založí k ostatním. Za rok a půl jde na prevenci k praktickému lékaři, tak mu zprávy předá tehdy.",
          "isCorrect": false,
          "message": "odložení — praktický lékař by měl mít co nejaktuálnější přehled; čekání rok a půl znamená, že nemá informace o aktuální léčbě a předepsaných lécích"
        },
        {
          "text": "Zavolá do ordinace svého praktického lékaře a domluví se, kdy může zprávy přinést nebo jak je předat jinak.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Zprávy si ponechá — o její léčbě rozhodují odborní lékaři, praktický lékař do toho nemusí zasahovat.",
          "isCorrect": false,
          "message": "chybné pochopení role PL — praktický lékař koordinuje celkovou péči a je důležité, že má přehled o všech předepsaných lécích a doporučeních"
        },
        {
          "text": "Zprávy si ponechá doma — lékaři si přece potřebné informace předají mezi sebou elektronicky automaticky.",
          "isCorrect": false,
          "message": "spolehnutí na systém — přestože existuje elektronické sdílení, není vždy úplné; předání zpráv je spolehlivější a je to povinnost pacienta"
        }
      ],
      "dc": "",
      "ur": "2",
      "explanation": "Praktický lékař koordinuje celkovou zdravotní péči — potřebuje mít aktuální přehled o všech specialistech, předepsaných lécích a doporučeních. Zprávy předávejte co nejdříve po návštěvě specialisty — osobně, telefonicky domluvenou formou nebo elektronicky dle zvyklostí ordinace. Může tak předcházet duplicitám v předpisu léků a možným lékovým interakcím."
    },
    {
      "type": "sim",
      "id": "ZG-SIM-04",
      "name": "Ověření zdrojů o cholesterolu",
      "text": "Pan Zdeněk (75 let) žije v Prachaticích. Rád pracuje na zahrádce. Léčí se s vysokým krevním tlakem a cholesterolem. Při preventivní prohlídce ho lékařka upozornila, že by bylo vhodné upravit stravování, a nabídla konzultaci s nutriční terapeutkou. Pan Zdeněk se rozhodl informace najít sám na internetu. Zadal dotaz „co jíst při vysokém cholesterolu“ — zobrazila se mu řada různých rad. Přemýšlí, kterým může důvěřovat.",
      "question": "Jak by měl pan Zdeněk postupovat?",
      "answers": [
        {
          "text": "Projde různé internetové stránky a vybere radu, která pro něj bude nejsnadnější — například doplňky stravy slibující snížení cholesterolu.",
          "isCorrect": false,
          "message": "jednoduchost a lákavost — snadná řešení a slibované rychlé účinky jsou nejčastější lákadlo neověřeného obsahu"
        },
        {
          "text": "Internet zavře a nic nemění — změna životního stylu už v jeho věku nemá význam.",
          "isCorrect": false,
          "message": "rezignace — změna stravování je přínosná v každém věku; nikdy není pozdě začít pečovat o své zdraví"
        },
        {
          "text": "Vyhledá informace na stránkách důvěryhodných institucí (např. mzcr.cz, szu.cz, zdravotní pojišťovna). Ověří autora a datum informací a před změnou stravování se poradí s lékařem nebo nutriční terapeutkou.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Najde facebookové skupiny lidí s podobným problémem a inspiruje se jejich zkušenostmi — co pomohlo jiným, bude vhodné i v jeho případě.",
          "isCorrect": false,
          "message": "sociální validace — zkušenosti druhých jsou inspirující, ale každý má jiný zdravotní stav a jinou léčbu"
        }
      ],
      "dc": "1.2",
      "ur": "2",
      "explanation": "Zdravotní informace hledejte na ověřených zdrojích: mzcr.cz (Ministerstvo zdravotnictví), szu.cz (Státní zdravotní ústav), sukl.cz (léky), stránky zdravotních pojišťoven a odborných lékařských společností. Vždy zkontrolujte, kdo je autorem a kdy byly informace naposledy aktualizovány. Před každou změnou stravování nebo užívání doplňků stravy se poraďte se svým lékařem."
    },
    {
      "type": "sim",
      "id": "ZG-SIM-05",
      "name": "Rozpoznání CMP (FAST)",
      "text": "Pan Karel (70 let) sedí s manželkou Eliškou (68 let) v neděli ráno u snídaně. Rozhodne se vyluštit křížovku. Po chvíli Eliška slyší, že manželovi vypadla tužka z ruky. Podívá se na něj a všimne si, že mu klesá koutek u rtu a má povislé oční víko. Když na něj promluví, zvláštně odpovídá — spíše drmolí. Eliška přemýšlí, co má udělat.",
      "question": "Co by měla paní Eliška udělat?",
      "answers": [
        {
          "text": "Pomůže manželovi do auta a odveze ho na pohotovost — co nejrychleji chce, aby byl vyšetřen.",
          "isCorrect": false,
          "message": "snaha pomoci rychle — auto se zdá rychlejší, ale ZZS zahájí léčbu během převozu a doveze pacienta do specializovaného centra (iktové centrum)"
        },
        {
          "text": "Pomůže manželovi do postele a chvíli vyčká, zda obtíže samy odezní. Pokud se stav nezlepší, zavolá záchrannou službu.",
          "isCorrect": false,
          "message": "čekání na zlepšení — při CMP je rozhodující čas; každá minuta znamená další odumřelé neurony"
        },
        {
          "text": "Domnívá se, že je manžel jen unavený nebo se mu udělalo nevolno — dá mu napít a sleduje, co se děje.",
          "isCorrect": false,
          "message": "bagatelizace — intuitivní snaha najít nevinné vysvětlení je přirozená, ale nebezpečná; náhlý pokles koutku + porucha řeči = přímo zavolat 155"
        },
        {
          "text": "Zachová klid a okamžitě zavolá zdravotnickou záchrannou službu na číslo 155. Dále se bude řídit pokyny dispečera.",
          "isCorrect": true,
          "message": ""
        }
      ],
      "dc": "",
      "ur": "2",
      "explanation": "Pamatujte na FAST: F — Face (pokles koutku), A — Arm (slabost ruky), S — Speech (porucha řeči), T — Time (čas). Při jakémkoli z těchto příznaků okamžitě volejte 155 — nečekejte, jestli to přejde, a nevozte nemocného vlastním autem. Zapamatujte si nebo zapište čas prvních příznaků — tato informace je pro zdravotníky klíčová při rozhodování o léčbě."
    },
    {
      "type": "sim",
      "id": "ZG-SIM-06",
      "name": "Bylinný čaj vs. léky na tlak",
      "text": "Paní Jitka (69 let) žije v Kaplici. Ráda hlídá vnoučata a pracuje v malé prodejně na částečný úvazek. Před dvěma lety jí lékař diagnostikoval vysoký krevní tlak a předepsal léky. Minulý týden dostala od kamarádky vzorek bylinného čaje „na krevní tlak“. Kamarádka říká, že jí čaj velmi pomohl a že je to zcela přírodní řešení. Paní Jitka přemýšlí, zda by mohla bylinný čaj přidat ke svým lékům nebo zda by léky mohla nahradit čajem.",
      "question": "Co by měla paní Jitka udělat?",
      "answers": [
        {
          "text": "Na své léčbě nic nemění. O čaji se před lékařem raději nezmíní — obává se, že by s tím nesouhlasil.",
          "isCorrect": false,
          "message": "strach z nesouhlasu lékaře — zatajování bylinných přípravků je rizikové; lékař nemůže posoudit interakce, když o nich neví"
        },
        {
          "text": "Pečlivě si přečte složení čaje, vyhledá si informace o bylinách na internetu a sama se rozhodne, jestli čaj začne pít.",
          "isCorrect": false,
          "message": "sebediagnóza — informace na internetu mohou být užitečné, ale samotné nestačí; některé byliny mohou ovlivňovat účinnost léků na krevní tlak"
        },
        {
          "text": "Přestane užívat předepsané léky a po dobu 14 dnů pije pouze bylinný čaj. Podle toho, jak se bude cítit, se pak rozhodne.",
          "isCorrect": false,
          "message": "samovolné vysazení léků — předepsané léky nelze bez konzultace s lékařem nahrazovat bylinnými přípravky; může dojít ke zhoršení krevního tlaku"
        },
        {
          "text": "Pokud chce bylinný čaj vyzkoušet, nejdřív se poradí se svým lékařem nebo lékárníkem. Ten posoudí, zda je pro ni vhodný a zda nemůže ovlivnit předepsanou léčbu.",
          "isCorrect": true,
          "message": ""
        }
      ],
      "dc": "1.2",
      "ur": "2",
      "explanation": "Bylinné přípravky, doplňky stravy a volně prodejné léky mohou ovlivňovat účinnost předepsané léčby — např. třezalka, kozlík, ginkgo nebo česnek mohou ovlivnit léky na krevní tlak nebo ředění krve. Vždy o všech přípravcích informujte svého lékaře nebo lékárníka. Předepsané léky nikdy nevysazujte bez konzultace s lékařem."
    },
    {
      "type": "sim",
      "id": "ZG-SIM-07",
      "name": "Nález nereagující osoby",
      "text": "Paní Eva (71 let) žije s manželem v bytě v Českých Budějovicích. Ráno vychází z bytu na nákup. Před výtahem vidí ležet na zemi svou sousedku Anežku (79 let). Anežka leží na boku a nehýbe se. Paní Eva na ni zavolá a jemně se dotkne jejího ramene — sousedka nereaguje. Má u sebe mobilní telefon. Přemýšlí, co udělá.",
      "question": "Co by měla paní Eva udělat?",
      "answers": [
        {
          "text": "Zavolá na manžela a zazvoní na sousedy, aby jí pomohli Anežku zvednout a odvést ji domů do postele. Pak zavolá jejího lékaře.",
          "isCorrect": false,
          "message": "snaha pomoci pohybem — člověk, který nereaguje, se nesmí bez vyšetření zvedat ani přesouvat; mohlo by dojít ke zhoršení zdravotního stavu"
        },
        {
          "text": "Zachová klid. Ověří, jestli Anežka normálně dýchá, a okamžitě zavolá záchrannou službu na číslo 155. Bude se řídit pokyny dispečera.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Pokusí se Anežku posadit nebo postavit a odvést ji do bytu. Pokud se to nepodaří, zavolá hasiče na číslo 150.",
          "isCorrect": false,
          "message": "přesouvání a špatné číslo — pohybování s nereagující osobou je nebezpečné; hasiči se nevolají na zdravotní stav, správně je 155"
        },
        {
          "text": "Je to ráno, kdy lidé chodí do práce — někdo už záchrannou službu určitě zavolal. Proto pokračuje na nákup.",
          "isCorrect": false,
          "message": "rozptýlení zodpovědnosti — nikdy nepředpokládejte, že pomoc už zajistil někdo jiný; vždy ověřte situaci a v případě potřeby přivolejte pomoc"
        }
      ],
      "dc": "2.1",
      "ur": "2",
      "explanation": "Pokud najdete člověka, který nereaguje na oslovení ani jemný dotek: (1) zachovejte klid, (2) ověříte, jestli normálně dýchá, (3) okamžitě zavolejte 155. Nepokoušejte se člověka bez vyšetření zvedat ani přesouvat. Dispečer ZZS vás provede dalšími kroky až do příjezdu záchranářů. Pokud jste na místě sami — zavolejte 155 jako první, pak ověřte dýchání."
    },
    {
      "type": "sim",
      "id": "ZG-SIM-08",
      "name": "Těžká alergická reakce",
      "text": "Paní Zuzana (66 let) hlídá vnučku Aničku (8 let), která má silnou alergii na včelí bodnutí. Rodiče jí dali instrukce, kde jsou léky a jak je použít. Odpoledne sedí paní Zuzana na zahradě. Anička najednou křičí — štípla ji včela. Paní Zuzana Aničce opatrně odstraní žihadlo z ruky. Přemýšlí, co udělá dál.",
      "question": "Co by měla paní Zuzana udělat?",
      "answers": [
        {
          "text": "Podat Aničce léky, které připravili rodiče. Na místo bodnutí přiloží studený obklad a vyčká, jak bude reakce probíhat. Pokud se bude Aničce špatně dýchat, zavolá její rodiče, aby si pro ni přijeli.",
          "isCorrect": false,
          "message": "nedostatečná eskalace — u známé těžké alergie není vhodné čekat, až se obtíže zhorší; léky je třeba podat BEZ zbytečného odkladu a okamžitě volat 155"
        },
        {
          "text": "Podat Aničce léky připravené rodiči pro případ těžké alergické reakce a okamžitě zavolat záchrannou službu na číslo 155. Dále se řídit pokyny dispečera.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Přiloží octový obklad nebo cibuli a místo bodnutí ováže. Aničku posadí, nechá v klidu a čeká, jak to bude probíhat.",
          "isCorrect": false,
          "message": "domácí prostředky — octový obklad ani domácí prostředky nemohou zabránit rozvoji závažné alergické reakce; při známé těžké alergii je nutné jednat okamžitě"
        },
        {
          "text": "Přiloží studený obklad a odveze vlastním autem Aničku na nejbližší pohotovost.",
          "isCorrect": false,
          "message": "převoz autem — při těžké alergické reakci není vhodné převážet nemocného autem; ZZS zahájí léčbu během převozu"
        }
      ],
      "dc": "",
      "ur": "2",
      "explanation": "Pokud pečujete o člověka se známou závažnou alergií: (1) podejte léky připravené pro tuto situaci (například adrenalinové pero) bez zbytečného odkladu, (2) okamžitě zavolejte 155, (3) řiďte se pokyny dispečera. Nečekejte, až se obtíže rozvinou. Bližší informace k aplikaci adrenalinového pera naleznete na sukl.cz nebo u alergologa."
    },
    {
      "type": "sim",
      "id": "ZG-SIM-09",
      "name": "Pohyb po onkologické léčbě",
      "text": "Pan Josef (68 let) úspěšně dokončil léčbu nádorového onemocnění prostaty a absolvoval lázeňskou léčbu, kde začal lehce cvičit. Po návratu domů by v cvičení rád pokračoval — chce udržet fyzickou kondici. Manželka Růženka (65 let) se obává, že by mu cvičení mohlo ublížit. Pan Josef přemýšlí, jak postupovat.",
      "question": "Co by měl pan Josef udělat?",
      "answers": [
        {
          "text": "Popovídá si se svým lékařem o zdravotním stavu a vhodných pohybových aktivitách. Společně zvolí vhodné aktivity, případně se domluví na spolupráci s fyzioterapeutem.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "V souladu s manželčinou radou se rozhodne žádné pravidelné cvičení nezačínat. Bude pohybové aktivity omezovat jen na běžné domácí práce.",
          "isCorrect": false,
          "message": "přehnaná opatrnost — úplné vyhýbání se pohybu po léčbě není vhodné; přiměřená pohybová aktivita je důležitou součástí návratu ke zdraví"
        },
        {
          "text": "Začne cvičit podle vlastního uvážení — své tělo zná nejlépe a pozná, která cvičení mu svědčí.",
          "isCorrect": false,
          "message": "sebejistota — i když se člověk dobře zná, po závažném onemocnění nemusí být všechny aktivity vhodné; lékař nebo fyzioterapeut posoudí bezpečnou zátěž"
        },
        {
          "text": "Vyhledá na internetu „cvičení po léčbě rakoviny prostaty“ a podle videí začne cvičit sám.",
          "isCorrect": false,
          "message": "informace bez kontextu — internet může být užitečný, ale doporučení vhodná pro jednoho nemusí být bezpečná pro jiného; vždy konzultujte se svým lékařem"
        }
      ],
      "dc": "",
      "ur": "2",
      "explanation": "Po léčbě závažného onemocnění je přiměřený pohyb důležitou součástí návratu ke zdraví — ale jeho druh a intenzitu je vždy vhodné konzultovat s lékařem. Fyzioterapeut vám může navrhnout bezpečný pohybový plán — tuto službu částečně hradí zdravotní pojišťovna. Pravidelný pohyb neznamená namáhavé cvičení; i pravidelná procházka 30 minut denně má prokazatelný přínos."
    },
    {
      "type": "sim",
      "id": "ZG-SIM-10",
      "name": "Prevence pádů v bytě",
      "text": "Paní Vladislava (76 let) žije sama v bytě v Trhových Svinech — bydlí tam přes 40 let. V posledních měsících si všímá, že se jí hůře vstává, občas zakopne o práh a v noci musí být opatrnější. Již dvakrát upadla — zůstaly jen modřiny. Syn Tomáš (41 let) jí nabídl, že by společně mohli upravit některé věci v bytě pro větší bezpečnost. Paní Vladislava přemýšlí, zda jeho nabídku přijme.",
      "question": "Co by měla paní Vladislava udělat?",
      "answers": [
        {
          "text": "Pořídí si hůlku — tím sníží riziko pádu v domácím prostředí a další změny nebudou potřeba.",
          "isCorrect": false,
          "message": "jednoduché řešení — hůl může pomoci při chůzi, ale neodstraní rizika, která jsou v bytě (koberečky, prahy, osvětlení)"
        },
        {
          "text": "Synovi poděkuje za starost, ale v bytě nic měnit nechce. Omezí pohyb jen na nejnutnější činnosti.",
          "isCorrect": false,
          "message": "pasivní bezpečnost — omezení pohybu není vhodné řešení; svalová slabost z inaktivity paradoxně pády zvyšuje"
        },
        {
          "text": "Společně se synem projde celý byt, identifikuje možná rizika a provede konkrétní úpravy — odstraní koberečky, zajistí osvětlení, upraví prahy, pořídí protiskluzové podložky do koupelny a pevnou domácí obuv.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Synovi poděkuje, ale nic měnit nechce — v bytě žije 40 let a ví, kde co je. Úpravy by pro ni byly stresující.",
          "isCorrect": false,
          "message": "zvyk jako bezpečnost — to, že žijete v bytě dlouho, neznamená, že se nemění vaše potřeby; rovnováha, svalová síla a zrak se s věkem mění"
        }
      ],
      "dc": "",
      "ur": "2",
      "explanation": "Úprava domácího prostředí je jednou z nejúčinnějších prevencí pádů: odstranění koberečků a překážek, dostatečné osvětlení (včetně nočního světla na toaletu), protiskluzové podložky v koupelně, pevná domácí obuv (nikoli ponožky), snadná dostupnost často používaných předmětů. Poradenství k úpravám domácnosti pro seniory nabízí zdarma sociální pracovník obecního úřadu nebo Centrum pro zdravotně postižené JčK."
    },
    {
      "type": "sim",
      "id": "ZG-SIM-11",
      "name": "Prohlídka a způsobilost k řízení",
      "text": "Pan Bohuslav (65 let) žije se svou manželkou v malé vsi nedaleko Kaplice. Oba jsou vlastníky řidičského oprávnění — na venkově je auto nezbytná nutnost. Letos Bohuslav dosahuje 65 let. Aby mohl dál řídit, potřebuje posudek o zdravotní způsobilosti od svého praktického lékaře. Na preventivní prohlídky moc nedocházel, protože se cítil zdráv. Nyní přemýšlí: objednat se, nebo přijít bez objednání.",
      "question": "Co by měl pan Bohuslav udělat?",
      "answers": [
        {
          "text": "Ještě chvíli jezdit bez potvrzení — cítí se dobře a nepozoruje na sobě žádné změny. Kontrolu vyřeší, až k lékaři půjde z jiného důvodu.",
          "isCorrect": false,
          "message": "odložení a podcenění zákona — posudek je zákonnou podmínkou řízení od 65 let; cítit se zdráv nestačí, lékař posoudí objektivně"
        },
        {
          "text": "Zavolat do ordinace svého praktického lékaře a objednat se na preventivní prohlídku spojenou s posouzením zdravotní způsobilosti k řízení.",
          "isCorrect": true,
          "message": ""
        },
        {
          "text": "Přijít ráno do ordinace bez objednání a počkat — když přijde včas, lékař ho mezi akutními pacienty vyšetří.",
          "isCorrect": false,
          "message": "neorientace v systému — ordinační hodiny pro akutní pacienty jsou pro lidi s náhlými zdravotními obtížemi; preventivní prohlídky je potřeba řešit po objednání"
        },
        {
          "text": "Počkat, až půjde k lékaři z jiného důvodu, a posudek vyřeší při té příležitosti.",
          "isCorrect": false,
          "message": "odložení — pokud plánovaná návštěva lékaře není v blízké době, mohlo by dojít k prodlení; posudek je časově podmíněn"
        }
      ],
      "dc": "5.1",
      "ur": "2",
      "explanation": "Preventivní prohlídka u praktického lékaře je hrazena pojišťovnou jednou za 2 roky — bez doplatku. Od 65 let je pravidelná zdravotní prohlídka podmínkou řízení motorového vozidla. Objednejte se předem — předejdete zbytečnému čekání a usnadníte organizaci práce ordinace. Harmonogram screeningů hrazených pojišťovnou (kolonoskopie, mamografie, PSA atd.) najdete na webu své zdravotní pojišťovny."
    },
    {
      "type": "sim",
      "id": "ZG-SIM-12",
      "name": "Zhoršení chronické bolesti zad",
      "text": "Pan Martin (68 let) z Trhových Svinů trpí dlouhodobými bolestmi zad. Sleduje ho neurolog, který mu předepsal léky pro případ zhoršení. Ve středu pomáhal synovi s rekonstrukcí bytu. Ve čtvrtek ráno se probudil s výrazně silnější bolestí. Jiné nové obtíže nepociťuje. Přemýšlí, co udělá.",
      "question": "Co by měl pan Martin udělat?",
      "answers": [
        {
          "text": "Protože je bolest silnější než obvykle, zavolá záchrannou službu na číslo 155, aby byl co nejrychleji ošetřen.",
          "isCorrect": false,
          "message": "přehnaná eskalace — ZZS je určena pro stavy bezprostředně ohrožující život; zhoršení chronických bolestí zad (bez nových příznaků) je vhodné řešit s ošetřujícím lékařem"
        },
        {
          "text": "Vezme si léky proti bolesti od neurologa a pokusí se pokračovat v běžných činnostech. Uvidí, jestli se bolest zmírní.",
          "isCorrect": false,
          "message": "pasivní samoléčba — léky jsou správný první krok, ale bez konzultace chybí informace o příčině zhoršení; bolest výrazně silnější než obvykle si zaslouží lékařské posouzení"
        },
        {
          "text": "Jede přímo na urgentní příjem do nemocnice — tam bude vyšetřen nejrychleji.",
          "isCorrect": false,
          "message": "neorientace v systému — urgentní příjem je pro náhlé závažné zdravotní obtíže; zhoršení známých chronických bolestí je vhodné řešit nejprve s ošetřujícím lékařem nebo neurologem"
        },
        {
          "text": "Vezme si léky od neurologa a kontaktuje svého neurologa. Pokud není dostupný, obrátí se na svého praktického lékaře, který mu pomůže rozhodnout o dalším postupu.",
          "isCorrect": true,
          "message": ""
        }
      ],
      "dc": "5.1",
      "ur": "2",
      "explanation": "Ne každé zhoršení zdravotního stavu vyžaduje návštěvu urgentního příjmu nebo ZZS. Při zhoršení známých chronických obtíží: (1) postupujte dle léčebného plánu doporučeného lékařem, (2) kontaktujte svého specialistu nebo praktického lékaře. ZZS a urgentní příjem jsou určeny pro náhlé závažné příznaky — porucha hybnosti, citlivosti nebo další nové obtíže. Telefonní číslo na svého neurologa a praktického lékaře mějte uložené v telefonu pro případ potřeby."
    },
    {
      "type": "sr",
      "id": "ZG-SR-01",
      "name": "Pravidelnost užívání (adherence)",
      "question": "Když mi lékař nebo lékárník vysvětlí, jak mám užívat léky, vím, jak si léky správně časově rozvrhnout.",
      "answers": [
        {
          "text": "Nevím, jak si léky rozvrhnout — užívám je, když si vzpomenu.",
          "level": 1
        },
        {
          "text": "Snažím se dodržovat čas, ale občas zapomenu nebo si nejsem jistý/á.",
          "level": 2
        },
        {
          "text": "Většinou dodržuji časový rozvrh, pomáhá mi organizér nebo alarm v telefonu.",
          "level": 3
        },
        {
          "text": "Mám spolehlivě nastavený lékový režim a radím ostatním, jak lékový harmonogram zorganizovat.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "ZG-SR-02",
      "name": "Znalost vlastních léků",
      "question": "Vím název, proč užívám a jaké jsou základní interakce svých pravidelných léků.",
      "answers": [
        {
          "text": "Nevím, proč mám některé léky — užívám je, jak mi bylo řečeno.",
          "level": 1
        },
        {
          "text": "Znám hlavní léky, ale neznám jejich interakce ani vedlejší účinky.",
          "level": 2
        },
        {
          "text": "Znám své léky, jejich účel a základní interakce; vím, že některé nelze kombinovat.",
          "level": 3
        },
        {
          "text": "Znám všechny lékové detaily a pomáhám blízkým s organizací jejich lékového režimu.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "ZG-SR-03",
      "name": "Komunikace s lékařem",
      "question": "Když mám novou obtíž nebo změnu zdravotního stavu, aktivně to sděluji svému lékaři — včetně předávání zpráv od specialistů.",
      "answers": [
        {
          "text": "Lékaři se spíše nedotazuji — čekám, že se mě sám zeptá na to, co potřebuji.",
          "level": 1
        },
        {
          "text": "Sdílím obtíže, když se mě lékař zeptá, ale sám/a od sebe zprávy nepředávám.",
          "level": 2
        },
        {
          "text": "Většinou aktivně sdělím nové obtíže a předávám zprávy od specialistů praktickému lékaři.",
          "level": 3
        },
        {
          "text": "Aktivně komunikuji s lékaři, předávám všechny zprávy a pomáhám blízkým připravit se na vyšetření.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "ZG-SR-04",
      "name": "Hodnocení zdravotních informací",
      "question": "Když hledám zdravotní informace na internetu, vím, jak rozeznat věrohodný zdroj od nevěrohodného.",
      "answers": [
        {
          "text": "Nevím, jak rozeznat věrohodné informace — čtu všechno a nevím, čemu věřit.",
          "level": 1
        },
        {
          "text": "Tuším, že některé stránky jsou lepší než jiné, ale ne vždy vím, jak ověřit, kdo za nimi stojí.",
          "level": 2
        },
        {
          "text": "Většinou hledám na ověřených zdrojích (mzcr.cz, szu.cz) a ověřuji autora a datum.",
          "level": 3
        },
        {
          "text": "Systematicky ověřuji zdroje a varuji ostatní před nevěrohodným zdravotnickým obsahem online.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "ZG-SR-05",
      "name": "Rozpoznání náhlé příhody",
      "question": "Když se u někoho v mém okolí náhle objeví pokles koutku, zhorší se jeho řečové projevy nebo se objeví slabost či porucha hybnosti v končetinách, vím, že mám okamžitě zavolat 155.",
      "answers": [
        {
          "text": "Nevím, co tyto příznaky znamenají — počkal/a bych, jestli se to zlepší.",
          "level": 1
        },
        {
          "text": "Tuším, že je to významné, ale pod stresem bych asi čekal/a nebo jel/a na pohotovost autem.",
          "level": 2
        },
        {
          "text": "Vím, že jde o možné příznaky CMP, a okamžitě bych zavolal/a 155.",
          "level": 3
        },
        {
          "text": "Znám FAST test, okamžitě volám 155 a informuji rodinu, jak tyto příznaky poznat.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "ZG-SR-06",
      "name": "Komunikace se záchrannou službou",
      "question": "Pokud bych volal/a 155, vím, jak klidně a srozumitelně popsat situaci a polohu nemocného.",
      "answers": [
        {
          "text": "Nevím, co říkat — byl/a bych pravděpodobně v panickém stavu a nevěděl/a bych, jak popsat polohu.",
          "level": 1
        },
        {
          "text": "Zavolal/a bych, ale obtížně bych popisoval/a situaci a přesnou polohu.",
          "level": 2
        },
        {
          "text": "Většinou bych klidně popsal/a situaci a polohu a řídil/a bych se pokyny.",
          "level": 3
        },
        {
          "text": "Klidně a přesně popíšu situaci, zapamatuji si čas začátku příznaků a řídím se pokyny dispečera.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "ZG-SR-07",
      "name": "Pohyb a prevence pádu",
      "question": "Jak často aktivně děláte něco pro prevenci pádů v domácím prostředí — např. jste provedl/a bezpečnostní úpravy bytu nebo pravidelně cvičíte rovnováhu?",
      "answers": [
        {
          "text": "Nic jsem neprovedl/a — pády nepovažuji za problém.",
          "level": 1
        },
        {
          "text": "Vím, že bych něco měl/a udělat, ale zatím jsem k úpravám nebo cvičení nepřistoupil/a.",
          "level": 2
        },
        {
          "text": "Mám udělané některé úpravy (např. koberečky, osvětlení) a snažím se pravidelně pohybovat.",
          "level": 3
        },
        {
          "text": "Mám systematicky upravený byt, pravidelně cvičím rovnováhu a radím ostatním o prevenci pádů.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "ZG-SR-08",
      "name": "Preventivní prohlídky",
      "question": "Jak často docházíte na preventivní prohlídky k praktickému lékaři a screeningová vyšetření hrazená pojišťovnou?",
      "answers": [
        {
          "text": "Na preventivní prohlídky nechodím — cítím se zdráv/a a nemá to smysl.",
          "level": 1
        },
        {
          "text": "Prohlídky občas absolvuji, ale ne systematicky — spíše když mám jiný důvod k návštěvě lékaře.",
          "level": 2
        },
        {
          "text": "Pravidelně docházím na preventivní prohlídky a znám harmonogram screeningů pro svůj věk.",
          "level": 3
        },
        {
          "text": "Pravidelně absolvuji všechny screeningy, znám jejich harmonogram a připomínám je rodině a přátelům.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "ZG-SR-09",
      "name": "Orientace ve zdravotnickém systému",
      "question": "Vím, kdy mám jít k praktickému lékaři, kdy na pohotovost a kdy zavolat 155.",
      "answers": [
        {
          "text": "Nevím, jaký je rozdíl — při zdravotních problémech chodím vždy přímo na pohotovost nebo volám 155.",
          "level": 1
        },
        {
          "text": "Přibližně vím, že je rozdíl, ale při rozhodování si občas nejsem jistý/á.",
          "level": 2
        },
        {
          "text": "Většinou vím, ke komu se obrátit — lékař pro chronické obtíže, pohotovost při akutu, 155 pro urgence.",
          "level": 3
        },
        {
          "text": "Jasně vím, kdy ke komu, a pomáhám ostatním se orientovat v systému.",
          "level": 4
        }
      ]
    },
    {
      "type": "sr",
      "id": "ZG-SR-10",
      "name": "Správa zdravotní dokumentace",
      "question": "Orientuji se ve své zdravotní dokumentaci — vím, kde mám propouštěcí zprávy, léky a výsledky vyšetření, a předávám je lékaři.",
      "answers": [
        {
          "text": "Dokumenty mám všude — nevím, kde co je, a nepředávám je lékaři.",
          "level": 1
        },
        {
          "text": "Dokumenty uchovávám, ale nerozumím jim ani je systematicky nepředávám.",
          "level": 2
        },
        {
          "text": "Čtu důležité dokumenty, rozumím klíčovým informacím a předávám zprávy praktickému lékaři.",
          "level": 3
        },
        {
          "text": "Mám systematicky organizovanou dokumentaci a aktivně ji předávám všem ošetřujícím lékařům.",
          "level": 4
        }
      ]
    }
  ],
  // Konec generované části
}
