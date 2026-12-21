import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './styles/tokens.css'
import './styles/main.css'
import './styles/doc.css'

import AffiliateLink from './components/AffiliateLink.vue'
import StatusBadge from './components/StatusBadge.vue'
import BillingCycleChart from './components/BillingCycleChart.vue'
import EvidenceFrame from './components/EvidenceFrame.vue'

import SubscriptionCalendar from './components/tools/SubscriptionCalendar.vue'
import TrafficLedger from './components/tools/TrafficLedger.vue'
import FaultDiagnosis from './components/tools/FaultDiagnosis.vue'
import QuotaSimulator from './components/tools/QuotaSimulator.vue'
import PlanComparator from './components/tools/PlanComparator.vue'
import ClientMatcher from './components/tools/ClientMatcher.vue'
import BudgetMatcher from './components/tools/BudgetMatcher.vue'
import FeedbackChecklist from './components/tools/FeedbackChecklist.vue'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('AffiliateLink', AffiliateLink)
    app.component('StatusBadge', StatusBadge)
    app.component('BillingCycleChart', BillingCycleChart)
    app.component('EvidenceFrame', EvidenceFrame)
    app.component('SubscriptionCalendar', SubscriptionCalendar)
    app.component('TrafficLedger', TrafficLedger)
    app.component('FaultDiagnosis', FaultDiagnosis)
    app.component('QuotaSimulator', QuotaSimulator)
    app.component('PlanComparator', PlanComparator)
    app.component('ClientMatcher', ClientMatcher)
    app.component('BudgetMatcher', BudgetMatcher)
    app.component('FeedbackChecklist', FeedbackChecklist)
  },
} satisfies Theme
