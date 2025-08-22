<template>
  <HideFromGuest>
    <section class="w-full max-w-5xl px-4 py-6 mx-auto">
      <div
        class="flex flex-col md:flex-row items-center justify-between mb-8 gap-4"
      >
        <div class="flex-1 text-left">
          <h2 class="text-3xl font-bold text-teal-700 mb-2">設定</h2>
          <p class="text-base text-slate-400">
            在這裡管理你的帳號設定和個人資訊。
          </p>
        </div>
      </div>
      <div class="flex gap-8">
        <!-- 左側分頁選單 -->
        <aside class="w-64">
          <nav class="bg-white rounded-lg shadow p-6">
            <ul class="space-y-2">
              <li>
                <button
                  :class="tab === 'account' ? activeTab : tabBtn"
                  @click="tab = 'account'"
                >
                  個人資料修改
                </button>
              </li>
              <li>
                <button
                  :class="tab === 'password' ? activeTab : tabBtn"
                  @click="tab = 'password'"
                >
                  密碼變更
                </button>
              </li>
              <li>
                <button
                  :class="tab === 'notifications' ? activeTab : tabBtn"
                  @click="tab = 'notifications'"
                >
                  通知設定
                </button>
              </li>
            </ul>
          </nav>
        </aside>

        <!-- 右側內容區塊 -->
        <main class="flex-1">
          <div v-if="tab === 'account'" class="bg-white rounded-lg shadow p-8">
            <h2 class="text-xl font-semibold mb-6">Account Information</h2>
            <div class="flex items-center gap-6 mb-6">
              <img
                :src="profile.avatar"
                alt="avatar"
                class="w-16 h-16 rounded-full object-cover border"
              />
              <div class="flex gap-2">
                <button
                  class="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
                >
                  Upload
                </button>
                <button
                  class="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label class="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  v-model="profile.name"
                  class="w-full border px-3 py-2 rounded focus:ring focus:border-blue-300"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1"
                  >Display name</label
                >
                <input
                  type="text"
                  v-model="profile.displayName"
                  class="w-full border px-3 py-2 rounded focus:ring focus:border-blue-300"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  v-model="profile.email"
                  class="w-full border px-3 py-2 rounded focus:ring focus:border-blue-300"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Phone</label>
                <input
                  type="text"
                  v-model="profile.phone"
                  class="w-full border px-3 py-2 rounded focus:ring focus:border-blue-300"
                />
              </div>
            </div>
            <!-- 系統亮色系暗色系設定 -->
            <div class="mb-6">
              <label class="block text-sm font-medium mb-2"
                >Profile Visibility</label
              >
              <div class="flex gap-6">
                <label class="flex items-center gap-2">
                  <input
                    type="radio"
                    value="public"
                    v-model="profile.profileVisibility"
                  />
                  <span>Public</span>
                </label>
                <label class="flex items-center gap-2">
                  <input
                    type="radio"
                    value="private"
                    v-model="profile.profileVisibility"
                  />
                  <span>Private</span>
                </label>
              </div>
              <p class="text-xs text-gray-500 mt-1">
                Making your profile public means anyone can see your name and
                profile picture
              </p>
            </div>

            <div class="mb-6">
              <label class="block text-sm font-medium mb-2"
                >Contact Info Visibility</label
              >
              <div class="flex gap-6">
                <label class="flex items-center gap-2">
                  <input
                    type="radio"
                    value="public"
                    v-model="profile.contactVisibility"
                  />
                  <span>Public</span>
                </label>
                <label class="flex items-center gap-2">
                  <input
                    type="radio"
                    value="private"
                    v-model="profile.contactVisibility"
                  />
                  <span>Private</span>
                </label>
              </div>
              <p class="text-xs text-gray-500 mt-1">
                Making your contact info public means anyone can see your email
                and phone number
              </p>
            </div>
            <div class="flex items-center justify-between mt-8">
              <button
                class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
              >
                Save Changes
              </button>
              <button
                class="px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 font-medium"
              >
                Remove Account
              </button>
            </div>
          </div>
          <div
            v-else-if="tab === 'password'"
            class="bg-white rounded-lg shadow p-8"
          >
            <h2 class="text-xl font-semibold mb-6">Change Password</h2>
            <!-- 密碼變更內容可後續補充 -->
            <p class="text-gray-500">此分頁尚未完成。</p>
          </div>
          <div
            v-else-if="tab === 'notifications'"
            class="bg-white rounded-lg shadow p-8"
          >
            <h2 class="text-xl font-semibold mb-6">Notifications</h2>
            <!-- 通知設定內容可後續補充 -->
            <p class="text-gray-500">此分頁尚未完成。</p>
          </div>
        </main>
      </div>
    </section>
  </HideFromGuest>
</template>

<script setup>
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";

const tab = ref("account");
const activeTab =
  "w-full text-left px-4 py-2 rounded bg-blue-50 text-blue-700 font-semibold shadow";
const tabBtn =
  "w-full text-left px-4 py-2 rounded hover:bg-gray-100 text-gray-700 font-medium";

const auth = useAuthStore();
const profile = ref({
  avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  name: auth.user?.name || "",
  displayName: auth.user?.name || "",
  email: auth.user?.email || "",
  phone: "",
  profileVisibility: "public",
  contactVisibility: "public",
});
</script>
