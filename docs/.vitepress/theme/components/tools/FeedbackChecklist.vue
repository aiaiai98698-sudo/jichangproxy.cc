<script setup lang="ts">
import { ref, computed } from 'vue'

const device = ref('Windows 11')
const client = ref('Clash Verge Rev')
const errorType = ref('订阅更新失败 / 超时')
const occurredAt = ref('2026-12-21 14:30 (UTC+8)')
const networkEnv = ref('家庭宽带 Wi-Fi（已对照手机热点）')
const checkedItems = ref<string[]>([
  '已确认服务尚未到期',
  '已确认后台仍有剩余流量',
])
const copied = ref(false)

const options = [
  '已确认服务尚未到期',
  '已确认后台仍有剩余流量',
  '已同步系统时间',
  '已关闭其他冲突代理软件',
  '已备份原有配置文件',
  '已切换不同地区节点测试',
  '已对比直连与代理网络',
]

const sanitizedText = computed(() => {
  return [
    '【脱敏问题描述｜请勿附带订阅地址、密码、Token 或完整订单隐私】',
    `- 设备与系统：${device.value || '未填写'}`,
    `- 客户端名称与版本：${client.value || '未填写'}`,
    `- 异常类型：${errorType.value}`,
    `- 发生时间：${occurredAt.value || '未填写'}`,
    `- 网络环境：${networkEnv.value || '未填写'}`,
    `- 已执行检查：${checkedItems.value.length ? checkedItems.value.join('；') : '尚未执行'}`,
    '- 附注：以上信息已脱敏，不含订阅链接或账号凭证。',
  ].join('\n')
})

async function copyText() {
  try {
    await navigator.clipboard.writeText(sanitizedText.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2500)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <section class="jcp-tool-box" aria-label="脱敏问题反馈清单生成器">
    <div class="jcp-warning-box" style="margin-top:0">
      隐私提醒：切勿在本工具或任何工单中粘贴订阅 URL、节点密钥、账户密码、支付卡号或身份信息。
    </div>
    <div class="jcp-fc-grid">
      <div class="jcp-fc-form">
        <label>
          <span>设备与系统版本</span>
          <input v-model="device" type="text" />
        </label>
        <label>
          <span>客户端名称与版本</span>
          <input v-model="client" type="text" />
        </label>
        <label>
          <span>异常类型</span>
          <select v-model="errorType">
            <option>订阅更新失败 / 超时</option>
            <option>没到期但全部节点不可用</option>
            <option>单个应用或网站无法访问</option>
            <option>流量消耗异常偏快</option>
            <option>延迟升高或晚高峰断流</option>
            <option>续费后额度未更新</option>
          </select>
        </label>
        <label>
          <span>发生时间（含时区）</span>
          <input v-model="occurredAt" type="text" />
        </label>
        <label>
          <span>网络环境（脱敏）</span>
          <input v-model="networkEnv" type="text" />
        </label>
        <div class="jcp-fc-checks">
          <strong>已执行的安全检查：</strong>
          <label v-for="opt in options" :key="opt" class="jcp-check-row">
            <input v-model="checkedItems" type="checkbox" :value="opt" />
            <span>{{ opt }}</span>
          </label>
        </div>
      </div>

      <div class="jcp-fc-out">
        <strong>可复制的脱敏反馈文本：</strong>
        <textarea readonly rows="10" :value="sanitizedText" />
        <button type="button" class="jcp-btn jcp-btn-primary" @click="copyText">
          {{ copied ? '已复制 ✓' : '复制脱敏清单' }}
        </button>
      </div>
    </div>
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
.jcp-fc-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 18px;
}
.jcp-fc-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.jcp-fc-form > label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
}
.jcp-fc-form input[type="text"],
.jcp-fc-form select {
  min-height: 38px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
  font-weight: 400;
}
.jcp-fc-checks {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  margin-top: 4px;
}
.jcp-check-row {
  display: flex;
  align-items: center;
  gap: 7px;
  font-weight: 400;
}
.jcp-fc-out {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.jcp-fc-out textarea {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
  font-family: var(--jcp-font-mono);
  font-size: 13px;
  line-height: 1.6;
  resize: vertical;
}
@media (max-width: 820px) {
  .jcp-fc-grid { grid-template-columns: 1fr; }
}
</style>
