<template>
  <div class="login-container" :style="{ backgroundImage: 'url(' + bgImage + ')' }">
    <div class="login-overlay"></div>
    <div class="login-card">
      <h2>Welcome to EventHub</h2>
      <p>Sign in to manage and attend events</p>
      
      <button @click="signInWithGoogle" class="google-btn">
        🔐 Sign in with Google
      </button>
      
      <div class="divider">or</div>
      
      <form @submit.prevent="signInWithEmail">
        <input 
          v-model="email" 
          type="email" 
          placeholder="Email"
          required
        >
        <input 
          v-model="password" 
          type="password" 
          placeholder="Password"
          required
        >
        <button type="submit" class="email-btn">{{ isLogin ? 'Sign in' : 'Create Account' }} with Email</button>
      </form>
      
      <div class="signup-link">
        <button @click="toggleMode" class="link-btn">
          {{ isLogin ? 'Create an account' : 'Already have an account? Sign in' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useRouter } from 'vue-router';

const router = useRouter();
const email = ref('');
const password = ref('');
const isLogin = ref(true);
const bgImage = 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1920&h=1080&fit=crop';

const signInWithGoogle = async () => {
  try {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
    router.push('/');
  } catch (error) {
    alert('Error: ' + error.message);
  }
};

const signInWithEmail = async () => {
  try {
    if (isLogin.value) {
      await signInWithEmailAndPassword(auth, email.value, password.value);
    } else {
      await createUserWithEmailAndPassword(auth, email.value, password.value);
    }
    router.push('/');
  } catch (error) {
    alert('Error: ' + error.message);
  }
};

const toggleMode = () => {
  isLogin.value = !isLogin.value;
};
</script>

<style scoped>
.login-container {
  min-height: calc(100vh - 70px);
  display: flex;
  align-items: center;
  justify-content: center;
  background-size: cover;
  background-position: center;
  position: relative;
}

.login-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.85), rgba(118, 75, 162, 0.85));
}

.login-card {
  position: relative;
  z-index: 1;
  background: white;
  padding: 2.5rem;
  border-radius: 20px;
  width: 100%;
  max-width: 400px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  animation: slideUp 0.5s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.login-card h2 {
  color: #333;
  margin-bottom: 0.5rem;
}

.login-card p {
  color: #666;
  margin-bottom: 2rem;
}

.google-btn, .email-btn {
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 1rem;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.2s;
}

.google-btn {
  background: #fff;
  border: 1px solid #ddd;
  color: #333;
}

.email-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.google-btn:hover, .email-btn:hover {
  transform: translateY(-2px);
}

.divider {
  margin: 1.5rem 0;
  color: #999;
  position: relative;
}

.login-card input {
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 1rem;
  border: 1px solid #ddd;
  border-radius: 10px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}

.login-card input:focus {
  border-color: #667eea;
}

.link-btn {
  background: none;
  border: none;
  color: #667eea;
  cursor: pointer;
  margin-top: 1rem;
  font-size: 0.9rem;
}

.link-btn:hover {
  text-decoration: underline;
}
</style>