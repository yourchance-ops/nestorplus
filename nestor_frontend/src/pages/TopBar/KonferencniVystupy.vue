<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import FileCard from '@/components/FileCard.vue'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Konferenční výstupy', to: '/vystupy/konference' },
        ]"
        class="mb-4"
      />
      <div class="markdown flex flex-col w-full gap-2">
        <h1>Konferenční výstupy</h1>
        <FileCard
          name="Podpora a rozvoj finanční, digitální, sociální a zdravotní gramotnosti u populace 65+ / Support and Development of Financial, Digital, Social and Health Literacy among the 65+ Population"
          authors="Brabcová, I."
          additional-info="Vedecká konferencia s medzinárodnou účasťou: „Nové trendy v ošetrovateľstve IX.“, Trnava: Trnavská univerzita, 23.11.2024"
          path="Příloha_Konference_1_2024.pdf"
        />
        <FileCard
          name="Digitální a finanční gramotnost seniorů. Finančně gramotná a podnikavá škola. Odborná konference"
          authors="Meruňková, J."
          additional-info="Finančně gramotná a podnikavá škola 2024. Praha: Yourchance, 18. září 2024"
          path="Příloha_Konference_2_2024.pdf"
        />
        <FileCard
          name="Health of older adults in the South Bohemia Region. 13th International Scientific Conference Research and Education in Nursing"
          authors="Brabcová, I."
          additional-info="University of Maribor, Faculty of Health Sciences, 5. June 2025, Maribor (SI)"
          path="Příloha_Konference_3_2025.pdf"
        />
        <FileCard
          name="Health literacy of seniors aged 65 and over.  XVII International symposium Challenges Affecting the Strengthening of the Role of Nurses in Modern Society"
          authors="Bártlová, S., Brabcová, I."
          additional-info="University of South Bohemia in Ceske Budejovice, Faculty of Health and Social Sciences, 18th–19th September 2025, České Budějovice, CZ"
          path="Příloha_Konference_4_2025.pdf"
        />
        <FileCard
          name="Senior generation´s social competences and paths of their development"
          authors="Vítečková, M., Procházka, M."
          additional-info="Modern trends of education development. 25-26. September 2025, Yerevan (AM), online"
          path="Příloha_Konference_5_2025.pdf"
        />
        <FileCard
          name="Health status of persons aged 65+ - cross-sectional study"
          authors="Brabcová, I."
          additional-info="Gerontology days 2025 International Scientific Conference University of Debrecen, Faculty of Health Sciences. 15-17. October, Debrecen (HU), online"
          path="Příloha_Konference_6_2025.pdf"
        />
        <FileCard
          name="Health literacy and active ageing among the population 65+ in the South Bohemian Region in the Czech Republic"
          authors="Hellerová, V., Brabcová, I., Bártlová, S."
          additional-info="Gerontology days 2025 International Scientific Conference University of Debrecen, Faculty of Health Sciences. 15-17. October, Debrecen (HU), online"
          path="Příloha_Konference_7_2025.pdf"
        />
        <FileCard
          name="Health, social, financial and digital literacy Among the population 65+ in the South Bohemian region in the Czechia"
          authors="Hellerová, V., Brabcová, I., Bártlová, S., Bejvančická, P., Vítečková, M., Procházka, M., Meruňková, J., Sissak, J."
          additional-info="10th International ETNA Conference in Budapest, 22-25 June 2025, Hungary, poster"
          path="Příloha_Konference_8_2025.pdf"
        />
        <FileCard
          name="Social competence in the 65+ generation"
          authors="Vítečková, M."
          additional-info="Th13 International Scientific Conference Region in the Development of Society 2025.  26. September 2025. Mendelova univerzita v Brně. (CZ)"
          path="Příloha_Konference_9_2025.pdf"
        />
        <FileCard
          name="Porozumění problémům a potřebám v oblasti sociálních dovedností u starších osob (65+)"
          authors="Vítečková, M., Procházka, M."
          additional-info="XXIX. Mezinárodní vědecká konference SOCIALIA 2025. Pedagogická fakulta Univerzity Mateja Bela v Banskej Bystrici, Katedra pedagogiky a andragogiky. 25.-26. September 2025 (SK)"
          path="Příloha_Konference_10_2025.pdf"
        />
        <FileCard
          name="Vztah mezi zdravotní gramotností a prevencí nádorových onemocnění u generace 65+"
          authors="Hellerová, V., Farová, N., Brabcová, I."
          additional-info="Nové trendy v ošetřovatelstve XI. 12. listopadu 2025. Trnavská Univerzita v Trnavě"
          path="Příloha_Konference_11_2025.pdf"
        />
        <FileCard
          name="Health, Financial, Digital, and Social Literacy in Older Adults: Results of a Cross-Sectional Study"
          authors="Brabcová, I., Hellerová, V., Bártlová, S."
          additional-info="14th International Scientific Conference Research and Education in Nursing. University of Maribor, Faculty of Health Sciences, 11. června 2026, Maribor (SI)"
          path="Příloha 14_2026_Konference_Maribor.pdf"
        />
        <FileCard
          name="Inovativní přístup k podpoře kompetencí a kvality života populace 65+"
          authors="Vítečková, M."
          additional-info="Pedagogika v procese zmien. Slovenská pedagogická spoločnosť pri SAV a Pedagogická fakulta UK v Bratislave, 23. ledna 2026, Bratislava (SK)"
          path="Příloha 15_2026 Konferencie SPdS a PdF_Bratislava.pdf"
        />
        <FileCard
          name="Health Literacy as a Clinical Signal of Depression Risk in Older Adults"
          authors="Bártlová, S., Brabcová, I."
          additional-info="Nursing of the 21st Century in the Process of Changes 2026. 10.–11. září 2026, Nitra (SK)"
          path="Příloha 16_2026_Konference_Nitra_Bártlová - kopie.pdf"
        />
        <FileCard
          name="Promoting Health Literacy Among Older Adults Through the Nestor+ Educational Platform"
          authors="Michálková, H., Brabcová, I., Hellerová, V."
          additional-info="Nursing of the 21st Century in the Process of Changes 2026. 10.–11. září 2026, Nitra (SK)"
          path="Příloha 17_2026_Konference_Nitra_Michálková.pdf"
        />
      </div>
    </div>
  </div>
</template>
