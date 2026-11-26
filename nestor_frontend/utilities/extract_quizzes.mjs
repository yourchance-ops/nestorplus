import { readFileSync, writeFileSync } from 'node:fs'

const sourceDirectory = new URL('../../simulators/', import.meta.url)
const categories = { FG: 'financni', SG: 'socialni', ZG: 'zdravotni' }

function importActivities(file) {
  const { results } = JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))

  return results.flatMap(({ type, meta, data }) => {
    if (type === 'sim') {
      return [{
        type,
        id: meta.id,
        name: data.nazev,
        text: data.pribeh,
        question: data.otazka,
        answers: data.moznosti.map((option) => ({
          text: option.text,
          isCorrect: option.spravna,
          message: option.omyl,
        })),
        dc: meta.dc,
        ur: meta.ur,
        explanation: data.vysvetleni,
      }]
    }

    if (type === 'sr') {
      return [{
        type,
        id: meta.id,
        name: meta.kmp.replace(/^[A-Z]{2}-\S+\s+/, ''),
        question: data.text_otazky,
        answers: data.skala.map((option) => ({ text: option.text, level: option.s })),
      }]
    }

    return []
  })
}

const generated = Object.entries(categories).map(([prefix, category]) => {
  const source = new URL(`NESTOR_${prefix}_export_Manda.json`, sourceDirectory)
  const activities = JSON.stringify(importActivities(source), null, 2).replaceAll('\n', '\n  ')
  return `  ${category}: ${activities},`
}).join('\n')

const output = new URL('../src/models/quizzes.ts', import.meta.url)
const catalog = readFileSync(output, 'utf8').replaceAll('\r\n', '\n')
const startMarker = '  // Začátek části generované pomocí utilities/extract_quizzes.mjs\n'
const endMarker = '  // Konec generované části'
const start = catalog.indexOf(startMarker)
const end = catalog.indexOf(endMarker)
if (start === -1 || end < start + startMarker.length) {
  throw new Error('V katalogu chybí platné ohraničení generované části.')
}

writeFileSync(output, catalog.slice(0, start + startMarker.length) + generated + '\n' + catalog.slice(end))
