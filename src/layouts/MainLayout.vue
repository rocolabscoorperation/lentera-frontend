<script setup lang="ts">
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Menu, UserRound, X } from '@lucide/vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth/auth'
import { useParentStore } from '@/stores/profile/parent'
import { initials } from '@/utils/text'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const parent = useParentStore()
// Shown with the mock API on the development server; a normal build does not carry it.
const DemoBanner = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true'
  ? defineAsyncComponent(() => import('@/dev/DemoBanner.vue'))
  : null

// On a narrow screen the links sit in a menu that the button in the bar opens.
// It closes on a visit to another page and on Escape, which hands focus back to the button.
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
watch(() => route.fullPath, () => { menuOpen.value = false })
function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !menuOpen.value) return
  menuOpen.value = false
  menuButton.value?.focus()
}
onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))

const navItems = [
  { name: 'Beranda', to: '/', exact: true },
  { name: 'Anak', to: '/children' },
  { name: 'Asesmen', to: '/assessment' },
  // A result's school list belongs to the history as well.
  { name: 'Riwayat', to: '/results', also: ['/schools', '/assessment/history'] },
  { name: 'Panduan', to: '/panduan' },
]

const isActive = ({ to, exact, also = [] }: { to: string; exact?: boolean; also?: string[] }) => {
  if (exact) return route.path === to
  if (also.some((path) => route.path.startsWith(path))) return true
  // The history has its own entry, so it does not light up "Asesmen" too.
  return route.path.startsWith(to) && !navItems.some((item) => item.to !== to && item.also?.some((path) => route.path.startsWith(path)))
}

async function handleLogout() {
  menuOpen.value = false
  await auth.logout()
  router.push('/')
}

// The avatar shows the first letters of the first two words of the parent's name.
// Until a name is saved it shows a person icon, never part of the phone number.
watch(() => auth.isAuthenticated, (signedIn) => {
  if (signedIn && !parent.hasLoaded && !parent.isLoading) parent.fetchProfile().catch(() => {})
}, { immediate: true })
const userInitial = computed(() => auth.isAuthenticated ? initials(parent.profile?.name) : '')
</script>

<template>
  <div class="layout-main">
    <!-- Top navigation bar -->
    <header class="navbar">
      <div class="navbar-inner">
        <!-- Brand -->
        <RouterLink to="/" class="navbar-brand">
          <!-- An image, not the ✳ character: phones draw that character as a green emoji. -->
          <img class="navbar-brand-icon" src="/logo.svg" alt="" width="24" height="24" />
          <span class="navbar-brand-text">LENTERA</span>
        </RouterLink>

        <!-- Desktop nav links -->
        <nav v-if="auth.isAuthenticated" class="navbar-links" aria-label="Navigasi utama">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="navbar-link"
            :class="{ 'navbar-link--active': isActive(item) }"
            :aria-current="isActive(item) ? 'page' : undefined"
          >
            {{ item.name }}
          </RouterLink>
        </nav>
        <nav v-else class="navbar-links" aria-label="Navigasi utama">
          <RouterLink class="navbar-link" to="/panduan">Panduan</RouterLink>
          <RouterLink class="navbar-link" to="/contact">Kontak</RouterLink>
        </nav>

        <!-- Right side -->
        <div class="navbar-right navbar-right--wide">
          <RouterLink v-if="auth.isAuthenticated" to="/profile" class="navbar-avatar" aria-label="Profil saya">
            <template v-if="userInitial">{{ userInitial }}</template>
            <UserRound v-else class="size-4" aria-hidden="true" />
          </RouterLink>
          <button v-if="auth.isAuthenticated" class="navbar-logout" @click="handleLogout" aria-label="Keluar">
            Keluar
          </button>
          <RouterLink v-if="!auth.isAuthenticated" class="navbar-link" to="/login">Masuk</RouterLink>
          <RouterLink v-if="!auth.isAuthenticated" class="navbar-register" to="/register">Daftar</RouterLink>
        </div>

        <!-- Menu button, narrow screens only -->
        <button
          ref="menuButton"
          type="button"
          class="navbar-menu-button"
          :aria-expanded="menuOpen"
          aria-controls="menu-utama"
          :aria-label="menuOpen ? 'Tutup menu' : 'Buka menu'"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" class="size-5" aria-hidden="true" />
          <Menu v-else class="size-5" aria-hidden="true" />
        </button>
      </div>

      <!-- Menu, narrow screens only -->
      <Transition name="menu">
        <nav v-if="menuOpen" id="menu-utama" class="menu" aria-label="Menu utama">
          <template v-if="auth.isAuthenticated">
            <RouterLink
              v-for="item in navItems"
              :key="item.to"
              :to="item.to"
              class="menu-link"
              :class="{ 'menu-link--active': isActive(item) }"
              :aria-current="isActive(item) ? 'page' : undefined"
              @click="menuOpen = false"
            >
              {{ item.name }}
            </RouterLink>
            <div class="menu-account">
              <RouterLink to="/profile" class="menu-profile" @click="menuOpen = false">
                <span class="navbar-avatar" aria-hidden="true">
                  <template v-if="userInitial">{{ userInitial }}</template>
                  <UserRound v-else class="size-4" />
                </span>
                <span class="menu-profile-text">
                  <strong>{{ parent.profile?.name?.trim() || 'Profil saya' }}</strong>
                  <span>Lihat dan ubah profil</span>
                </span>
              </RouterLink>
              <button type="button" class="navbar-logout menu-logout" @click="handleLogout">Keluar</button>
            </div>
          </template>
          <template v-else>
            <RouterLink class="menu-link" to="/" @click="menuOpen = false">Beranda</RouterLink>
            <RouterLink class="menu-link" to="/panduan" @click="menuOpen = false">Panduan</RouterLink>
            <RouterLink class="menu-link" to="/contact" @click="menuOpen = false">Kontak</RouterLink>
            <div class="menu-account menu-account--guest">
              <RouterLink class="navbar-logout menu-logout" to="/login" @click="menuOpen = false">Masuk</RouterLink>
              <RouterLink class="navbar-register menu-register" to="/register" @click="menuOpen = false">Daftar</RouterLink>
            </div>
          </template>
        </nav>
      </Transition>
    </header>

    <!-- Page content -->
    <component :is="DemoBanner" v-if="DemoBanner" />

    <main class="main-content">
      <slot />
    </main>

    <footer class="site-footer">
      <span>LENTERA · Sistem pendukung keputusan jalur pendidikan · <span class="maker">oleh <span class="wordmark">roco<span class="wordmark-dot">.</span>labs</span></span></span>
      <div><RouterLink to="/panduan">Panduan</RouterLink><RouterLink to="/contact">Kontak</RouterLink></div>
    </footer>

  </div>
