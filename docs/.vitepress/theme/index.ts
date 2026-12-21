import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import FileCard from './components/FileCard.vue'
import PdfViewer from './components/PdfViewer.vue'
import NavCards from './components/NavCards.vue'
import QuizCard from './components/QuizCard.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('FileCard', FileCard)
    app.component('PdfViewer', PdfViewer)
    app.component('NavCards', NavCards)
    app.component('QuizCard', QuizCard)
  }
} satisfies Theme
