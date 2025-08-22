<template>
  <!-- Footer 區塊 -->
  <footer class="px-6 w-full bg-gradient-to-br from-teal-50 via-white to-teal-100">
    <div
      class="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-start justify-between gap-10 py-10 md:py-32 border-b border-gray-500/30"
    >
      <div class="max-w-96">
        <a href="#" class="logo">
          <img src="https://codewithsadee.github.io/youdemi/assets/images/logo-footer.svg" width="145" height="27" alt="Youdemi home">
        </a>
        <p class="mt-6 text-base text-slate-500">
          Project 50 是一個連續 50 天，每天完成 7
          項好習慣任務的挑戰。目標是養成自律、健康、成長的生活方式。
        </p>
        <div class="flex items-center gap-2 mt-3">
          <a href="#">
            <Icon name="grommet-icons:twitter" size="20" class="text-teal-600" />
          </a>
          <a href="#">
            <Icon name="grommet-icons:github" size="20" class="text-teal-600" />
          </a>
          <a href="#">
            <Icon name="grommet-icons:facebook" size="20" class="text-teal-600" />
          </a>
          <a href="#">
            <Icon name="grommet-icons:instagram" size="20" class="text-teal-600" />
          </a>
        </div>
      </div>
      <div class="w-1/2 flex flex-wrap md:flex-nowrap justify-between">
        <div>
          <h2 class="text-lg font-semibold text-slate-800 mb-5">RESOURCES</h2>
          <ul class="text-base text-slate-400 space-y-2 list-none">
            <li><a href="#" target="_blank">挑戰規則說明</a></li>
            <li><a href="#" target="_blank">常見問題</a></li>
            <li><a href="#" target="_blank">挑戰者部落格</a></li>
            <li><a href="#" target="_blank">社群討論區</a></li>
          </ul>
        </div>
        <div>
          <h2 class="text-lg font-semibold text-slate-800 mb-5">COMPANY</h2>
          <ul class="text-base text-slate-400 space-y-2 list-none">
            <li><a href="#" target="_blank">關於我們</a></li>
            <li><a href="#" target="_blank">聯絡方式</a></li>
            <li><a href="#" target="_blank">隱私權政策</a></li>
            <li><a href="#" target="_blank">服務條款</a></li>
          </ul>
        </div>
      </div>
    </div>
    <p class="py-4 text-center text-xs md:text-sm text-gray-500">
      Copyright 2025 © Project 50. All Right Reserved.
    </p>
  </footer>
</template>

<script setup>
</script>
