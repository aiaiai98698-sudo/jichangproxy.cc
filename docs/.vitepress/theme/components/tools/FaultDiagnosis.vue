<script setup lang="ts">
import { reactive, computed } from 'vue'
import { evaluateDiagnosis, type DiagnosisAnswers } from '@/calculations/diagnosis'

const answers = reactive<DiagnosisAnswers>({
  serviceActive: null,
  quotaLeft: null,
  subUpdated: null,
  deviceScope: null,
  appScope: null,
  recentChange: null,
})

const answeredCount = computed(
  () => Object.values(answers).filter((v) => v !== null).length
)

const canShowEarly = computed(
  () =>
    answers.serviceActive === 'no' ||
    answers.quotaLeft === 'no' ||
    answers.subUpdated === 'no' ||
    answeredCount.value >= 3
)

const diagnosis = computed(() => evaluateDiagnosis(answers))

function resetAll() {
  answers.serviceActive = null
  answers.quotaLeft = null
  answers.subUpdated = null
  answers.deviceScope = null
  answers.appScope = null
  answers.recentChange = null
}
</script>

<template>
  <section class="jcp-tool-box" aria-label="交互式故障诊断决策树">
    <div class="jcp-diag-steps">
      <div class="jcp-diag-q">
        <strong>第 1 步：服务当前是否仍在有效期内？</strong>
        <div class="jcp-diag-opts">
          <button type="button" :class="{ active: answers.serviceActive === 'yes' }" @click="answers.serviceActive = 'yes'">未到期</button>
          <button type="button" :class="{ active: answers.serviceActive === 'no' }" @click="answers.serviceActive = 'no'">已过期</button>
          <button type="button" :class="{ active: answers.serviceActive === 'unsure' }" @click="answers.serviceActive = 'unsure'">不确定</button>
        </div>
      </div>

      <div class="jcp-diag-q">
        <strong>第 2 步：套餐后台显示是否还有剩余流量？</strong>
        <div class="jcp-diag-opts">
          <button type="button" :class="{ active: answers.quotaLeft === 'yes' }" @click="answers.quotaLeft = 'yes'">还有额度</button>
          <button type="button" :class="{ active: answers.quotaLeft === 'no' }" @click="answers.quotaLeft = 'no'">已用完</button>
          <button type="button" :class="{ active: answers.quotaLeft === 'unsure' }" @click="answers.quotaLeft = 'unsure'">不确定</button>
        </div>
      </div>

      <div class="jcp-diag-q">
        <strong>第 3 步：客户端订阅最近是否更新成功？</strong>
        <div class="jcp-diag-opts">
          <button type="button" :class="{ active: answers.subUpdated === 'yes' }" @click="answers.subUpdated = 'yes'">更新成功</button>
          <button type="button" :class="{ active: answers.subUpdated === 'no' }" @click="answers.subUpdated = 'no'">更新失败/报错</button>
          <button type="button" :class="{ active: answers.subUpdated === 'unsure' }" @click="answers.subUpdated = 'unsure'">未尝试</button>
        </div>
      </div>

      <div class="jcp-diag-q">
        <strong>第 4 步：故障出现在哪些设备？</strong>
        <div class="jcp-diag-opts">
          <button type="button" :class="{ active: answers.deviceScope === 'single' }" @click="answers.deviceScope = 'single'">仅单台设备</button>
          <button type="button" :class="{ active: answers.deviceScope === 'all' }" @click="answers.deviceScope = 'all'">多台设备均异常</button>
          <button type="button" :class="{ active: answers.deviceScope === 'unsure' }" @click="answers.deviceScope = 'unsure'">只有一台设备</button>
        </div>
      </div>

      <div class="jcp-diag-q">
        <strong>第 5 步：影响范围是全部应用还是单个应用？</strong>
        <div class="jcp-diag-opts">
          <button type="button" :class="{ active: answers.appScope === 'single' }" @click="answers.appScope = 'single'">仅单个应用/网站</button>
          <button type="button" :class="{ active: answers.appScope === 'all' }" @click="answers.appScope = 'all'">全部无法连接</button>
          <button type="button" :class="{ active: answers.appScope === 'unsure' }" @click="answers.appScope = 'unsure'">不确定</button>
        </div>
      </div>

      <div class="jcp-diag-q">
        <strong>第 6 步：最近是否更新过客户端、系统或切换网络？</strong>
        <div class="jcp-diag-opts">
          <button type="button" :class="{ active: answers.recentChange === 'yes' }" @click="answers.recentChange = 'yes'">有变化</button>
          <button type="button" :class="{ active: answers.recentChange === 'no' }" @click="answers.recentChange = 'no'">无变化</button>
          <button type="button" :class="{ active: answers.recentChange === 'unsure' }" @click="answers.recentChange = 'unsure'">不确定</button>
        </div>
      </div>
    </div>

    <div class="jcp-diag-toolbar">
      <span class="tabular-nums">已选择 {{ answeredCount }} / 6 步</span>
      <button type="button" class="jcp-btn jcp-btn-outline" style="min-height:36px;padding:0 12px;font-size:13px" @click="resetAll">重新排查</button>
    </div>

    <div v-if="canShowEarly" class="jcp-diag-result" :class="`sev-${diagnosis.severity}`">
      <div class="jcp-diag-cat">初步定位：{{ diagnosis.category }}</div>
      <p class="jcp-diag-sum">{{ diagnosis.summary }}</p>
      <div class="jcp-diag-cols">
        <div>
          <h4>需要核查的信息</h4>
          <ul>
            <li v-for="c in diagnosis.checks" :key="c">{{ c }}</li>
          </ul>
        </div>
        <div>
          <h4>可安全执行的检查</h4>
          <ul>
            <li v-for="s in diagnosis.safeActions" :key="s">{{ s }}</li>
          </ul>
        </div>
      </div>
      <p class="jcp-diag-note"><strong>如何恢复原设置：</strong>{{ diagnosis.rollbackNote }}</p>
      <p class="jcp-diag-note"><strong>何时联系服务商：</strong>{{ diagnosis.whenToContactVendor }}</p>
      <div class="jcp-diag-links">
        <a v-for="l in diagnosis.relatedLinks" :key="l.link" :href="l.link" class="jcp-btn jcp-btn-secondary" style="min-height:36px;padding:0 14px;font-size:13px">
          {{ l.label }} →
        </a>
      </div>
    </div>
    <p v-else class="jcp-diag-hint">请至少回答前 3 步（或任意 3 步），系统会给出可执行的排查路径与回退说明。</p>
  </section>
