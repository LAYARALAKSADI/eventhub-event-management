<template>
  <nav class="navbar">
    <div class="nav-container">
      <router-link to="/" class="logo">
        <span class="logo-icon"></span>
        <span class="logo-text">EventHub</span>
      </router-link>
      
      <div class="nav-links">
        <router-link to="/" class="nav-link">
          <span class="nav-icon"></span> Home
        </router-link>
        <router-link v-if="user" to="/create" class="nav-link">
          <span class="nav-icon"></span> Create Event
        </router-link>
      </div>

      <div class="auth-section">
        <div v-if="user" class="user-info">
          <div class="user-avatar">
            {{ getUserInitials() }}
          </div>
          <span class="user-name">{{ user.displayName || user.email?.split('@')[0] }}</span>
          <button @click="handleLogout" class="btn-logout">
            Logout
          </button>
        </div>
        <router-link v-else to="/login" class="btn-login">
          Login
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useRouter } from 'vue-router';

const user = auth.currentUser;
const router = useRouter();

const getUserInitials = () => {
  if (user?.displayName) {
    return user.displayName.charAt(0).toUpperCase();
  }
  if (user?.email) {
    return user.email.charAt(0).toUpperCase();
  }
  return 'U';
};

const handleLogout = async () => {
  try {
    await signOut(auth);
    router.push('/login');
  } catch (error) {
    console.error('Logout error:', error);
  }
};
</script>

<style scoped>
.navbar {
  background: rgba(30, 18, 73, 0.95);
  backdrop-filter: blur(10px);
  padding: 1rem 2rem;
  box-shadow: 0 2px 20px rgba(0,0,0,0.2);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid rgba(102, 126, 234, 0.2);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: bold;
  transition: transform 0.3s;
}

.logo:hover {
  transform: scale(1.05);
}

.logo-icon {
  font-size: 1.8rem;
}

.logo-text {
  background: linear-gradient(135deg, #5e44ed 0%, #764ba2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-link {
  color: #ffffff;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
  background: rgba(255, 255, 255, 0.1);
}

.nav-link:hover {
  background: linear-gradient(135deg, #5e44ed 0%, #764ba2 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(94, 68, 237, 0.3);
}

.nav-icon {
  font-size: 1.1rem;
}

.btn-logout, .btn-login {
  padding: 0.5rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s;
}

.btn-logout {
  background: linear-gradient(135deg, #5e44ed 0%, #764ba2 100%);
  color: white;
}

.btn-logout:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(94, 68, 237, 0.4);
  filter: brightness(1.05);
}

.btn-login {
  background: linear-gradient(135deg, #5e44ed 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
}

.btn-login:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(94, 68, 237, 0.4);
  filter: brightness(1.05);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-avatar {
  width: 35px;
  height: 35px;
  background: linear-gradient(135deg, #5e44ed 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(94, 68, 237, 0.3);
}

.user-name {
  color: #ffffff;
  font-weight: 500;
}

@media (max-width: 768px) {
  .navbar {
    padding: 0.75rem 1rem;
  }
  
  .logo-text {
    display: none;
  }
  
  .nav-link span:not(.nav-icon) {
    display: none;
  }
  
  .nav-link {
    padding: 0.5rem;
  }
  
  .user-name {
    display: none;
  }
  
  .btn-logout, .btn-login {
    padding: 0.5rem 1rem;
    font-size: 0.8rem;
  }
}
</style>