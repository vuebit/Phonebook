<!-- components/Alert.vue -->
<template>
  <Transition
    enter-active-class="animate__animated animate__fadeInDown"
    leave-active-class="animate__animated animate__fadeOutUp"
  >
    <div
      v-if="show"
      class="alert-wrapper"
      :class="[
        `alert-${variant}`,
        { 'alert-dismissible': dismissible }
      ]"
      role="alert"
    >
      <!-- آیکون -->
      <div class="alert-icon">
        <i :class="iconClass"></i>
      </div>

      <!-- محتوا -->
      <div class="alert-content">
        <h6 v-if="title" class="alert-title">{{ title }}</h6>
        <p class="alert-message">{{ message }}</p>
        
        <!-- محتوای اضافی (اسلات) -->
        <slot></slot>
      </div>

      <!-- دکمه بستن -->
      <button
        v-if="dismissible"
        type="button"
        class="btn-close"
        @click="closeAlert"
        aria-label="بستن"
      ></button>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

// Props
const props = defineProps({
  // نوع alert: success, error, warning, info, primary, dark, light
  variant: {
    type: String,
    default: 'info',
    validator: (value) => {
      return ['success', 'error', 'warning', 'info', 'primary', 'dark', 'light'].includes(value)
    }
  },
  // عنوان
  title: {
    type: String,
    default: ''
  },
  // پیام
  message: {
    type: String,
    default: ''
  },
  // قابلیت بسته شدن
  dismissible: {
    type: Boolean,
    default: true
  },
  // زمان خودکار بسته شدن (میلی‌ثانیه) - 0 یعنی غیرفعال
  autoClose: {
    type: Number,
    default: 0
  },
  // کنترل نمایش از بیرون
  modelValue: {
    type: Boolean,
    default: true
  }
})

// Emits
const emit = defineEmits(['update:modelValue', 'close'])

// State
const show = ref(props.modelValue)
let autoCloseTimer = null

// محاسبه آیکون بر اساس نوع
const iconClass = computed(() => {
  const icons = {
    success: 'bi bi-check-circle-fill',
    error: 'bi bi-x-circle-fill',
    warning: 'bi bi-exclamation-triangle-fill',
    info: 'bi bi-info-circle-fill',
    primary: 'bi bi-info-circle-fill',
    dark: 'bi bi-info-circle-fill',
    light: 'bi bi-info-circle-fill'
  }
  return icons[props.variant] || icons.info
})

// بستن alert
const closeAlert = () => {
  show.value = false
  emit('update:modelValue', false)
  emit('close')
  clearTimeout(autoCloseTimer)
}

// واچ برای تغییر modelValue از بیرون
watch(() => props.modelValue, (newVal) => {
  show.value = newVal
  if (newVal) {
    startAutoClose()
  }
})

// شروع تایمر خودکار
const startAutoClose = () => {
  clearTimeout(autoCloseTimer)
  if (props.autoClose > 0 && show.value) {
    autoCloseTimer = setTimeout(() => {
      closeAlert()
    }, props.autoClose)
  }
}

// Lifecycle
watch(show, (newVal) => {
  if (newVal) {
    startAutoClose()
  }
}, { immediate: true })
</script>

<style scoped>
.alert-wrapper {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 20px;
  border-radius: 12px;
  margin-bottom: 16px;
  position: relative;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  animation-duration: 0.5s;
}

.alert-icon {
  flex-shrink: 0;
  font-size: 1.5rem;
  line-height: 1;
  margin-top: 2px;
}

.alert-content {
  flex: 1;
  min-width: 0;
}

.alert-title {
  font-weight: 600;
  margin-bottom: 4px;
  font-size: 1rem;
}

.alert-message {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.5;
}

.btn-close {
  flex-shrink: 0;
  background: transparent;
  border: none;
  font-size: 1.2rem;
  padding: 4px 8px;
  cursor: pointer;
  opacity: 0.6;
  transition: all 0.2s;
  margin-top: -4px;
  margin-right: -4px;
}

.btn-close:hover {
  opacity: 1;
  transform: rotate(90deg);
}

/* Variants */
.alert-success {
  background: #d4edda;
  color: #155724;
  border-right: 4px solid #28a745;
}
.alert-success .alert-icon { color: #28a745; }
.alert-success .btn-close { color: #155724; }

.alert-error {
  background: #f8d7da;
  color: #721c24;
  border-right: 4px solid #dc3545;
}
.alert-error .alert-icon { color: #dc3545; }
.alert-error .btn-close { color: #721c24; }

.alert-warning {
  background: #fff3cd;
  color: #856404;
  border-right: 4px solid #ffc107;
}
.alert-warning .alert-icon { color: #ffc107; }
.alert-warning .btn-close { color: #856404; }

.alert-info {
  background: #d1ecf1;
  color: #0c5460;
  border-right: 4px solid #17a2b8;
}
.alert-info .alert-icon { color: #17a2b8; }
.alert-info .btn-close { color: #0c5460; }

.alert-primary {
  background: #cfe2ff;
  color: #084298;
  border-right: 4px solid #0d6efd;
}
.alert-primary .alert-icon { color: #0d6efd; }
.alert-primary .btn-close { color: #084298; }

.alert-dark {
  background: #2d2d2d;
  color: #f8f9fa;
  border-right: 4px solid #6c757d;
}
.alert-dark .alert-icon { color: #6c757d; }
.alert-dark .btn-close { color: #f8f9fa; }

.alert-light {
  background: #f8f9fa;
  color: #1a1a1a;
  border-right: 4px solid #dee2e6;
}
.alert-light .alert-icon { color: #6c757d; }
.alert-light .btn-close { color: #1a1a1a; }

/* Responsive */
@media (max-width: 576px) {
  .alert-wrapper {
    flex-wrap: wrap;
    padding: 12px 16px;
  }
  .alert-icon {
    font-size: 1.2rem;
  }
  .alert-title {
    font-size: 0.95rem;
  }
  .alert-message {
    font-size: 0.9rem;
  }
}
</style>