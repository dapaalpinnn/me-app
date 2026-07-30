import { defineConfig, presetWind4, presetAttributify, presetWebFonts } from 'unocss'

export default defineConfig({
  presets: [
    presetWind4(),
    presetAttributify(),
    presetWebFonts({
      provider: 'google',
      fonts: {
        manrope: 'Manrope',
      },
    }),
  ],
  shortcuts: {
    centered: 'flex flex-col items-center justify-center',
  },
})
