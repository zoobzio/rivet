<script lang="ts">
import { useNuxtApp } from "#imports";
</script>

<script setup lang="ts">
const { $t } = useNuxtApp();
</script>

<template>
  <h1>{{ $t.site.name() }}</h1>
</template>
