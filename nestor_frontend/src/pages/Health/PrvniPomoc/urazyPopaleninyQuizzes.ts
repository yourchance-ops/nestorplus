import type { QuizQuestion, QuizResult } from '@/models/models'

function yesNo(question: string, correct: boolean, explanation: string): QuizQuestion {
  return {
    question,
    answers: [
      { text: 'ANO', isCorrect: correct },
      { text: 'NE', isCorrect: !correct },
    ],
    explanation,
  }
}

function choice(
  question: string,
  options: [string, string, string],
  correctIndex: number,
  explanation: string,
): QuizQuestion {
  return {
    question,
    answers: options.map((text, index) => ({ text, isCorrect: index === correctIndex })),
    explanation,
  }
}

export const electricYesNo = [
  yesNo(
    'Může elektrický proud poškodit lidské tělo?',
    true,
    'Elektrický proud může poškodit kůži, svaly, nervy i vnitřní orgány.',
  ),
  yesNo(
    'Je bezpečné dotknout se člověka, který je stále v kontaktu se zdrojem elektrického proudu?',
    false,
    'Zachránce by se mohl stát další obětí úrazu.',
  ),
  yesNo(
    'Může elektrický proud způsobit poruchu srdečního rytmu nebo zástavu srdce?',
    true,
    'Elektrický proud může narušit činnost srdce.',
  ),
  yesNo(
    'Je správné nejprve přerušit přívod elektrického proudu?',
    true,
    'Vypnutí proudu je nejdůležitější krok první pomoci.',
  ),
  yesNo(
    'Je vhodné odsunout postiženého kovovým předmětem?',
    false,
    'Kov vede elektrický proud a mohl by ohrozit zachránce.',
  ),
  yesNo(
    'Lze použít suchý dřevěný nebo plastový předmět k oddálení postiženého od zdroje proudu?',
    true,
    'Tyto materiály elektrický proud nevedou.',
  ),
  yesNo(
    'Může dojít k vážnému poškození těla i bez viditelných popálenin?',
    true,
    'Elektrický proud může poškodit vnitřní tkáně.',
  ),
  yesNo(
    'Je nutné po úrazu elektrickým proudem zkontrolovat dýchání a vědomí postiženého?',
    true,
    'Elektrický proud může způsobit bezvědomí nebo zástavu dechu.',
  ),
  yesNo(
    'Pokud postižený nedýchá, je nutné zahájit resuscitaci.',
    true,
    'Okamžitá resuscitace může zachránit život.',
  ),
  yesNo(
    'Je vhodné po lehkém úrazu elektrickým proudem vyhledat lékaře?',
    true,
    'Některé komplikace se mohou projevit až později.',
  ),
  yesNo(
    'Může vlhké prostředí zvýšit riziko úrazu elektrickým proudem?',
    true,
    'Voda dobře vede elektrický proud.',
  ),
  yesNo(
    'Mohou děti utrpět úraz elektrickým proudem při manipulaci se zásuvkou?',
    true,
    'Například zasunutím kovového předmětu do zásuvky.',
  ),
]

