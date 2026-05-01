import { defineStore } from 'pinia';
import { db, auth } from '../firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  onSnapshot, 
  doc, 
  updateDoc,
  deleteDoc,
  query,
  orderBy 
} from 'firebase/firestore';

export const useEventStore = defineStore('event', {
  state: () => ({
    events: [],
    loading: false,
  }),

  actions: {
    async loadEvents() {
      this.loading = true;
      try {
        const q = query(collection(db, 'events'), orderBy('date', 'asc'));
        const querySnapshot = await getDocs(q);
        this.events = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        onSnapshot(q, (snapshot) => {
          this.events = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
        });
      } catch (error) {
        console.error('Error loading events:', error);
      } finally {
        this.loading = false;
      }
    },

    async createEvent(eventData) {
      try {
        const newEvent = {
          ...eventData,
          createdAt: new Date(),
          organizerId: auth.currentUser?.uid,
          organizerName: auth.currentUser?.displayName || auth.currentUser?.email,
          attendees: [],
          attendeeCount: 0
        };
        
        const docRef = await addDoc(collection(db, 'events'), newEvent);
        return { success: true, id: docRef.id };
      } catch (error) {
        console.error('Error creating event:', error);
        return { success: false, error: error.message };
      }
    },

    async rsvpEvent(eventId, userId, userName) {
      try {
        const eventRef = doc(db, 'events', eventId);
        const event = this.events.find(e => e.id === eventId);
        
        if (!event.attendees.includes(userId)) {
          await updateDoc(eventRef, {
            attendees: [...event.attendees, userId],
            attendeeCount: event.attendeeCount + 1
          });
          return { success: true };
        }
        return { success: false, message: 'Already RSVPed' };
      } catch (error) {
        console.error('Error RSVPing:', error);
        return { success: false, error: error.message };
      }
    },

    async cancelRSVP(eventId, userId) {
      try {
        const eventRef = doc(db, 'events', eventId);
        const event = this.events.find(e => e.id === eventId);
        
        await updateDoc(eventRef, {
          attendees: event.attendees.filter(id => id !== userId),
          attendeeCount: event.attendeeCount - 1
        });
        return { success: true };
      } catch (error) {
        console.error('Error canceling RSVP:', error);
        return { success: false, error: error.message };
      }
    },

    async deleteEvent(eventId) {
      try {
        await deleteDoc(doc(db, 'events', eventId));
        return { success: true };
      } catch (error) {
        console.error('Error deleting event:', error);
        return { success: false, error: error.message };
      }
    }
  }
});