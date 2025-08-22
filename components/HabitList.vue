<template>
  <ClientOnly>
    <!-- 刪除確認視窗 -->
    <div
      v-if="showDeleteModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
    >
      <div
        class="bg-white rounded-xl shadow-lg p-8 w-full max-w-xs text-center"
      >
        <div
          class="w-16 h-16 flex items-center justify-center bg-red-100 rounded-full mx-auto mb-4"
        >
          <Icon name="heroicons:trash" size="28" class="text-red-500" />
        </div>
        <h3 class="text-xl font-bold text-slate-600 mb-2">
          確定要刪除這個習慣嗎？
        </h3>
        <p class="text-base text-slate-400 mb-6">一旦刪除即無法復原喔</p>
        <div class="flex justify-center gap-4">
          <button
            class="px-6 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
            @click="showDeleteModal = false"
          >
            取消
          </button>
          <button
            class="px-6 py-2 rounded-full bg-pink-400 text-white hover:bg-pink-500"
            @click="confirmDelete"
          >
            確定刪除
          </button>
        </div>
      </div>
    </div>
    <ul
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full mb-4"
    >
      <li
        v-for="habit in habits"
        :key="habit.id"
        class="relative card border border-teal-100 rounded-2xl p-8 flex flex-col items-center gap-5 shadow-lg hover:scale-105 transition"
        :class="{
          'bg-gradient-to-b from-white to-teal-100/20':
            habit.completions.includes(today),
        }"
      >
        <button
          @click="openDeleteConfirm(habit.id)"
          class="absolute top-4 right-4 text-gray-400 hover:text-pink-500 text-xl p-1 rounded-full focus:outline-none"
          title="刪除習慣"
        >
          <Icon name="heroicons:x-mark" size="20" />
        </button>

        <div class="card-icon">
          <span
            class="w-20 h-20 rounded-full bg-teal-50 flex items-center justify-center text-4xl shadow"
          >
            {{ habit.icon || "🌱" }}
          </span>
        </div>
        <div class="space-y-1 w-full text-center">
          <h4 class="font-bold text-teal-700 text-2xl">
            {{ habit.name }}
          </h4>
          <p class="text-base text-slate-400">
            {{ habit.description || "養成好習慣，持續打卡！" }}
          </p>
          <p class="text-base text-slate-400">
            連續打卡：<span class="font-bold text-teal-600 text-xl">{{
              habit.streak
            }}</span>
            天
          </p>
        </div>

        <div class="flex items-center justify-center w-full mt-2">
          <button
            @click="toggleCompletion(habit)"
            :class="[
              'px-6 py-3 rounded-full font-semibold text-base transition',
              habit.completions.includes(today)
                ? 'bg-teal-600 text-white transition-opacity hover:opacity-90'
                : 'bg-slate-100 text-teal-600 hover:bg-teal-100 border border-teal-200',
            ]"
          >
            {{
              habit.completions.includes(today) ? "今日已完成" : "打卡今日習慣"
            }}
          </button>
        </div>
      </li>
    </ul>
    <template #fallback>
      <div class="text-center text-gray-500 py-8">載入中...</div>
    </template>
  </ClientOnly>
</template>

<script setup>
import { ref } from "vue";
import { useHabitStore } from "~/stores/habits";
import { format } from "date-fns";

// props
const props = defineProps({
  habits: Array,
});

const showDeleteModal = ref(false);
const deleteId = ref(null);
const today = format(new Date(), "yyyy-MM-dd");
const habitStore = useHabitStore();

const openDeleteConfirm = (id) => {
  deleteId.value = id;
  showDeleteModal.value = true;
};

const confirmDelete = async () => {
  if (deleteId.value) {
    await habitStore.deleteHabit(deleteId.value);
    showDeleteModal.value = false;
    deleteId.value = null;
  }
};

const toggleCompletion = async (habit) => {
  await habitStore.toggleCompletion(habit);
};
</script>