export const electricChoice = [
  choice(
    'Co je úraz elektrickým proudem?',
    [
      'A) Poranění způsobené průchodem elektrického proudu tělem',
      'B) Poranění způsobené pádem',
      'C) Poranění způsobené chladem',
    ],
    0,
    'Elektrický proud může poškodit různé tkáně v těle.',
  ),
  choice(
    'Jaký je první krok při poskytování první pomoci?',
    [
      'A) Dotknout se postiženého',
      'B) Přerušit přívod elektrického proudu',
      'C) Dát postiženému napít',
    ],
    1,
    'Nejprve je nutné zajistit bezpečnost.',
  ),
  choice(
    'Jaký předmět je možné použít k oddálení postiženého od zdroje proudu?',
    ['A) Kovová tyč', 'B) Suché dřevěné prkno', 'C) Mokrá látka'],
    1,
    'Suché dřevo elektrický proud nevede.',
  ),
  choice(
    'Co může způsobit elektrický proud v lidském těle?',
    ['A) Poruchu srdečního rytmu', 'B) Zlepšení dýchání', 'C) Zvýšení energie'],
    0,
    'Elektrický proud může narušit činnost srdce.',
  ),
  choice(
    'Co bychom měli zkontrolovat po přerušení kontaktu s proudem?',
    ['A) Barvu oblečení', 'B) Vědomí a dýchání', 'C) Typ telefonu'],
    1,
    'Je nutné zjistit, zda postižený dýchá.',
  ),
  choice(
    'Co uděláme, pokud postižený nedýchá?',
    ['A) Necháme ho ležet', 'B) Zahájíme resuscitaci', 'C) Odejdeme'],
    1,
    'Okamžitá resuscitace může zachránit život.',
  ),
  choice(
    'Jaký příznak se může objevit po úrazu elektrickým proudem?',
    ['A) Popálenina na kůži', 'B) Zlomenina nohy', 'C) Ztráta vlasů'],
    0,
    'V místě vstupu a výstupu proudu mohou vzniknout popáleniny.',
  ),
  choice(
    'Co bychom měli udělat s popáleninou po úrazu elektrickým proudem?',
    ['A) Překrýt ji sterilním krytím', 'B) Posypat solí', 'C) Propíchnout puchýř'],
    0,
    'Sterilní krytí chrání ránu před infekcí.',
  ),
  choice(
    'Které prostředí zvyšuje riziko úrazu elektrickým proudem?',
    ['A) Suché prostředí', 'B) Vlhké prostředí', 'C) Studené prostředí'],
    1,
    'Voda dobře vede elektrický proud.',
  ),
  choice(
    'Co může pomoci předcházet úrazům elektrickým proudem u dětí?',
    ['A) Ochranné krytky do zásuvek', 'B) Otevřené zásuvky', 'C) Poškozené kabely'],
    0,
    'Krytky brání dětem vložit předměty do zásuvky.',
  ),
  choice(
    'Proč je vhodné po úrazu elektrickým proudem vyhledat lékaře?',
    [
      'A) Kvůli možným pozdějším komplikacím',
      'B) Kvůli vyplnění formuláře',
      'C) Kvůli kontrole oblečení',
    ],
    0,
    'Některé zdravotní potíže se mohou projevit až později.',
  ),
  choice(
    'Co může zvýšit riziko úrazu elektrickým proudem v domácnosti?',
    ['A) Poškozené kabely', 'B) Zavřená okna', 'C) Dřevěný nábytek'],
    0,
    'Poškozené kabely mohou být velmi nebezpečné.',
  ),
]

export const burnsYesNo = [
  yesNo(
    'Patří popáleniny mezi tepelná poranění?',
    true,
    'Popáleniny vznikají působením vysoké teploty na lidské tělo.',
  ),
  yesNo(
    'Mohou tepelná poranění vzniknout také působením chladu?',
    true,
    'Působení velmi nízkých teplot může způsobit omrzliny.',
  ),
  yesNo(
    'Je správné chladit popáleninu ledovou vodou nebo ledem?',
    false,
    'Popáleninu chladíme studenou vodou, ale led by mohl poškodit tkáň.',
  ),
  yesNo(
    'Je vhodné propíchnout puchýř na popálenině, aby se rychleji zahojil?',
    false,
    'Puchýře chrání ránu před infekcí.',
  ),
  yesNo(
    'Může vzniknout úpal při dlouhém pobytu v přehřáté místnosti?',
    true,
    'Úpal vzniká při přehřátí organismu, například v nevětraném prostoru.',
  ),
  yesNo(
    'Je úžeh způsoben dlouhodobým působením slunečního záření na hlavu?',
    true,
    'Nejčastěji vzniká při pobytu na slunci bez pokrývky hlavy.',
  ),
  yesNo(
    'Je správné při popálenině co nejrychleji odstranit prsteny nebo hodinky?',
    true,
    'Mohly by při otoku ztížit prokrvení postižené části těla.',
  ),
  yesNo(
    'Patří bolest hlavy a závratě mezi možné příznaky úpalu nebo úžehu?',
    true,
    'Tyto příznaky jsou pro přehřátí organismu typické.',
  ),
  yesNo(
    'Je vhodné třít omrzlé místo sněhem, aby se zahřálo?',
    false,
    'Tření může poškodit tkáň a zhoršit stav omrzliny.',
  ),
  yesNo(
    'Mohou omrzliny vzniknout při dlouhém pobytu v mrazu bez vhodného oblečení?',
    true,
    'Nedostatečné oblečení výrazně zvyšuje riziko omrzlin.',
  ),
  yesNo(
    'Je nutné při rozsáhlých popáleninách přivolat zdravotnickou pomoc?',
    true,
    'Závažné popáleniny mohou být život ohrožující.',
  ),
  yesNo(
    'Může úžeh způsobit také nevolnost a únavu?',
    true,
    'Tyto příznaky patří mezi časté projevy úžehu.',
  ),
]

