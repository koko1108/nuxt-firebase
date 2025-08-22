<template>
  <form
    @submit.prevent="handleSubmit"
    class="mb-6 grid grid-cols-1 gap-4 items-center"
  >
    <div className="w-full ">
      <p class="text-base font-light text-slate-500 ms-3 mb-1">習慣名稱</p>
      <input
        v-model="name"
        type="text"
        placeholder="習慣名稱 (如：早起)"
        class="border border-gray-300/80 rounded-full bg-transparent text-gray-500 placeholder-gray-500 outline-none text-sm w-full h-12 px-4"
        required
      />
    </div>
    <div className="w-full ">
      <p class="text-base font-light text-slate-500 ms-3 mb-1">圖示 Emoji</p>
      <input
        v-model="icon"
        type="text"
        placeholder="圖示 Emoji (如：🌱)"
        class="border border-gray-300/80 rounded-full bg-transparent text-gray-500 placeholder-gray-500 outline-none text-sm w-full h-12 px-4"
        maxlength="2"
      />
    </div>
    <div className="w-full ">
      <p class="text-base font-light text-slate-500 ms-3 mb-1">描述</p>
      <input
        v-model="description"
        type="text"
        placeholder="描述 (如：每天早上7點起床)"
        class="border border-gray-300/80 rounded-full bg-transparent text-gray-500 placeholder-gray-500 outline-none text-sm w-full h-12 px-4"
      />
    </div>
    <button
      type="submit"
      class="mt-2 w-full h-11 rounded-full text-white bg-teal-500 hover:opacity-90 transition-opacity"
    >
      新增習慣
    </button>
  </form>
</template>

<script setup>
import { ref } from "vue";
import { useHabitStore } from "~/stores/habits";


const name = ref("");
const icon = ref("");
const description = ref("");
const habitStore = useHabitStore();

const handleSubmit = async () => {
  if (name.value.trim()) {
    await habitStore.addHabit({
      name: name.value,
      icon: icon.value,
      description: description.value,
    });
    name.value = "";
    icon.value = "";
    description.value = "";
  }
};
</script>
