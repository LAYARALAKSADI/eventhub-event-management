<template>
  <div class="event-card" :class="{ 'organizer-card': isOrganizer }">
    <div class="card-badge" v-if="isOrganizer">
      <span>⭐ Your Event</span>
    </div>
    <div class="card-badge hot" v-else-if="event.attendeeCount > 10">
      <span>🔥 Hot</span>
    </div>
    
    <div class="card-image" :style="{ backgroundImage: 'url(' + getEventImage() + ')' }">
      <div class="image-overlay"></div>
      <div class="event-category">{{ getCategory() }}</div>
    </div>
    
    <div class="card-content">
      <div class="event-header">
        <h3>{{ event.title }}</h3>
        <div v-if="isOrganizer" class="delete-btn" @click="handleDelete" title="Delete Event">
          🗑️
        </div>
      </div>
      
      <p class="description">{{ truncateText(event.description, 80) }}</p>
      
      <div class="event-details">
        <div class="detail">
          <span class="emoji">📅</span>
          <span>{{ formatDate(event.date) }}</span>
        </div>
        <div class="detail">
          <span class="emoji">📍</span>
          <span>{{ truncateText(event.location, 25) }}</span>
        </div>
        <div class="detail attendees">
          <span class="emoji">👥</span>
          <span>{{ event.attendeeCount || 0 }} / {{ event.capacity || '∞' }}</span>
        </div>
      </div>

      <div class="event-actions">
        <button 
          v-if="!isOrganizer && user && !hasRSVPed"
          @click="handleRSVP" 
          class="btn-rsvp"
        >
          ✨ RSVP Now
        </button>
        <button 
          v-if="!isOrganizer && user && hasRSVPed"
          @click="handleCancelRSVP" 
          class="btn-cancel"
        >
          ❌ Cancel
        </button>
        <router-link :to="`/event/${event.id}`" class="btn-view">
          Details →
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useEventStore } from '../stores/eventStore';
import { auth } from '../firebase';

const props = defineProps({
  event: Object
});

const eventStore = useEventStore();
const user = auth.currentUser;

const eventImages = [
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1515187029135-8eea2f5f06be?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1528605105345-5344ea20e269?w=400&h=200&fit=crop'
];

const getEventImage = () => {
  const index = (props.event.id?.charCodeAt(0) || 0) % eventImages.length;
  return eventImages[index];
};

const getCategory = () => {
  const title = props.event.title?.toLowerCase() || '';
  if (title.includes('tech') || title.includes('code')) return '💻 Technology';
  if (title.includes('music') || title.includes('festival')) return '🎵 Music';
  if (title.includes('yoga') || title.includes('wellness')) return '🧘 Wellness';
  if (title.includes('food') || title.includes('cooking')) return '🍳 Food';
  if (title.includes('art')) return '🎨 Art';
  return '🎉 Event';
};

const isOrganizer = computed(() => {
  return user && props.event.organizerId === user.uid;
});

const hasRSVPed = computed(() => {
  return user && props.event.attendees?.includes(user.uid);
});

const truncateText = (text, length) => {
  if (!text) return '';
  return text.length > length ? text.substring(0, length) + '...' : text;
};

const formatDate = (timestamp) => {
  if (!timestamp) return 'Date TBD';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString('en-US', { 
    month: 'short',
    day: 'numeric'
  });
};

const handleRSVP = async () => {
  await eventStore.rsvpEvent(
    props.event.id, 
    user.uid,
    user.displayName || user.email
  );
};

const handleCancelRSVP = async () => {
  await eventStore.cancelRSVP(props.event.id, user.uid);
};

const handleDelete = async () => {
  if (confirm('Are you sure you want to delete this event?')) {
    await eventStore.deleteEvent(props.event.id);
  }
};
</script>

<style scoped>
.event-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  position: relative;
}

.event-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.organizer-card {
  border: 2px solid gold;
}

.card-image {
  height: 160px;
  background-size: cover;
  background-position: center;
  position: relative;
}

.image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);
}

.event-category {
  position: absolute;
  bottom: 10px;
  left: 15px;
  color: white;
  font-size: 0.8rem;
  font-weight: 500;
  z-index: 1;
}

.card-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
}

.card-badge span {
  background: rgba(0,0,0,0.7);
  backdrop-filter: blur(5px);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: bold;
}

.card-badge.hot span {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.card-content {
  padding: 1rem;
}

.event-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.event-header h3 {
  font-size: 1.1rem;
  margin: 0;
  color: #333;
}

.delete-btn {
  cursor: pointer;
  font-size: 1rem;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.delete-btn:hover {
  opacity: 1;
}

.description {
  color: #666;
  font-size: 0.85rem;
  margin-bottom: 0.75rem;
  line-height: 1.4;
}

.event-details {
  margin-bottom: 1rem;
}

.detail {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: #666;
  margin-bottom: 0.3rem;
}

.event-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.btn-rsvp, .btn-cancel, .btn-view {
  flex: 1;
  padding: 0.4rem;
  font-size: 0.8rem;
  border-radius: 8px;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.btn-rsvp {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-cancel {
  background: #ff6b6b;
  color: white;
}

.btn-view {
  background: #f5f5f5;
  color: #667eea;
  border: 1px solid #e0e0e0;
}

.btn-rsvp:hover, .btn-cancel:hover, .btn-view:hover {
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .card-image {
    height: 140px;
  }
}
</style>