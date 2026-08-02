import { AnimationPresetInfo, IndustryType, MockupPresetInfo, StylePreset } from '../types';

export const INDUSTRIES: { id: IndustryType; label: string; icon: string }[] = [
  { id: 'technology', label: 'Tech & AI', icon: 'Cpu' },
  { id: 'creative', label: 'Design & Agency', icon: 'Palette' },
  { id: 'ecommerce', label: 'E-Commerce & Retail', icon: 'ShoppingBag' },
  { id: 'finance', label: 'Finance & Crypto', icon: 'TrendingUp' },
  { id: 'eco', label: 'Eco & Sustainability', icon: 'Leaf' },
  { id: 'health', label: 'Health & Wellness', icon: 'HeartPulse' },
  { id: 'food', label: 'Food & Culinary', icon: 'Utensils' },
  { id: 'gaming', label: 'Gaming & eSports', icon: 'Gamepad2' },
  { id: 'realestate', label: 'Real Estate & Build', icon: 'Building2' },
  { id: 'luxury', label: 'Fashion & Luxury', icon: 'Sparkles' },
];

export const STYLE_PRESETS: { id: StylePreset; label: string; description: string }[] = [
  { id: 'minimalist', label: 'Minimalist Vector', description: 'Clean geometry, negative space, and essential lines' },
  { id: 'abstract', label: 'Abstract Geometry', description: 'Modern overlapping shapes, fluid gradient paths' },
  { id: 'monogram', label: 'Elegant Monogram', description: 'Sophisticated typography, interlocking initials' },
  { id: 'emblem', label: 'Emblem & Badge', description: 'Classic framed crests, geometric borders, rich details' },
  { id: 'mascot', label: 'Mascot & Symbol', description: 'Dynamic character mark, vibrant personality' },
  { id: 'futuristic', label: 'Futuristic Cyber', description: 'Neon glowing lines, isometric grid structure, high-tech' },
  { id: 'vintage', label: 'Vintage Handcrafted', description: 'Retro linework, organic textures, timeless heritage' },
  { id: 'typography', label: 'Sleek Typography', description: 'Custom letterforms, expressive ligatures and spacing' },
];

export const COLOR_PALETTES = [
  { name: 'Vibrant Cyber Neon', colors: ['#6366f1', '#a855f7', '#ec4899', '#06b6d4'], bg: 'dark' },
  { name: 'Royal Gold & Midnight', colors: ['#f59e0b', '#d97706', '#1e293b', '#0f172a'], bg: 'dark' },
  { name: 'Emerald Forest & Mint', colors: ['#059669', '#10b981', '#34d399', '#064e3b'], bg: 'light' },
  { name: 'Oceanic Sapphire', colors: ['#0284c7', '#38bdf8', '#0369a1', '#0c4a6e'], bg: 'dark' },
  { name: 'Sunset Crimson & Gold', colors: ['#ea580c', '#f97316', '#eab308', '#7c2d12'], bg: 'light' },
  { name: 'Monochrome Luxe', colors: ['#18181b', '#3f3f46', '#71717a', '#f4f4f5'], bg: 'light' },
  { name: 'Soft Pastel Harmony', colors: ['#f472b6', '#818cf8', '#38bdf8', '#fbbf24'], bg: 'light' },
];

export const ANIMATION_PRESETS: AnimationPresetInfo[] = [
  {
    id: 'perspective-3d',
    name: '3D Perspective Tilt & Shine',
    description: 'Dynamic 3D depth rotation with sweeping light specular sheen',
    iconName: 'Box',
  },
  {
    id: 'neon-scan',
    name: 'Cyber Neon Laser Sweep',
    description: 'High-tech glowing laser line scanning across metallic paths',
    iconName: 'Zap',
  },
  {
    id: 'pulse-energy',
    name: 'Energy Pulse Wave',
    description: 'Radiating aura ripples with floating glowing particle sparks',
    iconName: 'Activity',
  },
  {
    id: 'morph-sketch',
    name: 'Geometric Stroke Assembly',
    description: 'Architectural line-by-line outline drawing and morph entrance',
    iconName: 'PenTool',
  },
  {
    id: 'liquid-float',
    name: 'Liquid Glass Float',
    description: 'Gentle floating wave motion with translucent ambient light sheen',
    iconName: 'Waves',
  },
  {
    id: 'cinematic-intro',
    name: 'Cinematic Studio Reveal',
    description: 'Dramatic darkness zoom-in with golden particle explosion',
    iconName: 'Film',
  },
];

export const MOCKUP_PRESETS: MockupPresetInfo[] = [
  { id: 'card', name: 'Business Card', description: 'Premium tactile matte business card' },
  { id: 'appicon', name: 'Mobile App Icon', description: 'iOS & Android home screen app icon' },
  { id: 'storefront', name: 'Storefront Sign', description: '3D illuminated architectural signage' },
  { id: 'tshirt', name: 'Merchandise Tee', description: 'Apparel print mockup' },
  { id: 'social', name: 'Social Banner', description: 'Profile avatar and header presentation' },
];

export const SAMPLE_TEMPLATES = [
  {
    companyName: 'Nova Robotics',
    tagline: 'Autonomous Future Systems',
    industry: 'technology' as IndustryType,
    style: 'futuristic' as StylePreset,
    colorPalette: 'Vibrant Cyber Neon',
    description: 'A sleek humanoid AI neural core merging with an abstract hexagon shield, futuristic cyan and magenta neon glow',
    imageSize: '1K' as const,
    aspectRatio: '1:1' as const,
  },
  {
    companyName: 'Aura Botanica',
    tagline: 'Pure Organic Alchemy',
    industry: 'eco' as IndustryType,
    style: 'minimalist' as StylePreset,
    colorPalette: 'Emerald Forest & Mint',
    description: 'Elegant golden leaf intertwined with a geometric water drop, continuous line vector design',
    imageSize: '1K' as const,
    aspectRatio: '1:1' as const,
  },
  {
    companyName: 'Vortex Gaming',
    tagline: 'Unleash Next-Gen eSports',
    industry: 'gaming' as IndustryType,
    style: 'mascot' as StylePreset,
    colorPalette: 'Sunset Crimson & Gold',
    description: 'A fierce stylized cyber wolf head framed by sharp angular energy blades',
    imageSize: '1K' as const,
    aspectRatio: '1:1' as const,
  },
  {
    companyName: 'Apex Capital',
    tagline: 'Strategic Wealth Partners',
    industry: 'finance' as IndustryType,
    style: 'monogram' as StylePreset,
    colorPalette: 'Royal Gold & Midnight',
    description: 'Interlocking letter A and C creating a ascending mountain peak icon, gold metallic foil aesthetic',
    imageSize: '1K' as const,
    aspectRatio: '1:1' as const,
  },
];