export const burnsChoice = [
  choice(
    'Co je popálenina?',
    [
      'A) Poškození tkáně způsobené vysokou teplotou',
      'B) Poranění způsobené chladem',
      'C) Poranění způsobené pádem',
    ],
    0,
    'Popálenina vzniká působením horka na tkáně.',
  ),
  choice(
    'Jak dlouho bychom měli přibližně chladit popáleninu?',
    ['A) 1–2 minuty', 'B) 10–20 minut', 'C) 1 hodinu'],
    1,
    'Chlazení pomáhá zastavit další poškození tkáně.',
  ),
  choice(
    'Co je typickým příznakem popáleniny 2. stupně?',
    ['A) Puchýře na kůži', 'B) Zlomenina', 'C) Ztráta vlasů'],
    0,
    'Puchýře jsou typickým znakem popáleniny druhého stupně.',
  ),
  choice(
    'Co bychom měli udělat jako první při úpalu?',
    [
      'A) Přemístit postiženého do chladnějšího prostředí',
      'B) Dát postiženému horký nápoj',
      'C) Nechat ho ležet na slunci',
    ],
    0,
    'Ochlazení organismu je základní první pomoc.',
  ),
  choice(
    'Co nejčastěji způsobuje úžeh?',
    [
      'A) Dlouhodobý pobyt na slunci bez pokrývky hlavy',
      'B) Pití studené vody',
      'C) Pobyt v chladu',
    ],
    0,
    'Úžeh vzniká přehřátím hlavy přímým sluncem.',
  ),
  choice(
    'Která část těla bývá omrzlinami postižena nejčastěji?',
    ['A) Prsty na rukou a nohou', 'B) Kolena', 'C) Ramena'],
    0,
    'Tyto části těla jsou nejvíce vystaveny chladu.',
  ),
  choice(
    'Jaký je správný postup při omrzlinách?',
    ['A) Zahřívat postižené místo postupně', 'B) Třít místo sněhem', 'C) Polévat horkou vodou'],
    0,
    'Postupné zahřívání je nejbezpečnější.',
  ),
  choice(
    'Který z těchto příznaků může ukazovat na úpal?',
    ['A) Vysoká tělesná teplota', 'B) Zlepšení zraku', 'C) Zvýšená chuť k jídlu'],
    0,
    'Přehřátí organismu vede ke zvýšení tělesné teploty.',
  ),
  choice(
    'Co bychom měli udělat s puchýřem na popálenině?',
    ['A) Propíchnout ho', 'B) Nechat ho neporušený', 'C) Seříznout ho'],
    1,
    'Puchýř chrání ránu před infekcí.',
  ),
  choice(
    'Co pomáhá předcházet úžehu při pobytu na slunci?',
    ['A) Pokrývka hlavy', 'B) Těžká bunda', 'C) Zavřené oči'],
    0,
    'Pokrývka hlavy chrání před přímým slunečním zářením.',
  ),
  choice(
    'Co může zvyšovat riziko omrzlin?',
    ['A) Silný vítr a vlhkost', 'B) Teplé oblečení', 'C) Pobyt v teplé místnosti'],
    0,
    'Vítr a vlhkost zvyšují pocit chladu a riziko omrzlin.',
  ),
  choice(
    'Kdy je nutné přivolat zdravotnickou pomoc při popálenině?',
    ['A) Při rozsáhlých nebo hlubokých popáleninách', 'B) Při každém zarudnutí kůže', 'C) Nikdy'],
    0,
    'Závažné popáleniny mohou být život ohrožující.',
  ),
]

export const fracturesYesNo = [
  yesNo(
    'Je zlomenina poranění, při kterém dojde ke zlomení nebo nalomení kosti?',
    true,
    'Při zlomenině dochází k porušení kosti.',
  ),
  yesNo(
    'Může být jedním z příznaků zlomeniny bolest v místě poranění?',
    true,
    'Bolest patří mezi nejčastější příznaky zlomeniny.',
  ),
  yesNo(
    'Patří otok a modřina mezi možné příznaky zlomeniny?',
    true,
    'Tyto příznaky se často objevují v místě poranění.',
  ),
  yesNo(
    'Lze bez rentgenového vyšetření vždy přesně určit, zda jde o zlomeninu?',
    false,
    'Bez rentgenu nelze vždy spolehlivě určit typ poranění.',
  ),
  yesNo(
    'Je otevřená zlomenina taková, při které je porušena kůže?',
    true,
    'U otevřené zlomeniny může být viditelná rána a krvácení.',
  ),
  yesNo(
    'Je správné u otevřené zlomeniny zatlačit kost zpět do rány?',
    false,
    'Kost nikdy nezatlačujeme zpět do rány.',
  ),
  yesNo(
    'Může být omezená hybnost příznakem zlomeniny?',
    true,
    'Pohyb postižené části těla bývá bolestivý nebo omezený.',
  ),
  yesNo(
    'Je vhodné končetinu se zlomeninou zbytečně pohybovat?',
    false,
    'Pohyb může poranění zhoršit.',
  ),
  yesNo(
    'Je možné vytvořit závěs na poraněnou ruku z trojcípého šátku?',
    true,
    'Závěs pomáhá končetinu znehybnit.',
  ),
  yesNo(
    'Je nutné u otevřené zlomeniny zastavit krvácení?',
    true,
    'Krvácení je nutné ošetřit co nejdříve.',
  ),
  yesNo(
    'Je vhodné pokoušet se srovnat vykloubenou končetinu?',
    false,
    'Srovnání by měl provádět pouze zdravotník.',
  ),
  yesNo(
    'Je při otevřené zlomenině vhodné přivolat zdravotnickou záchrannou službu?',
    true,
    'Otevřená zlomenina je závažné poranění.',
  ),
]

