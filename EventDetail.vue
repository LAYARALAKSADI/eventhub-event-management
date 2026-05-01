<template>
  <div class="event-detail" v-if="event">
    <div class="detail-container">
      <div class="detail-header">
        <h1>{{ event.title }}</h1>
        <div v-if="isOrganizer" class="organizer-badge">
          ⭐ You're the organizer
        </div>
      </div>
      
      <div class="detail-info">
        <div class="info-section">
          <h3>📝 Description</h3>
          <p>{{ event.description }}</p>
        </div>
        
        <div class="info-section">
          <h3>📍 Location</h3>
          <p>{{ event.location }}</p>
        </div>
        
        <div class="info-section">
          <h3>📅 Date & Time</h3>
          <p>{{ formatDate(event.date) }}</p>
        </div>
        
        <div class="info-section">
          <h3>👥 Attendees</h3>
          <p>{{ event.attendeeCount || 0 }} people attending</p>
          <div class="organizer-info">
            <strong>Organized by:</strong> {{ event.organizerName }}
          </div>
        </div>
      </div>
      
      <div class="detail-actions">
        <button 
          v-if="!isOrganizer && user && !hasRSVPed"
          @click="handleRSVP" 
          class="btn-rsvp-large"
        >
          📝 RSVP for this Event
        </button>
        <button 
          v-if="!isOrganizer && user && hasRSVPed"
          @click="handleCancelRSVP" 
          class="btn-cancel-large"
        >
          ❌ Cancel RSVP
        </button>
        <button 
          v-if="isOrganizer"
          @click="handleDelete" 
          class="btn-delete-large"
        >
          🗑️ Delete Event
        </button>
      </div>
    </div>
  </div>
  <div v-else class="loading">Loading event details...</div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useEventStore } from '../stores/eventStore';
import { auth } from '../firebase';

const route = useRoute();
const router = useRouter();
const eventStore = useEventStore();
const user = auth.currentUser;
const event = ref(null);

const isOrganizer = computed(() => {
  return user && event.value && event.value.organizerId === user.uid;
});

const hasRSVPed = computed(() => {
  return user && event.value && event.value.attendees?.includes(user.uid);
});

const formatDate = (timestamp) => {
  if (!timestamp) return 'Date TBD';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleString();
};

const handleRSVP = async () => {
  if (!user) {
    router.push('/login');
    return;
  }
  await eventStore.rsvpEvent(route.params.id, user.uid, user.displayName || user.email);
  loadEvent();
};

const handleCancelRSVP = async () => {
  await eventStore.cancelRSVP(route.params.id, user.uid);
  loadEvent();
};

const handleDelete = async () => {
  if (confirm('Are you sure you want to delete this event?')) {
    await eventStore.deleteEvent(route.params.id);
    router.push('/');
  }
};

const loadEvent = () => {
  event.value = eventStore.events.find(e => e.id === route.params.id);
};

onMounted(() => {
  loadEvent();
});
</script>

<style scoped>
.event-detail {
  min-height: calc(100vh - 70px);
  background: #f5f5f5;
  padding: 2rem;
}

.detail-container {
  max-width: 800px;
  margin: 0 auto;
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f0f0f0;
}

.detail-header h1 {
  color: #333;
  margin: 0;
}

.organizer-badge {
  background: gold;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.85rem;
}

.info-section {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e0e0e0;
}

.info-section h3 {
  color: #667eea;
  margin-bottom: 0.5rem;
}

.info-section p {
  color: #555;
  line-height: 1.6;
}

.organizer-info {
  margin-top: 1rem;
  padding: 0.5rem;
  background: #f0f0f0;
  border-radius: 6px;
}

.detail-actions {
  margin-top: 2rem;
  text-align: center;
}

.btn-rsvp-large, .btn-cancel-large, .btn-delete-large {
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.2s;
}

.btn-rsvp-large {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-cancel-large {
  background: #ff6b6b;
  color: white;
}

.btn-delete-large {
  background: #dc3545;
  color: white;
}

.btn-rsvp-large:hover,
.btn-cancel-large:hover,
.btn-delete-large:hover {
  transform: translateY(-2px);
}

.loading {
  text-align: center;
  padding: 3rem;
  font-size: 1.2rem;
  color: #666;
}
</style>