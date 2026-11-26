import hledani from '@/assets/digital/digcomp/m1_hledani.json'
import komunikace from '@/assets/digital/digcomp/m2_komunikace.json'
import tvorba from '@/assets/digital/digcomp/m3_tvorba.json'
import podvodnici from '@/assets/digital/digcomp/m4_podvodnici.json'
import reseni from '@/assets/digital/digcomp/m5_reseni.json'
import ai from '@/assets/digital/digcomp/m6_ai.json'
import { createDigitalCourse } from '@/models/digitalCourseAdapter'

const definitions = [
  {
    source: hledani,
    pdf: 'NESTOR_kurz_m1_hledani.pdf',
    slug: 'hledani',
    lessons: [
      'vyhledavac',
      'vysledky-hledani',
      'pet-otazek',
      'poplasne-zpravy',
      'overene-zdroje',
      'ulozeni-informaci',
    ],
  },
  {
    source: komunikace,
    pdf: 'NESTOR_kurz_m2_komunikace.pdf',
    slug: 'komunikace',
    lessons: [
      'email',
      'videohovor',
      'urady-a-banka',
      'poctivy-eshop',
      'bezpecna-platba',
      'prava-pri-nakupu',
    ],
  },
  {
    source: tvorba,
    pdf: 'NESTOR_kurz_m3_tvorba.pdf',
    slug: 'multimedia',
    lessons: [
      'fotografovani',
      'uprava-fotky',
      'psani-a-diktovani',
      'rodinne-album',
      'sdileni',
      'cizi-dila',
    ],
  },
  {
    source: podvodnici,
    pdf: 'NESTOR_kurz_m4_podvodnici.pdf',
    slug: 'podvody',
    lessons: [
      'falesne-zpravy',
      'telefonat-z-banky',
      'falesna-rodina',
      'investice-a-vyhry',
      'hesla',
      'reakce-na-podvod',
    ],
  },
  {
    source: reseni,
    pdf: 'NESTOR_kurz_m5_reseni.pdf',
    slug: 'diagnostika',
    lessons: ['prvni-kroky', 'restart', 'internet', 'zapomenute-heslo', 'pamet-a-aktualizace', 'pomoc'],
  },
  {
    source: ai,
    pdf: 'NESTOR_kurz_m6_ai.pdf',
    slug: 'ai',
    lessons: ['co-je-ai', 'jak-se-zeptat', 's-cim-pomuze', 'overovani', 'citlive-udaje', 'falesna-media'],
  },
]

export const digitalCourses = definitions.map((definition, index) => {
  const next = definitions[index + 1]
  return createDigitalCourse(
    definition.source,
    definition.slug,
    definition.lessons,
    next ? `/digitalni/digcomp/${next.slug}` : '/',
    `${import.meta.env.BASE_URL}digitalni/digcomp/pdf/${definition.pdf}`,
  )
})