export const fracturesChoice = [
  choice(
    'Co je zlomenina?',
    ['A) Poškození svalů', 'B) Zlomení nebo nalomení kosti', 'C) Poranění kůže'],
    1,
    'Zlomenina znamená porušení kosti.',
  ),
  choice(
    'Jaký je častý příznak zlomeniny?',
    ['A) Bolest a otok', 'B) Zlepšení pohybu', 'C) Zvýšená chuť k jídlu'],
    0,
    'Bolest a otok patří mezi typické příznaky.',
  ),
  choice(
    'Jaký typ zlomeniny je spojen s porušením kůže?',
    ['A) Uzavřená zlomenina', 'B) Otevřená zlomenina', 'C) Skrytá zlomenina'],
    1,
    'U otevřené zlomeniny je kůže porušena.',
  ),
  choice(
    'Co je důležité udělat při podezření na zlomeninu?',
    [
      'A) Znehybnit poraněnou část těla',
      'B) Masírovat místo poranění',
      'C) Zahřívat místo poranění',
    ],
    0,
    'Znehybnění zabrání dalšímu poškození.',
  ),
  choice(
    'Co můžeme použít pro zavěšení poraněné ruky?',
    ['A) Třícípý šátek', 'B) Ručník', 'C) Papír'],
    0,
    'Třícípý šátek se běžně používá k vytvoření závěsu.',
  ),
  choice(
    'Co bychom měli udělat při otevřené zlomenině jako první?',
    ['A) Zastavit krvácení', 'B) Zatlačit kost zpět', 'C) Masírovat ránu'],
    0,
    'Krvácení je nutné zastavit.',
  ),
  choice(
    'Co bychom nikdy neměli dělat při otevřené zlomenině?',
    ['A) Překrýt ránu', 'B) Zatlačit kost zpět do těla', 'C) Zavolat pomoc'],
    1,
    'Zatlačení kosti by mohlo způsobit další poškození.',
  ),
  choice(
    'Jaké vyšetření nejčastěji potvrdí zlomeninu?',
    ['A) Rentgen', 'B) Teploměr', 'C) Krevní test'],
    0,
    'Rentgen zobrazí stav kostí.',
  ),
  choice(
    'Co může být viditelné u otevřené zlomeniny?',
    ['A) Krvácení z rány', 'B) Zlepšení pohybu', 'C) Změna hlasu'],
    0,
    'Otevřená zlomenina je často spojena s krvácením.',
  ),
  choice(
    'Co uděláme s končetinou při podezření na zlomeninu?',
    ['A) Znehybníme ji', 'B) Budeme s ní hýbat', 'C) Budeme ji zahřívat'],
    0,
    'Znehybnění snižuje bolest a zabraňuje zhoršení.',
  ),
  choice(
    'Kdy je nutné přivolat zdravotnickou záchrannou službu?',
    ['A) Při otevřené zlomenině', 'B) Při malé modřině', 'C) Při únavě'],
    0,
    'Otevřená zlomenina je vážné poranění.',
  ),
  choice(
    'Proč je důležité znehybnit zlomeninu?',
    [
      'A) Aby se kost dále nepoškodila',
      'B) Aby byla končetina těžší',
      'C) Aby se změnila barva kůže',
    ],
    0,
    'Znehybnění chrání kost a okolní tkáně.',
  ),
]

export const quizResults: QuizResult[] = [
  { threshold: 0, text: 'Kvíz si můžete zopakovat.' },
  { threshold: 12, text: 'Všechny odpovědi jsou správně.' },
]
