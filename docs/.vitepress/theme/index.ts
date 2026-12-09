import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import FileCard from './components/FileCard.vue'
import PdfViewer from './components/PdfViewer.vue'
import NavCards from './components/NavCards.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('FileCard', FileCard)
    app.component('PdfViewer', PdfViewer)
    app.component('NavCards', NavCards)
  }
} satisfies Theme
