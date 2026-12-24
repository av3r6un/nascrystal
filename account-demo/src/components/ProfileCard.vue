<script setup lang="ts">
import { computed, ref } from 'vue';
import BulletPlate from '../../../app/components/BulletPlate.vue';
import { session } from '../demo/auth';
import { account } from '../account';
import ProfileForms from './ProfileForms.vue';

const mode = ref<'profile' | 'password'>();
const profile = computed(() => account.value.profile);
const initials = computed(() => profile.value.name.split(/\s+/).slice(0, 2).map(s => s[0]).join('').toUpperCase());
</script>

<template>
  <section class="profile" aria-label="Профиль">
    <div class="identity">
      <div class="avatar" aria-hidden="true">{{ initials }}</div>
      <h2>{{ profile.name }}</h2>
    </div>
    <div class="contacts">
      <BulletPlate icon="user" title="Логин">{{ session }}</BulletPlate>
      <BulletPlate icon="phone-big" title="Телефон">{{ profile.phone }}</BulletPlate>
      <BulletPlate icon="email-big" title="Электронная почта">{{ profile.email }}</BulletPlate>
      <BulletPlate icon="telegram" title="Telegram / MAX">{{ profile.messenger || 'Не указан' }}</BulletPlate>
    </div>
    <div class="profile-actions">
      <button class="btn btn_submit" @click="mode = 'profile'">Редактировать данные</button>
      <button class="btn btn_add" @click="mode = 'password'">Изменить пароль</button>
    </div>
    <ProfileForms v-if="mode" :mode="mode" @close="mode = undefined" />
  </section>
</template>

<style lang="scss" scoped>
.profile { display: grid; grid-template-columns: minmax(270px, 1fr) 2fr; gap: 20px 48px; }
.identity { display: flex; align-items: center; gap: 16px; }
.avatar {
  display: grid;
  place-items: center;
  width: 72px;
  flex: none;
  aspect-ratio: 1;
  background: $pinky;
  color: $yellow-brown;
  border-radius: 50%;
  font: bold 32px $title-font;
}
.contacts { grid-area: 1 / 2 / 3; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.contacts :deep(.plate_text) { overflow-wrap: anywhere; }
.contacts :deep(.plate_wrapper) { height: 100%; }
.contacts :deep(.plate_info) { min-width: 0; }
.profile-actions { display: grid; gap: 12px; }
@media (max-width: 940px) {
  .profile { grid-template-columns: 1fr; gap: 20px; }
  .contacts { grid-area: auto; }
  .profile-actions { display: flex; align-items: center; }
  .btn_submit { width: auto; padding: 0 24px; }
}
@media (max-width: 600px) {
  .contacts { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .profile-actions { display: grid; }
  .btn_submit { padding: 0 8px; }
}
</style>
