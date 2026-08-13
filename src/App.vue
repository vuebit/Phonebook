<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useContactsStore } from './stores/contacts'

const store = useContactsStore()

// داده از localStorage یک‌بار در سطح ریشه‌ی اپ لود می‌شود،
// نه فقط داخل یک صفحه‌ی خاص. این‌طوری هر مسیری که کاربر
// اول وارد بشود (Dashboard, Contacts, ...) داده‌ی درست را می‌بیند
// و دیگر نیازی به رفرش دستی صفحه نیست.
onMounted(() => {
  store.init()
})
</script>