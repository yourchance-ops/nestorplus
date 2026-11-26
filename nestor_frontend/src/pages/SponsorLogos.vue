<template>
  <div class="px-4 border-t bg-white">
    <div
      class="sponsor-logos mx-auto flex flex-wrap items-center justify-center gap-x-12 gap-y-5 py-8 md:w-4/5"
    >
      <a href="https://www.zsf.jcu.cz">
        <img src="@/assets/JULogo.png" alt="Logo Zdravotně sociální fakulty Jihočeské univerzity" />
      </a>
      <a href="https://tacr.gov.cz">
        <img src="@/assets/logo_TACR_zakl_inv.png" alt="Logo TAČR" />
      </a>
      <a href="https://www.yourchance.cz">
        <img src="@/assets/loga_2018_yourchance_rgb_color.png" alt="Logo YourChance" />
      </a>
    </div>
  </div>
</template>

<style scoped>
.sponsor-logos a {
  @apply min-w-0 max-w-full p-0;
}

.sponsor-logos img {
  @apply max-h-20 w-auto object-contain;
}
</style>
