
import { Phase } from '../types';

export const CURRICULUM: Phase[] = [
  {
    id: 0,
    title: "Phase 0: JavaScript Introduction",
    topics: [
      { 
        id: "0-1", 
        phase: 0, 
        day: 0, 
        title: "জাভাস্ক্রিপ্ট এর সাথে পরিচিতি (Introduction)", 
        description: "জাভাস্ক্রিপ্ট কী, কেন শিখবেন এবং এর ক্ষমতা সম্পর্কে প্রাথমিক ধারণা", 
        isUnlocked: true, 
        isCompleted: false 
      }
    ]
  },
  {
    id: 1,
    title: "Phase 1: JavaScript Fundamentals (The Basics)",
    topics: [
      { id: "1-1", phase: 1, day: 1, title: "Variables (var, let, const)", description: "Variables এর পার্থক্য, Hoisting basics এবং সঠিক ব্যবহারের নিয়ম", isUnlocked: false, isCompleted: false },
      { id: "1-2", phase: 1, day: 2, title: "Primitives & Data Types", description: "String, Number, Boolean, Null, Undefined, Symbol, BigInt", isUnlocked: false, isCompleted: false },
      { id: "1-3", phase: 1, day: 3, title: "Operators Mastery", description: "Arithmetic, Logical, Comparison, Ternary, এবং Nullish Coalescing (??)", isUnlocked: false, isCompleted: false },
      { id: "1-4", phase: 1, day: 4, title: "Control Flow & Loops", description: "if-else, switch-case এবং লুপ (for, while, do-while, for...of, for...in)", isUnlocked: false, isCompleted: false },
      { id: "1-5", phase: 1, day: 5, title: "Functions Deep Dive", description: "Declarations vs Expressions, Arrow functions, Parameters, এবং Return values", isUnlocked: false, isCompleted: false },
      { id: "1-6", phase: 1, day: 6, title: "Scope (Global, Function, Block)", description: "স্কোপের ধারণা এবং লেক্সিক্যাল এনভায়রনমেন্ট", isUnlocked: false, isCompleted: false },
      { id: "1-7", phase: 1, day: 7, title: "Strings & Numbers Methods", description: "slice, replace, toLowerCase, Math.random, Math.floor", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 2,
    title: "Phase 2: Working with Objects and Arrays",
    topics: [
      { id: "2-1", phase: 2, day: 8, title: "Array Basics & Methods", description: "push, pop, shift, unshift এবং মৌলিক ম্যানিপুলেশন", isUnlocked: false, isCompleted: false },
      { id: "2-2", phase: 2, day: 9, title: "High-order Array Methods", description: "map, filter, reduce, forEach, find, some, every এর মাস্টার ক্লাস", isUnlocked: false, isCompleted: false },
      { id: "2-3", phase: 2, day: 10, title: "Objects & Shorthand", description: "Literals, Property access, Shorthand, এবং Computed property names", isUnlocked: false, isCompleted: false },
      { id: "2-4", phase: 2, day: 11, title: "Destructuring (Array & Object)", description: "সহজ উপায়ে ডেটা এক্সট্রাক্ট করার আধুনিক পদ্ধতি", isUnlocked: false, isCompleted: false },
      { id: "2-5", phase: 2, day: 12, title: "Spread & Rest Operator (...)", description: "কপি করা এবং ভ্যারিয়েবল আর্গুমেন্ট হ্যান্ডেল করা", isUnlocked: false, isCompleted: false },
      { id: "2-6", phase: 2, day: 13, title: "JSON & Data Manipulation", description: "Parsing, Stringifying এবং JSON ডেটা স্ট্রাকচার", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 3,
    title: "Phase 3: DOM Manipulation & Events",
    topics: [
      { id: "3-1", phase: 3, day: 14, title: "Selecting Elements", description: "getElementById, querySelector, querySelectorAll এর পার্থক্য", isUnlocked: false, isCompleted: false },
      { id: "3-2", phase: 3, day: 15, title: "Modifying Content & Styles", description: "innerHTML, textContent, classList, style property পরিবর্তন", isUnlocked: false, isCompleted: false },
      { id: "3-3", phase: 3, day: 16, title: "Event Handling", description: "addEventListener, Bubbling vs. Capturing, Delegation", isUnlocked: false, isCompleted: false },
      { id: "3-4", phase: 3, day: 17, title: "Forms & Validation", description: "ইনপুট ভ্যালু ধরা, validation এবং event.preventDefault()", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 4,
    title: "Phase 4: Intermediate (The Tricky Parts)",
    topics: [
      { id: "4-1", phase: 4, day: 18, title: "Hoisting & Temporal Dead Zone", description: "Variable and function lifting এর ইন্টারনাল মেকানিজম", isUnlocked: false, isCompleted: false },
      { id: "4-2", phase: 4, day: 19, title: "The 'this' Keyword", description: "Binding rules (Implicit, Explicit, New, Global)", isUnlocked: false, isCompleted: false },
      { id: "4-3", phase: 4, day: 20, title: "Closures & Lexical Scoping", description: "মেমরি অ্যাক্সেস এবং প্রাইভেট ভ্যারিয়েবল তৈরির উপায়", isUnlocked: false, isCompleted: false },
      { id: "4-4", phase: 4, day: 21, title: "Prototypes & Inheritance", description: "Prototype chain এবং __proto__ এর গভীর ধারণা", isUnlocked: false, isCompleted: false },
      { id: "4-5", phase: 4, day: 22, title: "ES6 Classes (OOP)", description: "Constructors, super, extends, এবং static methods", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 5,
    title: "Phase 5: Asynchronous JavaScript",
    topics: [
      { id: "5-1", phase: 5, day: 23, title: "Event Loop & Queues", description: "Call Stack, Task Queue, Microtask Queue কিভাবে কাজ করে", isUnlocked: false, isCompleted: false },
      { id: "5-2", phase: 5, day: 24, title: "Callbacks & Hell", description: "এসিনক্রোনাস কোড এবং কলব্যাক হেল প্রবলেম", isUnlocked: false, isCompleted: false },
      { id: "5-3", phase: 5, day: 25, title: "Promises Deep Dive", description: ".then(), .catch(), .finally() এবং চেইনিং", isUnlocked: false, isCompleted: false },
      { id: "5-4", phase: 5, day: 26, title: "Async/Await Mastery", description: "আধুনিক এবং ক্লিন উপায়ে এসিনক্রোনাস কোড লেখা", isUnlocked: false, isCompleted: false },
      { id: "5-5", phase: 5, day: 27, title: "Fetch API & HTTP", description: "সার্ভার থেকে API রিকোয়েস্ট (GET, POST, ইত্যাদি)", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 6,
    title: "Phase 6: Advanced Concepts & Optimization",
    topics: [
      { id: "6-1", phase: 6, day: 28, title: "ES Modules (Import/Export)", description: "মডুলার কোড এবং CommonJS বনাম ESM", isUnlocked: false, isCompleted: false },
      { id: "6-2", phase: 6, day: 29, title: "Functional Programming basics", description: "Immutability, Pure functions, এবং Currying", isUnlocked: false, isCompleted: false },
      { id: "6-3", phase: 6, day: 30, title: "Performance: Debouncing & Throttling", description: "অপ্রয়োজনীয় ফাংশন কল কমানোর প্রো-টেকনিক", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 7,
    title: "Phase 7: Modern Frontend Ecosystem",
    topics: [
      { id: "7-1", phase: 7, day: 31, title: "Build Tools (Vite, Webpack, Babel)", description: "মডার্ন জাভাস্ক্রিপ্ট টুলিং এর ধারণা", isUnlocked: false, isCompleted: false },
      { id: "7-2", phase: 7, day: 32, title: "Package Managers (NPM, Yarn, PNPM)", description: "ডিপেন্ডেন্সি ম্যানেজমেন্ট এর গুরুত্ব", isUnlocked: false, isCompleted: false },
      { id: "7-3", phase: 7, day: 33, title: "TypeScript Introduction", description: "টাইপ অ্যানোটেশন, ইন্টারফেস এবং জেনেরিকস", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 8,
    title: "Phase 8: Browser Internals & Web APIs",
    topics: [
      { id: "9-1", phase: 8, day: 34, title: "Web Storage (LocalStorage, Cookies)", description: "ব্রাউজারে ডেটা স্টোর করার উপায়", isUnlocked: false, isCompleted: false },
      { id: "9-2", phase: 8, day: 35, title: "IndexedDB", description: "ব্রাউজারে বড় ডেটাবেস নিয়ে কাজ করা", isUnlocked: false, isCompleted: false },
      { id: "9-3", phase: 8, day: 36, title: "Intersection Observer API", description: "Lazy loading এবং স্ক্রল এনিমেশন হ্যান্ডলিং", isUnlocked: false, isCompleted: false },
      { id: "9-4", phase: 8, day: 37, title: "Web Workers & Service Workers", description: "মাল্টি-থ্রেডিং এবং PWA কনসেপ্ট", isUnlocked: false, isCompleted: false },
      { id: "9-5", phase: 8, day: 38, title: "Canvas & SVG Animation", description: "জাভাস্ক্রিপ্ট দিয়ে গ্রাফিক্স কন্ট্রোল", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 9,
    title: "Phase 9: Design Patterns",
    topics: [
      { id: "10-1", phase: 9, day: 39, title: "Module & Singleton Pattern", description: "কোড এনক্যাপসুলেশন এবং একক ইনস্ট্যান্স", isUnlocked: false, isCompleted: false },
      { id: "10-2", phase: 9, day: 40, title: "Observer & Factory Pattern", description: "ইভেন্ট ড্রাইভেন আর্কিটেকচার এবং অবজেক্ট ক্রিয়েশন", isUnlocked: false, isCompleted: false },
      { id: "10-3", phase: 9, day: 41, title: "Proxy & Reflect", description: "অবজেক্ট বিহেভিয়ার মডিফাই করার আধুনিক টেকনিক", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 10,
    title: "Phase 10: Debugging & Performance Tuning",
    topics: [
      { id: "11-1", phase: 10, day: 42, title: "Chrome DevTools Masterclass", description: "প্রোফাইলিং এবং মেমরি লিক ইনভেস্টিগেশন", isUnlocked: false, isCompleted: false },
      { id: "11-2", phase: 10, day: 43, title: "Network Tab & Code Splitting", description: "অ্যাপ লোডিং স্পিড বাড়ানোর কৌশল", isUnlocked: false, isCompleted: false },
      { id: "11-3", phase: 10, day: 44, title: "Polyfills & Transpilers", description: "পুরানো ব্রাউজারে আধুনিক কোড সচল রাখা", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 11,
    title: "Phase 11: Testing JavaScript",
    topics: [
      { id: "12-1", phase: 11, day: 45, title: "Unit Testing (Jest, Vitest)", description: "ফাংশনাল টেস্টিং এবং অ্যাসারশন", isUnlocked: false, isCompleted: false },
      { id: "12-2", phase: 11, day: 46, title: "Integration & E2E Testing", description: "Cypress বা Playwright এর ধারণা", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 12,
    title: "Phase 12: Security Best Practices",
    topics: [
      { id: "13-1", phase: 12, day: 47, title: "XSS & CSRF Prevention", description: "নিরাপদ কোড লেখার নিয়ম", isUnlocked: false, isCompleted: false },
      { id: "13-2", phase: 12, day: 48, title: "CORS & Security Headers", description: "ক্রস-অরিজিন পলিসি এবং প্রটেকশন", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 13,
    title: "Phase 13: Under the Hood (Engine Level)",
    topics: [
      { id: "14-1", phase: 13, day: 49, title: "JIT Compilation & V8", description: "কিভাবে জাভাস্ক্রিপ্ট বাইটকোডে রূপান্তরিত হয়", isUnlocked: false, isCompleted: false },
      { id: "14-2", phase: 13, day: 50, title: "Call Stack & Heap Memory", description: "ফাংশন এক্সিকিউশন কন্টেক্সট এবং মেমরি অ্যালোকেশন", isUnlocked: false, isCompleted: false },
      { id: "14-3", phase: 13, day: 51, title: "Optimization Bailouts", description: "কেন কিছু কোড স্লো রান করে এবং সমাধান", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 14,
    title: "Phase 14: Advanced Asynchronous Patterns",
    topics: [
      { id: "15-1", phase: 14, day: 52, title: "Generators & Iterators", description: "function* এবং yield এর অ্যাডভান্সড ব্যবহার", isUnlocked: false, isCompleted: false },
      { id: "15-2", phase: 14, day: 53, title: "Async Iterators", description: "for await...of লুপের ব্যবহার", isUnlocked: false, isCompleted: false },
      { id: "15-3", phase: 14, day: 54, title: "Advanced Promise APIs", description: "allSettled(), any(), race() এর বাস্তব ব্যবহার", isUnlocked: false, isCompleted: false },
      { id: "15-4", phase: 14, day: 55, title: "AbortController", description: "চলমান API রিকোয়েস্ট মাঝপথে বাতিল করা", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 15,
    title: "Phase 15: Memory & Garbage Collection (Deep Dive)",
    topics: [
      { id: "20-1", phase: 15, day: 56, title: "Memory Lifecycle", description: "Allocation, Use, and Release প্রসেস", isUnlocked: false, isCompleted: false },
      { id: "20-2", phase: 15, day: 57, title: "Mark-and-Sweep Algorithm", description: "GC কিভাবে অপ্রয়োজনীয় মেমরি ক্লিন করে", isUnlocked: false, isCompleted: false },
      { id: "20-3", phase: 15, day: 58, title: "Memory Leaks & Closures", description: "কিভাবে লিক শনাক্ত এবং প্রতিরোধ করবেন", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 16,
    title: "Phase 16: Binary Data & Low-Level API",
    topics: [
      { id: "21-1", phase: 16, day: 59, title: "ArrayBuffer & Blobs", description: "Raw বাইনারি ডেটা এবং ফাইল হ্যান্ডলিং", isUnlocked: false, isCompleted: false },
      { id: "21-2", phase: 16, day: 60, title: "File API & Base64", description: "ইউজারের কম্পিউটার থেকে ফাইল রিড করা", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 17,
    title: "Phase 17: Advanced Animation & Graphics",
    topics: [
      { id: "22-1", phase: 17, day: 61, title: "requestAnimationFrame", description: "স্মুথ ৬০ FPS এনিমেশন তৈরির সঠিক উপায়", isUnlocked: false, isCompleted: false },
      { id: "22-2", phase: 17, day: 62, title: "WebGPU / WebGL Intro", description: "হার্ডওয়্যার এক্সিলারেটেড গ্রাফিক্স এর ধারণা", isUnlocked: false, isCompleted: false },
      { id: "22-3", phase: 17, day: 63, title: "Lottie & SVG Animation", description: "জাভাস্ক্রিপ্ট দিয়ে ভেক্টর কন্ট্রোল", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 18,
    title: "Phase 18: Internationalization (i18n)",
    topics: [
      { id: "23-1", phase: 18, day: 64, title: "Intl Object Mastery", description: "ডেট, কারেন্সি এবং নাম্বার ফরম্যাটিং", isUnlocked: false, isCompleted: false },
      { id: "23-2", phase: 18, day: 65, title: "Relative Time Format", description: "'২ দিন আগে' জাতীয় টেক্সট অটো জেনারেট করা", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 19,
    title: "Phase 19: Error Patterns & Resiliency",
    topics: [
      { id: "24-1", phase: 19, day: 66, title: "Error Boundaries", description: "কোড ক্র্যাশ করলে অ্যাপ সচল রাখার টেকনিক", isUnlocked: false, isCompleted: false },
      { id: "24-2", phase: 19, day: 67, title: "Retry Logic & Failovers", description: "নেটওয়ার্ক ফেইল করলে অটো রিকোয়েস্ট হ্যান্ডলিং", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 20,
    title: "Phase 20: Functional Programming (Deep Dive)",
    topics: [
      { id: "25-1", phase: 20, day: 68, title: "Monads & Functors", description: "অ্যাডভান্সড ম্যাথমেটিক্যাল ডেটা চেইনিং", isUnlocked: false, isCompleted: false },
      { id: "25-2", phase: 20, day: 69, title: "Memoization & Performance", description: "ফাংশন রেজাল্ট ক্যাশ করে স্পিড বাড়ানো", isUnlocked: false, isCompleted: false },
      { id: "25-3", phase: 20, day: 70, title: "Point-free Style & Composition", description: "আর্গুমেন্ট উল্লেখ না করে ফাংশন জোড়া দেওয়া", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 21,
    title: "Phase 21: Emerging Tech (Future of JS)",
    topics: [
      { id: "26-1", phase: 21, day: 71, title: "WebAssembly (Wasm)", description: "C++/Rust কোডকে জাভাস্ক্রিপ্টের সাথে রান করা", isUnlocked: false, isCompleted: false },
      { id: "26-2", phase: 21, day: 72, title: "Temporal API Introduction", description: "আধুনিক এবং নির্ভুল ডেট-টাইম ম্যানেজমেন্ট", isUnlocked: false, isCompleted: false },
      { id: "26-3", phase: 21, day: 73, title: "Edge Computing & Workers", description: "Vercel/Cloudflare Workers এ JS রান করা", isUnlocked: false, isCompleted: false },
      { id: "26-4", phase: 21, day: 74, title: "Shadow DOM & Web Components", description: "ফ্রেমওয়ার্ক ছাড়াই রিইউজেবল এলিমেন্ট", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 22,
    title: "Phase 22: Milestone Projects (Intermediate)",
    topics: [
      { id: "M1-1", phase: 22, day: 75, title: "Multi-Step Interactive Form", description: "Validation এবং State Management প্রজেক্ট", isUnlocked: false, isCompleted: false },
      { id: "M1-2", phase: 22, day: 76, title: "Expense Tracker with Visuals", description: "LocalStorage এবং Chart.js ব্যবহার", isUnlocked: false, isCompleted: false },
      { id: "M1-3", phase: 22, day: 77, title: "Custom Video Player", description: "HTML5 Video API মাস্টারি প্রজেক্ট", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 23,
    title: "Phase 23: Milestone Projects (Advanced)",
    topics: [
      { id: "M2-1", phase: 23, day: 78, title: "Real-time Weather Dashboard", description: "Async/Await এবং API মাস্টারি", isUnlocked: false, isCompleted: false },
      { id: "M2-2", phase: 23, day: 79, title: "GitHub Profile Finder", description: "GitHub API এবং কার্ড রেন্ডアリング", isUnlocked: false, isCompleted: false },
      { id: "M2-3", phase: 23, day: 80, title: "Cryptocurrency Tracker", description: "WebSockets এবং লাইভ আপডেট প্রজেক্ট", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 24,
    title: "Phase 24: Mastery Projects (Architecture)",
    topics: [
      { id: "M3-1", phase: 24, day: 81, title: "Kanban Board (Trello Clone)", description: "Drag and Drop API এবং জটিল স্টেট", isUnlocked: false, isCompleted: false },
      { id: "M3-2", phase: 24, day: 82, title: "E-commerce Search Engine", description: "Debouncing এবং High-performance Filtering", isUnlocked: false, isCompleted: false },
      { id: "M3-3", phase: 24, day: 83, title: "Drawing & Sketch App", description: "HTML5 Canvas এবং ডাউনলোড অপশন", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 25,
    title: "Phase 25: Mastermind Level Challenges",
    topics: [
      { id: "MC-1", phase: 25, day: 84, title: "Custom JS Framework Builder", description: "Virtual DOM এবং রিয়েক্টিভিটি আর্কিটেকচার", isUnlocked: false, isCompleted: false },
      { id: "MC-2", phase: 25, day: 85, title: "Real-time Multi-player Game", description: "Socket.io এবং ল্যাগ হ্যান্ডলিং", isUnlocked: false, isCompleted: false },
      { id: "MC-3", phase: 25, day: 86, title: "Browser-based Code Editor", description: "eval() সেফটি এবং সিনট্যাক্স হাইলাইটিং", isUnlocked: false, isCompleted: false },
      { id: "MC-4", phase: 25, day: 87, title: "Cloud File System Browser", description: "Recursion এবং File API মাস্টার প্রজেক্ট", isUnlocked: false, isCompleted: false }
    ]
  },
  {
    id: 26,
    title: "Phase 26: Professional Engineering Tools",
    topics: [
      { id: "T-1", phase: 26, day: 88, title: "ESLint & Prettier Setup", description: "কোড কোয়ালিটি এবং স্ট্যান্ডার্ড বজায় রাখা", isUnlocked: false, isCompleted: false },
      { id: "T-2", phase: 26, day: 89, title: "Husky & Lint-staged", description: "Git হুক্স এবং অটোমেটেড চেক", isUnlocked: false, isCompleted: false },
      { id: "T-3", phase: 26, day: 90, title: "Docker for JS Apps", description: "অ্যাপ কন্টেইনারাইজেশন এবং ডেপ্লয়মেন্ট", isUnlocked: false, isCompleted: false },
      { id: "T-4", phase: 26, day: 91, title: "CI/CD Pipelines (GitHub Actions)", description: "অটোমেটেড টেস্ট এবং কন্টিনিউয়াস ডেলিভারি", isUnlocked: false, isCompleted: false }
    ]
  }
];

export const UNLOCK_PASSWORD = "wahab riaz";
