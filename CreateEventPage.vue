<template>
  <div class="create-page">
    <div class="container">
      <h1>Create New Event</h1>
      <CreateEvent />
    </div>
  </div>
</template>

<script setup>
import CreateEvent from '../components/CreateEvent.vue';
</script>

<style scoped>
.create-page {
  min-height: calc(100vh - 70px);
  background: #f5f5f5;
  padding: 2rem;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

.container h1 {
  text-align: center;
  color: #333;
  margin-bottom: 2rem;
}
</style>