<template>
  <q-page padding>
    <h1>BrojPage</h1>

    <div class="q-pa-md row items-start q-gutter-md">
  <q-card class="my-card">
    <q-card-section>
      {{ broj }}
    </q-card-section>
  </q-card>
  </div>

   <div class="q-pa-md q-gutter-sm">
  <q-btn color="white" text-color="black" label="Prikaži"
  @click="prikazi" />
  </div>
  </q-page>

</template>

<script setup>
import { ref } from 'vue';
const broj=ref(0)

function prikazi() {
broj.value += 1;
}

</script>
