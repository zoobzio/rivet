<script lang="ts">
import { Body } from "#components";
import { useHead, useLocale, useNuxtApp } from "#imports";
</script>

<script setup lang="ts">
const { $t } = useNuxtApp();
const { locale } = useLocale();

useHead(() => ({
  htmlAttrs: { lang: locale.value },
  title: $t.site.name(),
  meta: [{ name: "description", content: $t.site.description() }],
}));
</script>

<template>
  <Body>
    <main>
      <slot />
    </main>
  </Body>
</template>
