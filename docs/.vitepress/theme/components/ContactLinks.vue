<script setup>
import { useId } from 'vue'
import { useData } from 'vitepress'
import { TkMessage } from 'vitepress-theme-teek'
import { data as icons } from '../contactIcons.data.js'

const { theme } = useData()
const id = useId()
const whatsapp = '+86 18923905677'
const email = 'zcqzbq@outlook.com'
const contacts = [
  { name: '微信', icon: 'wechat', value: 'bq18923905677' },
  { name: 'WhatsApp', icon: 'whatsapp', value: whatsapp, href: 'https://wa.me/' + whatsapp.replace(/\D/g, '') },
  { name: 'QQ', icon: 'qq', value: '3632429866' },
  { name: '邮箱', icon: 'email', value: email, href: 'mailto:' + email },
]

async function copyContact(contact) {
  try {
    await navigator.clipboard.writeText(contact.value)
    TkMessage.success(contact.name + '已复制')
  } catch {
    TkMessage.warning('无法自动复制，请选中联系方式手动复制')
  }
}
</script>

<template>
  <nav class="social" aria-label="社交主页和联系方式">
    <a v-for="item in theme.social" :key="item.link" class="social-icon" :href="item.link" :aria-label="item.name" :title="item.name" target="_blank" rel="noopener noreferrer">
      <svg v-if="icons[item.name.toLowerCase()]" viewBox="0 0 24 24" aria-hidden="true" v-html="icons[item.name.toLowerCase()]"></svg>
      <TkIcon v-else :icon="item.icon" size="22px" aria-hidden="true" />
    </a>
    <template v-for="contact in contacts" :key="contact.icon">
      <button type="button" class="social-icon" :popovertarget="id + '-' + contact.icon" :aria-label="contact.name" :title="contact.name">
        <svg v-if="contact.icon === 'email'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="m3 6 9 7 9-7" />
        </svg>
        <svg v-else viewBox="0 0 24 24" aria-hidden="true" v-html="icons[contact.icon]"></svg>
      </button>
      <div popover="auto" :id="id + '-' + contact.icon" class="contact" :aria-label="contact.name">
        <strong>{{ contact.name }}</strong>
        <div class="contact-detail">
          <a v-if="contact.href" :href="contact.href" :target="contact.href.startsWith('https') ? '_blank' : undefined" rel="noopener noreferrer">{{ contact.value }}</a>
          <span v-else>{{ contact.value }}</span>
          <button type="button" :aria-label="'复制' + contact.name" @click="copyContact(contact)">复制</button>
        </div>
      </div>
    </template>
  </nav>
</template>

<style scoped>
.social {
  display: flex;
  gap: clamp(0px, 5vw - 20px, 12px);
  align-items: center;
}

.social-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
}

.social-icon svg {
  width: 22px;
  height: 22px;
}

.social-icon:hover, .social-icon:has(+ :popover-open) {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.contact {
  text-align: left;
  position: fixed;
  margin: auto;
  inset: 0;
  width: min(286px, 100vw - 24px);
  padding: 16px 18px 10px;
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  border: 1px solid var(--bq-glass-border-outer);
  border-radius: var(--bq-radius-md);
  box-shadow: var(--bq-glass-shadow);
}

@supports (top: anchor(top)) and (position-anchor: auto) {
  .contact {
    position-anchor: auto;
    margin: 0;
    inset: auto;
    bottom: calc(anchor(top) + 8px);
    left: clamp(12px, anchor(center) - 143px, 100vw - 298px);
    position-try-fallbacks: flip-block;
  }
}

.contact-detail {
  display: flex;
  align-items: center;
  justify-content: space-between;
  overflow-wrap: anywhere;
  font-size: 15px;
}

.contact-detail a {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.contact-detail button {
  flex: none;
  min-width: 44px;
  min-height: 40px;
  color: var(--vp-c-brand-1);
  font-size: 14px;
  font-weight: 600;
}

.contact-detail button:hover {
  text-decoration: underline;
}

a:hover {
  color: var(--vp-c-brand-2);
}

a:focus-visible, button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}
</style>
