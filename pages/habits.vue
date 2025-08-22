<template>
  <!-- 登入後才顯示習慣表單與列表 -->
  <HideFromGuest>
    <!-- 彈窗：新增習慣表單 -->
    <div
      v-if="showFormModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
    >
      <div class="bg-white rounded-xl shadow-lg p-8 w-full max-w-lg">
        <div class="flex justify-between items-center mb-4">
          <div>
            <h3 class="text-xl font-bold text-teal-700 mb-1">新增好習慣</h3>
            <p class="text-sm text-slate-400">
              在這裡新增你的好習慣，讓我們一起養成更好的生活方式！
            </p>
          </div>

          <button
            @click="showFormModal = false"
            class="text-gray-400 hover:text-pink-500 text-2xl p-1 rounded-full"
          >
            <Icon name="heroicons:x-mark" size="24" />
          </button>
        </div>
        <HabitForm />
      </div>
    </div>

    <!-- 主內容區域 -->
    <section class="w-full max-w-5xl px-4 py-6 mx-auto">
      <div
        class="flex flex-col md:flex-row items-center justify-between mb-8 gap-4"
      >
        <div class="flex-1 text-left">
          <h2 class="text-3xl font-bold text-teal-700 mb-2">我的好習慣</h2>
          <p class="text-base text-slate-400">
            在這裡管理並打卡你的好習慣，持續累積成長！
          </p>
        </div>
        <div class="flex-1 flex justify-end">
          <button
            class="px-6 py-3 bg-pink-400 text-white rounded-full font-semibold shadow hover:bg-pink-500 transition"
            @click="showFormModal = true"
          >
            新增習慣
          </button>
        </div>
      </div>

      <HabitList :habits="habitStore.habits" />
    </section>

    <!-- 勵志語輪播 -->
    <section class="w-full max-w-5xl mx-auto py-6" >
      <div
        class="bg-[url('https://codewithsadee.github.io/youdemi/assets/images/course-bg.png')] bg-cover bg-start rounded-xl shadow flex flex-col items-center justify-center gap-6 px-8 py-6 relative"
      >
        <Icon name="heroicons:sparkles" size="30" class="text-pink-400 " />
        <transition name="fade" mode="out-in">
          <p
            :key="currentQuote"
            class="text-2xl text-teal-600 font-bold text-center my-4"
          >
            {{ quotes[currentQuote] }}
          </p>
        </transition>
        <div class="flex gap-2 justify-center">
          <button
            v-for="(q, idx) in quotes"
            :key="idx"
            @click="setQuote(idx)"
            :class="[
              'w-3 h-3 rounded-full',
              idx === currentQuote ? 'bg-pink-400' : 'bg-slate-200',
            ]"
          ></button>
        </div>
      </div>
    </section>
  </HideFromGuest>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useHabitStore } from "~/stores/habits";
const habitStore = useHabitStore();
const showFormModal = ref(false);

// 勵志語輪播 quotes
const quotes = [
  "每天進步一點點，就是最棒的自己。",
  "習慣決定人生，行動創造未來。",
  "堅持好習慣，成就不平凡。",
  "你今天的努力，明天會感謝自己。",
  "小習慣，大改變。",
];
const currentQuote = ref(0);
let quoteTimer = null;

await habitStore.fetchHabits();
definePageMeta({
  layout: "default",
  middleware: ["auth"],
});

const setQuote = (idx) => {
  currentQuote.value = idx;
};

const nextQuote = () => {
  currentQuote.value = (currentQuote.value + 1) % quotes.length;
};

onMounted(() => {
  quoteTimer = setInterval(nextQuote, 4000);
});
onUnmounted(() => {
  clearInterval(quoteTimer);
});
</script>

<style scoped></style>