</template>

<style scoped>
.jcp-tool-box {
  border: 1px solid var(--jcp-border);
  border-radius: var(--jcp-radius-lg);
  background: var(--jcp-surface);
  padding: 20px;
  margin: 18px 0;
}
.jcp-diag-steps {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.jcp-diag-q {
  background: var(--jcp-paper);
  border: 1px solid var(--jcp-border);
  border-radius: 10px;
  padding: 12px 14px;
}
.jcp-diag-q strong {
  display: block;
  font-size: 13.5px;
  margin-bottom: 8px;
}
.jcp-diag-opts {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.jcp-diag-opts button {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-surface);
  color: var(--jcp-ink);
  font-size: 13px;
  cursor: pointer;
}
.jcp-diag-opts button.active {
  background: var(--jcp-forest);
  border-color: var(--jcp-forest);
  color: #FFFFFF;
}
.jcp-diag-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 14px 0 10px;
  font-size: 13px;
  color: var(--jcp-muted);
}
.jcp-diag-result {
  background: var(--jcp-paper);
  border: 1px solid var(--jcp-border);
  border-left: 5px solid var(--jcp-forest);
  border-radius: var(--jcp-radius-md);
  padding: 18px;
}
.jcp-diag-result.sev-action { border-left-color: #B83333; }
.jcp-diag-result.sev-warning { border-left-color: var(--jcp-orange); }
.jcp-diag-cat {
  font-size: 18px;
  font-weight: 800;
  color: var(--jcp-ink);
  margin-bottom: 6px;
}
.jcp-diag-sum {
  margin: 0 0 12px;
  font-size: 14.5px;
}
.jcp-diag-cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 10px;
}
.jcp-diag-cols h4 {
  margin: 0 0 6px;
  font-size: 13.5px;
  color: var(--jcp-forest-dark);
}
.jcp-diag-cols ul {
  margin: 0;
  padding-left: 18px;
  font-size: 13.5px;
}
.jcp-diag-note {
  margin: 6px 0;
  font-size: 13.5px;
  color: var(--jcp-muted);
}
.jcp-diag-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}
.jcp-diag-hint {
  margin: 0;
  font-size: 13.5px;
  color: var(--jcp-muted);
}
@media (max-width: 760px) {
  .jcp-diag-steps, .jcp-diag-cols { grid-template-columns: 1fr; }
}
</style>
