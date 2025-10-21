<template>
  <div class="min-h-screen flex flex-col">
    <header class="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center space-x-8">
            <router-link to="/" class="text-2xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-purple-600">
              ShopHub
            </router-link>
            
            <div class="hidden md:flex space-x-6">
              <router-link to="/" class="text-gray-700 hover:text-primary-600 font-medium transition-colors">Home</router-link>
              <router-link to="/products" class="text-gray-700 hover:text-primary-600 font-medium transition-colors">Products</router-link>
              <div class="relative group">
                <button class="text-gray-700 hover:text-primary-600 font-medium transition-colors flex items-center">
                  Categories
                  <svg class="w-4 h-4 ml-1 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>
                <div class="absolute hidden group-hover:block bg-white shadow-xl rounded-xl mt-0 py-3 w-64 border border-gray-100">
                  <router-link 
                    v-for="category in categories" 
                    :key="category.id" 
                    :to="`/products?category=${category.id}`"
                    class="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-primary-50 hover:to-purple-50 hover:text-primary-600 transition-all group/item"
                  >
                    <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-50 to-purple-50 flex items-center justify-center group-hover/item:from-primary-100 group-hover/item:to-purple-100 transition-all">
                      <component :is="category.iconComponent" class="w-5 h-5 text-primary-600" />
                    </div>
                    <span class="font-medium">{{ category.name }}</span>
                  </router-link>
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <div class="relative">
              <input 
                type="search" 
                placeholder="Search products..." 
                class="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-200 bg-white"
                v-model="searchQuery"
                @keyup.enter="searchProducts"
              />
              <svg class="w-5 h-5 absolute left-3 top-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>

            <router-link to="/wishlist" class="relative p-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition-all group">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </router-link>

            <router-link to="/cart" class="relative p-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition-all group">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              <span v-if="cartStore.totalItems > 0" class="absolute -top-1 -right-1 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold shadow-lg">
                {{ cartStore.totalItems }}
              </span>
            </router-link>

            <div v-if="authStore.isAuthenticated" class="relative group">
              <button class="flex items-center space-x-2 p-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition-all">
                <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-bold">
                  {{ authStore.user?.name?.[0] || 'U' }}
                </div>
              </button>
              <div class="absolute right-0 hidden group-hover:block bg-white shadow-xl rounded-xl mt-0 py-2 w-56 border border-gray-100">
                <div class="px-4 py-3 border-b border-gray-100">
                  <p class="text-sm font-semibold text-gray-900">{{ authStore.user?.name || 'User' }}</p>
                  <p class="text-xs text-gray-500">{{ authStore.user?.email || '' }}</p>
                </div>
                <router-link to="/account" class="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gradient-to-r hover:from-primary-50 hover:to-purple-50 hover:text-primary-600 transition-all">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                  My Account
                </router-link>
                <router-link to="/orders" class="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gradient-to-r hover:from-primary-50 hover:to-purple-50 hover:text-primary-600 transition-all">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                  </svg>
                  My Orders
                </router-link>
                <router-link to="/wishlist" class="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gradient-to-r hover:from-primary-50 hover:to-purple-50 hover:text-primary-600 transition-all">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                  Wishlist
                </router-link>
                <router-link v-if="authStore.isAdmin" to="/admin" class="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gradient-to-r hover:from-primary-50 hover:to-purple-50 hover:text-primary-600 transition-all">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                  </svg>
                  Admin Panel
                </router-link>
                <div class="border-t border-gray-100 mt-2 pt-2">
                  <button @click="logout" class="flex items-center gap-3 w-full px-4 py-2 text-red-600 hover:bg-red-50 transition-all">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                    </svg>
                    Logout
                  </button>
                </div>
              </div>
            </div>
            <router-link v-else to="/login" class="btn-primary">Login</router-link>
          </div>
        </div>
      </nav>
    </header>

    <main class="flex-1">
      <router-view />
    </main>

 <Footer/>

    <ChatBot />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useProductStore } from '@/stores/products'
import ChatBot from '@/components/ChatBot.vue'
import Footer from '@/components/Footer.vue'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()
const productStore = useProductStore()

const searchQuery = ref('')
const categories = productStore.categories

function searchProducts() {
  if (searchQuery.value.trim()) {
    router.push({ path: '/products', query: { search: searchQuery.value } })
  }
}

function logout() {
  authStore.logout()
  router.push('/')
}
</script>
