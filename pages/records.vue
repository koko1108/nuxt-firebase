<template>
  <HideFromGuest>
    <section class="w-full max-w-5xl px-4 py-6 mx-auto">
      <div
        class="flex flex-col md:flex-row items-center justify-between mb-8 gap-4"
      >
        <div class="flex-1 text-left">
          <h2 class="text-3xl font-bold text-teal-700 mb-2">我的習慣紀錄</h2>
          <p class="text-base text-slate-400">
            在這裡查看你的打卡紀錄，持續追蹤自己的成長！
          </p>
        </div>
        <div class="flex-1 flex justify-end"></div>
      </div>

      <!-- 習慣成長分析圖表 -->
      <div class="mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          class="bg-white border border-teal-100 rounded-2xl p-6 flex flex-col items-center shadow-lg"
        >
          <h2 class="text-xl font-bold text-teal-700 mb-2">習慣總打卡數排行</h2>
          <ul class="w-full h-64 overflow-y-auto">
            <li
              v-for="habit in topTotalHabits"
              :key="habit.id"
              class="flex justify-between items-center p-2 border-b border-slate-200"
            >
              <span class="text-lg font-bold text-teal-700">{{
                habit.name
              }}</span>
              <span class="text-slate-300"
                >{{ habit.completions.length }} 次</span
              >
            </li>
          </ul>
        </div>
        <div
          class="bg-white border border-teal-100 rounded-2xl p-6 flex flex-col items-center shadow-lg"
        >
          <h2 class="text-xl font-bold text-teal-700 mb-2">
            今日完成率 {{ todayRate }}%
          </h2>
          <ClientOnly>
            <div class="w-full h-3/4">
              <Doughnut :data="rateData" :options="options" />
            </div>
          </ClientOnly>
        </div>
      </div>

      <!-- 打卡日曆 -->
      <div
        class="bg-white border border-teal-100 rounded-2xl shadow-xl p-6 mb-8"
      >
        <h2 class="text-xl font-bold text-teal-700 mb-4">打卡日曆</h2>
        <div class="grid grid-cols-7 gap-2 text-center">
          <div
            v-for="day in calendarDays"
            :key="day.date"
            class="py-2 rounded cursor-pointer"
            :class="
              day.checked
                ? 'bg-teal-100 text-teal-700 font-bold'
                : 'bg-slate-100 text-slate-400'
            "
            @click="showDayHabits(day.date)"
          >
            {{ day.label }}
          </div>
        </div>
        <div class="text-base text-slate-400 mt-2">
          點擊日期可查看當日打卡習慣
        </div>
        <div v-if="selectedDayHabits.length" class="mt-4">
          <div class="text-lg font-bold text-teal-600 mb-2">
            {{ selectedDayLabel }} 打卡習慣：
          </div>
          <ul class="flex gap-3 flex-wrap">
            <li
              v-for="habit in selectedDayHabits"
              :key="habit.id"
              class="bg-teal-100 text-teal-700 px-2 py-1 rounded text-sm shadow"
            >
              {{ habit.name }}
            </li>
          </ul>
        </div>
      </div>

      <!-- 習慣總覽卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div
          v-for="habit in habits"
          :key="habit.id"
          class="bg-white border border-teal-100 rounded-2xl shadow-xl p-6 flex flex-col gap-2"
        >
          <div class="flex items-center justify-between">
            <div class="font-bold text-teal-700 text-lg">{{ habit.name }}</div>
            <button class="px-2 py-1 rounded bg-teal-100 text-teal-700 text-xs">
              {{ isCompletedToday(habit) ? "已打卡" : "打卡" }}
            </button>
          </div>
          <div class="flex gap-4 text-sm text-slate-400">
            <span>連續：{{ habit.streak }} 天</span>
            <span>本月：{{ getMonthCount(habit) }} 次</span>
          </div>
        </div>
      </div>

      <!-- 本月打卡趨勢圖表 -->
      <div
        class="bg-white border border-teal-100 rounded-2xl shadow-xl p-6 mb-8"
      >
        <h2 class="text-xl font-bold text-teal-700 mb-4">本月打卡趨勢</h2>
        <ClientOnly>
          <div class="w-full h-96">
            <Bar :data="trendData" :options="options" />
          </div>
        </ClientOnly>
      </div>
    </section>
  </HideFromGuest>
</template>

<script setup>
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  ArcElement,
  LinearScale,
} from "chart.js";
import { Doughnut, Bar } from "vue-chartjs";
import { useHabitStore } from "~/stores/habits.js";
import { computed, ref } from "vue";
ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const habitStore = useHabitStore();
const habits = computed(() => habitStore.habits);

function getMonthPrefix() {
  const now = new Date();
  return now.toISOString().slice(0, 7); // yyyy-mm
}

// 習慣本月打卡次數
function getMonthCount(habit) {
  return habit.completions.filter((d) => d.startsWith(getMonthPrefix())).length;
}

// 今日是否完成
function isCompletedToday(habit) {
  const today = new Date().toISOString().slice(0, 10);
  return habit.completions.includes(today);
}

// 日曆資料（本月1~31）
const calendarDays = computed(() => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const days = [];
  const total = new Date(year, month + 1, 0).getDate();
  for (let i = 1; i <= total; i++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      i
    ).padStart(2, "0")}`;
    const checked = habits.value.some((h) => h.completions.includes(dateStr));
    days.push({ label: i, checked, date: dateStr });
  }
  return days;
});

// 日曆點擊顯示當日打卡習慣
const selectedDayHabits = ref([]);
const selectedDayLabel = ref("");
function showDayHabits(date) {
  selectedDayLabel.value = date;
  selectedDayHabits.value = habits.value.filter((h) =>
    h.completions.includes(date)
  );
}

// 總打卡數排行（全部排序）
const topTotalHabits = computed(() => {
  return [...habits.value]
    .sort((a, b) => b.completions.length - a.completions.length);
});

// 本月打卡趨勢圖表資料
const trendData = computed(() => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const total = new Date(year, month + 1, 0).getDate();
  const labels = Array.from({ length: total }, (_, i) => i + 1 + "日");
  const data = labels.map((_, i) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      i + 1
    ).padStart(2, "0")}`;
    return habits.value.filter((h) => h.completions.includes(dateStr)).length;
  });
  return {
    labels,
    datasets: [{ label: "打卡習慣數", backgroundColor: "#41B883", data }],
  };
});

// 今日完成率
const todayRate = computed(() => {
  if (!habits.value.length) return 0;
  const today = new Date().toISOString().slice(0, 10);
  const completed = habits.value.filter((h) =>
    h.completions.includes(today)
  ).length;
  return Math.round((completed / habits.value.length) * 100);
});
const rateData = computed(() => ({
  labels: ["完成", "未完成"],
  datasets: [
    {
      backgroundColor: ["#41B883", "#F4F4F4"],
      data: [todayRate.value, 100 - todayRate.value],
    },
  ],
}));

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { onClick: () => {} },
  },
};
</script>

<style scoped></style>
