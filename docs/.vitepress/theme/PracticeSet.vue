<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  questions: { title: string, options: string[], answer: number, reason: string }[]
  start: number
}>()
const picks = ref<Record<number, number>>({})
const count = computed(() => Object.keys(picks.value).length)
const correct = computed(() => props.questions.filter((q, i) => picks.value[i] === q.answer).length)
function retry() {
  props.questions.forEach((q, i) => {
    if (picks.value[i] !== q.answer) delete picks.value[i]
  })
}
</script>

<template>
  <section v-for="(q, i) in questions" :key="i" class="question">
    <strong>{{ start + i }}．{{ q.title }}</strong>
    <div class="answers" role="group" :aria-label="q.title">
      <button v-for="(option, j) in q.options" :key="j" type="button"
        :disabled="i in picks"
        :class="{ right: i in picks && j === q.answer, wrong: picks[i] === j && j !== q.answer }"
        @click="picks[i] = j">
        {{ '甲乙丙丁'[j] }}．{{ option }}{{ picks[i] === j ? '（已选）' : '' }}
      </button>
    </div>
    <div aria-live="polite">
      <p v-if="i in picks">
        <b>{{ picks[i] === q.answer ? '答对了' : '再想一想' }}，正确选项为{{ '甲乙丙丁'[q.answer] }}。</b>
        {{ q.reason }}
      </p>
    </div>
  </section>
  <div class="actions">
    <span>已答 {{ count }} / {{ questions.length }}，答对 {{ correct }} 题</span>
    <button type="button" :disabled="count === correct" @click="retry">重做错题</button>
    <button type="button" :disabled="!count" @click="picks = {}">重置本组</button>
  </div>
</template>

<style scoped>
.question { padding: 18px 0; border-bottom: 1px solid var(--vp-c-divider); }
.answers { display: grid; gap: 8px; margin-top: 12px; }
button { text-align: left; border-radius: 8px; border: 1px solid var(--vp-c-divider); padding: 9px 12px; }
button:enabled:hover, button:focus-visible { border-color: var(--vp-c-brand-1); }
.right { background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); }
.wrong { background: var(--vp-c-danger-soft); color: var(--vp-c-danger-1); }
.actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.actions span { margin-right: auto; }
.actions button:disabled { opacity: .55; }
</style>
