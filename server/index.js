import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data', 'subscribers.json');
const USERS_FILE = path.join(__dirname, 'data', 'users.json');

// Helper to read subscribers
const getSubscribers = () => {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify([]));
      return [];
    }
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error('Error reading subscribers file:', err);
    return [];
  }
};

// Helper to write subscribers
const saveSubscribers = (subscribers) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(subscribers, null, 2));
  } catch (err) {
    console.error('Error saving subscriber:', err);
  }
};

// Helper to read users
const getUsers = () => {
  try {
    if (!fs.existsSync(USERS_FILE)) {
      const initialUsers = [{
        id: 'usr_demo',
        name: 'Alex Rivera',
        email: 'demo@orbit.studio',
        password: 'orbit123',
        role: 'Pro Designer',
        avatar: 'AR',
        createdAt: new Date().toISOString()
      }];
      fs.writeFileSync(USERS_FILE, JSON.stringify(initialUsers, null, 2));
      return initialUsers;
    }
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error('Error reading users file:', err);
    return [];
  }
};

// Helper to write users
const saveUsers = (users) => {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  } catch (err) {
    console.error('Error saving users:', err);
  }
};

// 1. Health check & WebGL Cluster Metrics
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    version: '2.5.0',
    cluster: 'orbit-edge-us-east',
    fps: 60.2,
    activeNodes: 12480,
    timestamp: new Date().toISOString()
  });
});

// 2. Authentication API: Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  // Return user info (omitting password)
  const { password: _, ...userPayload } = user;
  console.log(`[API /api/auth/login] User logged in: ${user.email}`);

  res.json({
    success: true,
    message: `Welcome back, ${user.name}!`,
    token: `token_${Date.now()}_${user.id}`,
    user: userPayload
  });
});

// 3. Authentication API: Register / Sign Up
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }

  const users = getUsers();
  const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (existing) {
    return res.status(400).json({ error: 'An account with this email already exists.' });
  }

  // Generate initials for avatar
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'OS';

  const newUser = {
    id: `usr_${Date.now()}`,
    name,
    email: email.toLowerCase(),
    password, // Demo storage
    role: 'Creator',
    avatar: initials,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(newUser);

  const { password: _, ...userPayload } = newUser;
  console.log(`[API /api/auth/register] New user registered: ${email}`);

  res.json({
    success: true,
    message: `Account created! Welcome to Orbit Studio, ${name}.`,
    token: `token_${Date.now()}_${newUser.id}`,
    user: userPayload
  });
});

// 4. Newsletter & Waitlist Subscription API
app.post('/api/subscribe', (req, res) => {
  const { email } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email address is required.' });
  }

  const subscribers = getSubscribers();
  const exists = subscribers.some(sub => sub.email.toLowerCase() === email.toLowerCase());

  if (exists) {
    return res.json({ 
      success: true, 
      message: 'You are already registered for the Orbit Studio release list!',
      alreadySubscribed: true 
    });
  }

  const newSub = {
    id: `sub_${Date.now()}`,
    email: email.toLowerCase(),
    timestamp: new Date().toISOString()
  };

  subscribers.push(newSub);
  saveSubscribers(subscribers);

  console.log(`[API /api/subscribe] New subscriber added: ${email}`);

  res.json({
    success: true,
    message: 'Welcome to Orbit Studio! Check your inbox for your 3D early access invite.',
    subscriber: newSub
  });
});

// 5. AI Shader Generator API
app.post('/api/ai-shader', (req, res) => {
  const { prompt, targetNode } = req.body;
  const cleanPrompt = prompt || 'glass refraction';
  const node = targetNode || 'Glass Sphere';

  const shadersList = [
    {
      name: 'Iridescent Quantum Glass',
      roughness: 0.08,
      metalness: 0.92,
      color: '#00D4FF',
      distortion: 0.65,
      glsl: `
// Custom GLSL Fragment Shader: Iridescent Glass
varying vec3 vNormal;
varying vec3 vViewPosition;

void main() {
  vec3 normal = normalize(vNormal);
  vec3 viewDir = normalize(vViewPosition);
  float fresnel = pow(1.0 + dot(-viewDir, normal), 3.0);
  vec3 rainbow = 0.5 + 0.5 * cos(vec3(0.0, 2.0, 4.0) + fresnel * 6.28);
  gl_FragColor = vec4(rainbow, 0.9);
}`
    },
    {
      name: 'Electric Neon Plasma',
      roughness: 0.15,
      metalness: 0.85,
      color: '#7C5CFC',
      distortion: 0.82,
      glsl: `
// Custom GLSL Fragment Shader: Electric Plasma
varying vec2 vUv;
uniform float uTime;

void main() {
  vec2 uv = vUv * 4.0;
  float col = sin(uv.x + uTime) + cos(uv.y + uTime);
  gl_FragColor = vec4(vec3(0.49, 0.36, 0.98) * col, 1.0);
}`
    },
    {
      name: 'Holographic Cyber Mesh',
      roughness: 0.02,
      metalness: 0.98,
      color: '#10B981',
      distortion: 0.40,
      glsl: `
// Custom GLSL Fragment Shader: Cyber Mesh
varying vec3 vPosition;

void main() {
  float grid = step(0.95, fract(vPosition.x * 10.0)) + step(0.95, fract(vPosition.y * 10.0));
  gl_FragColor = vec4(vec3(0.06, 0.72, 0.50) * grid, 1.0);
}`
    }
  ];

  const index = Math.abs(cleanPrompt.length % shadersList.length);
  const selectedShader = shadersList[index];

  res.json({
    success: true,
    prompt: cleanPrompt,
    targetNode: node,
    shader: selectedShader,
    timestamp: new Date().toISOString()
  });
});

// 6. Dynamic Templates API
app.get('/api/templates', (req, res) => {
  const { category } = req.query;

  const templates = [
    {
      id: 'startup',
      title: 'Neon Horizon',
      category: 'Startup',
      description: 'High-converting tech landing page with interactive 3D hero, glass metrics cards, and dark theme.',
      rating: '4.9',
      downloads: '14.2k',
      tech: ['React R3F', 'Tailwind v4']
    },
    {
      id: 'portfolio',
      title: 'Spatial Canvas',
      category: 'Portfolio',
      description: 'Showcase your work with immersive 3D spatial cards, cursor physics, and interactive case study modals.',
      rating: '5.0',
      downloads: '18.9k',
      tech: ['Fluid Shaders', '60 FPS']
    },
    {
      id: 'agency',
      title: 'Aura Digital',
      category: 'Agency',
      description: 'Premium creative agency layout with dark mode glassmorphic grids, client showcases, and interactive cursor effects.',
      rating: '4.8',
      downloads: '9.4k',
      tech: ['Multi-page', 'GSAP + R3F']
    }
  ];

  if (category && category !== 'All') {
    return res.json(templates.filter(t => t.category.toLowerCase() === category.toLowerCase()));
  }

  res.json(templates);
});

app.listen(PORT, () => {
  console.log(`⚡ Orbit Studio Express API running on http://localhost:${PORT}`);
});
