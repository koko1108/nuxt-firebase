<template>
  <div
    class="bg-gradient-to-br from-teal-50 via-white to-teal-100 flex flex-col items-center"
  >
    <!-- Hero 區塊 -->
    <section
      class="w-full max-w-7xl py-16 px-6 sm:px-10 md:px-24 flex flex-col md:flex-row items-center justify-between mx-auto"
    >
      <div class="flex flex-col items-center md:items-start flex-1">
        <h1
          class="text-gray-900 font-semibold text-3xl sm:text-4xl md:text-5xl !leading-[1.2] max-w-2xl"
        >
          好習慣挑戰，<br />
          <span class="text-pink-400">每天</span>遇見更好的自己！
        </h1>
        <p
          class="mt-4 text-gray-600 max-w-md text-sm sm:text-base leading-relaxed mb-3"
        >
          好習慣挑戰是一個每天完成自律任務的活動，目標是養成健康、成長的生活方式。
        </p>
        <div class="flex flex-col md:flex-row items-center mt-8 gap-3">
          <NuxtLink
            to="/signup"
            class="bg-pink-400 text-white px-6 pr-2.5 py-2.5 rounded-full text-sm font-medium flex items-center space-x-2 hover:bg-pink-500 transition"
          >
            <span>立即加入好習慣挑戰</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.821 11.999h13.43m0 0-6.714-6.715m6.715 6.715-6.715 6.715"
                stroke="#fff"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </NuxtLink>
          <NuxtLink
            to="/login"
            class="text-pink-400 bg-pink-100 px-5 py-2 rounded-full text-sm font-medium hover:bg-pink-200 transition"
          >
            已有帳號？登入
          </NuxtLink>
        </div>
        <div class="flex items-center gap-2 mt-6">
          <span
            class="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-2xl"
            >🎯</span
          >
          <span class="text-teal-700 font-semibold"
            >目前已有 <span class="text-pink-500">280+</span> 人參加好習慣挑戰</span
          >
        </div>
      </div>
      <div aria-label="挑戰者示意圖" class="mt-12 pb-6 flex-1">
        <img
          src="https://codewithsadee.github.io/youdemi/assets/images/hero-banner.png"
          width="590"
          height="620"
          alt="hero banner"
          class="w-full"
        />
      </div>
    </section>

    <!-- 任務展示區 -->
    <section
      class="w-full px-4 py-16 bg-[url('https://codewithsadee.github.io/youdemi/assets/images/category-bg.png')] bg-cover bg-center"
    >
      <div class="w-full max-w-7xl mx-auto flex flex-col items-center">
        <p class="text-lg text-center text-teal-400 font-semibold mb-2">
          好習慣任務
        </p>
        <h3 class="text-4xl font-extrabold text-center text-teal-600 mb-12">
          每日好習慣
          <span
            class="text-pink-400 relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-1 after:bg-pink-200 after:rounded-full"
            >任務</span
          >
        </h3>
        <ul
          class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-8 w-full mb-4"
        >
          <li
            v-for="task in tasks"
            :key="task.text"
            class="card bg-white border border-teal-100 rounded-2xl p-8 flex items-center gap-4 shadow-lg hover:scale-105 transition"
          >
            <div class="card-icon">
              <span
                class="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center text-4xl shadow"
                >{{ task.icon }}</span
              >
            </div>
            <div class="space-y-1">
              <h4 class="font-bold text-teal-700 text-lg">
                {{ task.text }}
              </h4>
              <p class="text-sm text-slate-400">
                {{ task.english }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- 功能導覽區 -->
    <section class="w-full px-4 py-16 bg-white">
      <div
        class="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between"
      >
        <div class="flex-1 flex justify-center items-center mb-8 md:mb-0">
          <img
            class="max-w-3xl w-full"
            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/features/group-image-1.png"
            alt=""
          />
        </div>
        <div class="flex-1 flex flex-col justify-center items-start">
          <p class="text-lg text-center text-teal-400 font-semibold mb-2">
            關於好習慣挑戰
          </p>
          <h2 class="text-4xl font-extrabold text-center text-teal-600 mb-4">
            你的好習慣養成計畫
            <span
              class="text-pink-400 relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-1 after:bg-pink-200 after:rounded-full"
              >功能導覽</span
            >
          </h2>
          <p class="text-slate-400 mb-6 text-base">
            你可以在下方三大功能區塊中，打卡、查看紀錄、調整個人設定，並追蹤你的好習慣養成進度。
          </p>
          <ul class="space-y-10 px-4 md:px-0">
            <li
              v-for="feature in features"
              :key="feature.title"
              class="flex items-center justify-start gap-6 max-w-md"
            >
              <div
                class="p-4 flex items-center justify-center rounded-full shadow-lg"
                :class="[
                  `bg-${feature.color}-100`,
                  `shadow-${feature.color}-300`,
                ]"
              >
                <Icon :name="feature.icon" size="25" class="text-slate-700" />
              </div>
              <div class="space-y-2">
                <h3 class="text-lg font-semibold text-slate-700">
                  {{ feature.title }}
                </h3>
                <p class="text-base text-slate-500">{{ feature.desc }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 完成挑戰者的心得區 -->
    <section
      class="w-full px-4 py-16 bg-[url('https://codewithsadee.github.io/youdemi/assets/images/course-bg.png')] bg-cover bg-start"
    >
      <div class="w-full max-w-7xl mx-auto flex flex-col items-center">
        <p class="text-lg text-center text-teal-400 font-semibold mb-2">
          好習慣挑戰成果
        </p>
        <h3 class="text-4xl font-extrabold text-center text-teal-600 mb-12">
          挑戰者心得分享
          <span
            class="text-pink-400 relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-1 after:bg-pink-200 after:rounded-full"
            >好習慣心得</span
          >
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div
            v-for="testimonial in testimonials"
            :key="testimonial.id"
            class="bg-white p-6 rounded-xl shadow mx-auto"
          >
            <div class="flex items-center gap-3">
              <img
                class="w-12 h-12 rounded-full"
                :src="testimonial.image"
                :alt="testimonial.name"
              />
              <div>
                <p class="font-bold text-lg text-teal-700">
                  {{ testimonial.name }}
                </p>
                <p class="text-gray-500 text-sm">{{ testimonial.address }}</p>
              </div>
            </div>
            <div class="flex items-center gap-1 mt-4">
              <span v-for="i in 5" :key="i">
                <svg
                  v-if="testimonial.rating >= i"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="#fbbf24"
                  viewBox="0 0 20 20"
                  class="w-5 h-5 inline"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.97a1 1 0 00-.364-1.118L2.049 9.397c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.97z"
                  />
                </svg>
                <svg
                  v-else
                  xmlns="http://www.w3.org/2000/svg"
                  fill="#e5e7eb"
                  viewBox="0 0 20 20"
                  class="w-5 h-5 inline"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.97a1 1 0 00-.364-1.118L2.049 9.397c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.97z"
                  />
                </svg>
              </span>
            </div>
            <p class="text-gray-500 max-w-90 mt-4 text-base">
              "{{ testimonial.review }}"
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="w-full px-4 py-16 bg-teal-400">
      <div
        class="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between text-center md:text-start"
      >
        <div>
          <h2
            class="text-xl md:text-4xl font-semibold bg-gradient-to-r from-white to-pink-100 text-transparent bg-clip-text"
          >
            準備好開始你的好習慣挑戰了嗎？
          </h2>
          <p
            class="bg-gradient-to-r from-white to-pink-100 text-transparent bg-clip-text text-lg"
          >
            加入好習慣挑戰，和大家一起養成自律、健康、成長的生活習慣，遇見更好的自己！
          </p>
        </div>

        <NuxtLink
          to="/signup"
          class="bg-white hover:bg-pink-100 text-teal-600 px-8 py-3 rounded-full font-bold text-lg shadow transition"
          >立即加入好習慣挑戰</NuxtLink
        >
      </div>
    </section>
  </div>
</template>

<script setup>

const tasks = [
  {
    text: "早起",
    english: "Wake up early",
    icon: "⏰",
    description:
      "每天早起，養成規律作息，讓一天有美好開始。",
  },
  {
    text: "晨間儀式",
    english: "Morning routine",
    icon: "🌅",
    description:
      "早晨 1 小時不分心，冥想、散步或深度思考，為一天充電。",
  },
  {
    text: "運動",
    english: "Exercise",
    icon: "🏃‍♂️",
    description:
      "每天運動，保持身心健康，可依個人狀況調整。",
  },
  {
    text: "閱讀",
    english: "Read",
    icon: "📖",
    description: "每天閱讀，吸收新知，激發成長。",
  },
  {
    text: "學習新技能",
    english: "Learn new skills",
    icon: "💡",
    description: "每天專注學習，持續精進自我。",
  },
  {
    text: "健康飲食",
    english: "Healthy diet",
    icon: "🥗",
    description: "選擇健康飲食，均衡營養，遠離不良習慣。",
  },
  {
    text: "日誌紀錄",
    english: "Daily journal",
    icon: "📝",
    description: "每天記錄心得，反思與成長。",
  },
  {
    text: "感恩練習",
    english: "Gratitude practice",
    icon: "🙏",
    description: "每天寫下感恩的事，培養正向心態。",
  },
];

const features = [
  {
    title: "每日打卡",
    desc: "完成好習慣任務，立即打卡，累積你的成長足跡。",
    color: "violet",
    icon: "heroicons:check-badge",
  },
  {
    title: "習慣紀錄",
    desc: "隨時掌握養成進度，回顧每一天的努力與成果。",
    color: "green",
    icon: "heroicons:calendar-days",
  },
  {
    title: "個人化設定",
    desc: "自訂你的任務與介面，打造專屬好習慣養成體驗。",
    color: "orange",
    icon: "heroicons:cog-8-tooth",
  },
];

const testimonials = [
  {
    id: 1,
    name: "小芸",
    address: "台北市",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
    review:
      "好習慣挑戰讓我每天都更有動力，早起和運動已經變成習慣，感覺自己真的有進步！",
  },
  {
    id: 2,
    name: "阿明",
    address: "新竹市",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 4,
    review:
      "最喜歡每天記錄心得，回頭看自己的成長很有成就感，推薦大家一起參加！",
  },
  {
    id: 3,
    name: "Joyce",
    address: "台中市",
    image: "https://randomuser.me/api/portraits/women/43.jpg",
    rating: 5,
    review: "過程中遇到低潮，但有社群一起努力，最後成功養成好習慣，收穫滿滿！",
  },
];
</script>

<style scoped>
body {
  background: #f1f1f1;
}
</style>
