<template>
  <div class="home fade-in">
    <!-- Hero Section with Background Image -->
    <div class="hero-section" :style="{ backgroundImage: 'url(' + heroBackground + ')' }">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1 class="hero-title animate-title">
          Discover Amazing<br>
          <span class="gradient-text">Events & Experiences</span>
        </h1>
        <p class="hero-subtitle animate-subtitle">
          Connect with like-minded people, discover new opportunities,<br>
          and create unforgettable memories
        </p>
        <div class="hero-buttons animate-buttons">
          <router-link v-if="user" to="/create" class="btn-primary">
            ✨ Create Your Event
          </router-link>
          <router-link v-else to="/login" class="btn-primary">
            🚀 Get Started
          </router-link>
          <button class="btn-secondary" @click="scrollToEvents">
            📅 Browse Events
          </button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat">
          <div class="stat-number">{{ totalEvents }}+</div>
          <div class="stat-label">Events</div>
        </div>
        <div class="stat">
          <div class="stat-number">{{ totalAttendees }}+</div>
          <div class="stat-label">Attendees</div>
        </div>
        <div class="stat">
          <div class="stat-number">24/7</div>
          <div class="stat-label">Support</div>
        </div>
      </div>
    </div>

    <!-- Compact Search Section -->
    <div class="search-section">
      <div class="search-container">
        <div class="search-wrapper">
          <span class="search-icon">🔍</span>
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Search events..."
            class="search-input"
          >
          <select v-model="sortBy" class="sort-select">
            <option value="date">📅 Date</option>
            <option value="popular">Popular</option>
            <option value="recent"> Recent</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Events Section -->
    <div class="events-section" ref="eventsSection">
      <div class="section-header">
        <h2>Upcoming Events</h2>
        <p>Find your next adventure</p>
      </div>

      <div v-if="!eventStore.loading" class="events-grid">
        <EventCard 
          v-for="event in filteredEvents" 
          :key="event.id"
          :event="event"
        />
      </div>

      <div v-if="eventStore.loading" class="loading-container">
        <div class="spinner"></div>
        <p>Loading amazing events...</p>
      </div>
      
      <div v-if="!eventStore.loading && filteredEvents.length === 0" class="no-events">
        <div class="no-events-icon">🎉</div>
        <h3>No Events Found</h3>
        <p>Be the first to create an event and start the celebration!</p>
        <router-link v-if="user" to="/create" class="btn-create-first">
          Create First Event
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useEventStore } from '../stores/eventStore';
import EventCard from '../components/EventCard.vue';
import { auth } from '../firebase';

const eventStore = useEventStore();
const user = auth.currentUser;
const searchQuery = ref('');
const sortBy = ref('date');
const eventsSection = ref(null);
const heroBackground = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&h=600&fit=crop';

const totalEvents = computed(() => eventStore.events.length);
const totalAttendees = computed(() => {
  return eventStore.events.reduce((sum, event) => sum + (event.attendeeCount || 0), 0);
});

const filteredEvents = computed(() => {
  let events = [...eventStore.events];
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    events = events.filter(event => 
      event.title.toLowerCase().includes(query) ||
      event.location.toLowerCase().includes(query) ||
      event.description.toLowerCase().includes(query)
    );
  }
  
  if (sortBy.value === 'date') {
    events.sort((a, b) => new Date(a.date) - new Date(b.date));
  } else if (sortBy.value === 'popular') {
    events.sort((a, b) => (b.attendeeCount || 0) - (a.attendeeCount || 0));
  } else if (sortBy.value === 'recent') {
    events.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  
  return events;
});

const scrollToEvents = () => {
  eventsSection.value?.scrollIntoView({ behavior: 'smooth' });
};

onMounted(() => {
  eventStore.loadEvents();
});
</script>

<style scoped>
.home {
  min-height: 100vh;
}

/* Hero Section */
.hero-section {
  position: relative;
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  padding: 4rem 2rem;
  text-align: center;
  color: white;
  overflow: hidden;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.92), rgba(118, 75, 162, 0.92));
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3rem;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.gradient-text {
  background: linear-gradient(135deg, #FFD6A5, #FF97B7);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.95;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
}

.btn-primary, .btn-secondary {
  padding: 1rem 2rem;
  border: none;
  border-radius: 50px;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  text-decoration: none;
  display: inline-block;
}

.btn-primary {
  background: white;
  color: #667eea;
  font-weight: bold;
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  backdrop-filter: blur(10px);
}

.btn-primary:hover, .btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 4rem;
  margin-top: 3rem;
  position: relative;
  z-index: 1;
}

.stat {
  text-align: center;
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
}

.stat-label {
  font-size: 0.9rem;
  opacity: 0.9;
}

/* Compact Search Section */
.search-section {
  background: white;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  position: sticky;
  top: 70px;
  z-index: 9;
}

.search-container {
  max-width: 1200px;
  margin: 0 auto;
}

.search-wrapper {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #f5f5f5;
  padding: 0.5rem;
  border-radius: 50px;
  max-width: 500px;
  margin: 0 auto;
}

.search-icon {
  font-size: 1.2rem;
  margin-left: 1rem;
  opacity: 0.6;
}

.search-input {
  flex: 1;
  padding: 0.6rem;
  border: none;
  background: transparent;
  font-size: 0.9rem;
  outline: none;
}

.sort-select {
  padding: 0.5rem 1rem;
  border: none;
  background: white;
  border-radius: 50px;
  font-size: 0.85rem;
  cursor: pointer;
  outline: none;
}

/* Events Section */
.events-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header h2 {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 0.5rem;
}

.section-header p {
  color: #666;
  font-size: 1.1rem;
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

/* Loading Spinner */
.loading-container {
  text-align: center;
  padding: 4rem;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* No Events */
.no-events {
  text-align: center;
  padding: 4rem;
  background: white;
  border-radius: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.no-events-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.no-events h3 {
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 0.5rem;
}

.no-events p {
  color: #666;
  margin-bottom: 1rem;
}

.btn-create-first {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: transform 0.3s;
}

.btn-create-first:hover {
  transform: translateY(-2px);
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-title {
  animation: fadeInUp 0.6s ease-out;
}

.animate-subtitle {
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.animate-buttons {
  animation: fadeInUp 0.6s ease-out 0.4s both;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1rem;
  }
  
  .hero-buttons {
    flex-direction: column;
    padding: 0 2rem;
  }
  
  .hero-stats {
    gap: 2rem;
  }
  
  .stat-number {
    font-size: 1.5rem;
  }
  
  .search-wrapper {
    max-width: 100%;
  }
  
  .events-grid {
    grid-template-columns: 1fr;
  }
  
  .section-header h2 {
    font-size: 1.8rem;
  }
}
</style>