</template>

<style scoped>
.layout-main {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  padding-bottom: 0;
}

/* ── Top navbar ── */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  height: var(--nav-height);
}

.navbar-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 1rem;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  flex-shrink: 0;
}

.navbar-brand-icon {
  width: 1.5rem;
  height: 1.5rem;
}

.navbar-brand-text {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-primary);
  letter-spacing: -0.02em;
}

.navbar-links {
  display: none;
  gap: 0.25rem;
  flex: 1;
}

.navbar-link {
  padding: 0.375rem 0.75rem;
  border-radius: var(--radius-sm);
  font-size: 0.9375rem;
  color: var(--color-text-2);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.15s, background-color 0.15s;
}

.navbar-link:hover {
  color: var(--color-primary);
  background: var(--color-primary-light);
  text-decoration: none;
}

.navbar-link--active {
  color: var(--color-primary);
  background: var(--color-primary-light);
  font-weight: 600;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-left: auto;
}

.navbar-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-weight: 700;
  font-size: 0.8125rem;
  letter-spacing: 0.02em;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  flex-shrink: 0;
}

.navbar-logout {
  background: none;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.375rem 0.875rem;
  font-size: 0.875rem;
  color: var(--color-muted);
  cursor: pointer;
  transition: all 0.15s;
}

.navbar-logout:hover {
  border-color: var(--color-danger);
  color: var(--color-danger);
}
.navbar-register {
  color: #fff;
  background: var(--color-primary);
  border-radius: var(--radius-sm);
  padding: 0.45rem 0.8rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
}
.navbar-register:hover { background: var(--color-primary-hover); text-decoration: none; }

/* ── Main content ── */
.main-content {
  flex: 1;
  width: 100%;
}
.site-footer {
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  padding: 1.5rem 1rem;
  border-top: 1px solid var(--color-border);
  color: var(--color-muted);
  font-size: 0.8125rem;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}
.site-footer div { display: flex; gap: 1rem; }
.site-footer a { color: var(--color-text-2); }

/* ── Menu (narrow screens only) ── */
.navbar-right--wide { display: none; }

.navbar-menu-button {
  margin-left: auto;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--color-border-2);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
}

.menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  max-height: calc(100dvh - var(--nav-height));
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  padding: 0.5rem 1rem 1rem;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.menu-link {
  display: flex;
  align-items: center;
  min-height: 48px;
  padding: 0 0.75rem;
  border-radius: var(--radius-sm);
  color: var(--color-text-2);
  font-weight: 500;
  text-decoration: none;
}
.menu-link--active { color: var(--color-primary); background: var(--color-primary-light); font-weight: 650; }

.menu-account {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--color-border);
}
.menu-profile { flex: 1; min-width: 0; display: flex; align-items: center; gap: 0.75rem; min-height: 48px; padding: 0 0.75rem; text-decoration: none; color: var(--color-text); }
.menu-profile-text { display: grid; min-width: 0; line-height: 1.35; }
.menu-profile-text strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 650; }
.menu-profile-text span { font-size: 0.8125rem; color: var(--color-muted); }
.menu-logout, .menu-register { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; text-decoration: none; }
.menu-account--guest > * { flex: 1; }

.menu-enter-active, .menu-leave-active { transition: opacity 0.18s ease, transform 0.18s ease; }
.menu-enter-from, .menu-leave-to { opacity: 0; transform: translateY(-6px); }
@media (prefers-reduced-motion: reduce) {
  .menu-enter-active, .menu-leave-active { transition: none; }
}

/* ── Desktop breakpoint ── */
@media (min-width: 768px) {
  .navbar-links { display: flex; }
  .navbar-right--wide { display: flex; }
  .navbar-menu-button, .menu { display: none; }
}
</style>
