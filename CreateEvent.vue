<template>
  <form @submit.prevent="handleSubmit" class="create-event-form">
    <div class="form-group">
      <label>Event Title *</label>
      <input 
        v-model="eventData.title" 
        type="text" 
        required
        placeholder="Enter event title"
      >
    </div>

    <div class="form-group">
      <label>Description *</label>
      <textarea 
        v-model="eventData.description" 
        required
        rows="4"
        placeholder="Describe your event"
      ></textarea>
    </div>

    <div class="form-group">
      <label>Date & Time *</label>
      <input 
        v-model="eventData.date" 
        type="datetime-local" 
        required
      >
    </div>

    <div class="form-group">
      <label>Location *</label>
      <input 
        v-model="eventData.location" 
        type="text" 
        required
        placeholder="Venue or online link"
      >
    </div>

    <div class="form-group">
      <label>Capacity (optional)</label>
      <input 
        v-model="eventData.capacity" 
        type="number"
        placeholder="Maximum attendees"
      >
    </div>

    <button type="submit" class="btn-submit" :disabled="loading">
      {{ loading ? 'Creating...' : 'Create Event' }}
    </button>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useEventStore } from '../stores/eventStore';
import { useRouter } from 'vue-router';

const eventStore = useEventStore();
const router = useRouter();
const loading = ref(false);

const eventData = reactive({
  title: '',
  description: '',
  date: '',
  location: '',
  capacity: ''
});

const handleSubmit = async () => {
  loading.value = true;
  
  const result = await eventStore.createEvent({
    title: eventData.title,
    description: eventData.description,
    date: new Date(eventData.date),
    location: eventData.location,
    capacity: eventData.capacity || null
  });
  
  loading.value = false;
  
  if (result.success) {
    router.push('/');
  } else {
    alert('Error creating event: ' + result.error);
  }
};
</script>

<style scoped>
.create-event-form {
  max-width: 600px;
  margin: 0 auto;
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.btn-submit {
  width: 100%;
  padding: 0.75rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.2s;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>