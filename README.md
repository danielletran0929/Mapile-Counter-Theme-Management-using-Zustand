# Week 5 Assignment — Zustand Global State Management

## Folder Structure

```
src/
├── store/
│   ├── useCounterStore.js   # Counter state (count, increase, decrease, reset)
│   └── useThemeStore.js     # Theme state (isDarkMode, toggleTheme)
└── screens/
    ├── CounterScreen.js     # Displays count with 3 action buttons
    └── ThemeScreen.js       # Displays theme label with dynamic background
```

## Setup

Install Zustand before running the project:

```bash
npm install zustand
```

---

## Reflection Questions

### 1. What does `create()` do in Zustand?

`create()` is Zustand's core factory function. It takes a callback that receives a `set` function and returns your initial state object together with any state-update functions. Internally, `create()` sets up a small reactive store (backed by a subscription system) and returns a custom React hook. When you call that hook inside a component, the component subscribes to the store and re-renders whenever the selected slice of state changes.

```js
const useCounterStore = create(set => ({
  count: 0,
  increase: () => set(state => ({ count: state.count + 1 })),
}));
```

### 2. What is selective subscription?

Selective subscription means a component only listens to the specific piece of state it actually needs, rather than the whole store. You pass a **selector function** to the hook:

```js
// Only re-renders when `count` changes — ignores everything else in the store
const count = useCounterStore(state => state.count);
```

Zustand compares the previous and next selector result using strict equality (`===`). If the value didn't change, the component is **not** re-rendered, even if other parts of the store updated.

### 3. Why is subscribing to the entire store considered bad practice?

```js
// ❌ Bad — subscribes to everything
const store = useCounterStore();
```

When you subscribe to the entire store object, the component re-renders **every time any value in the store changes**, even if the component only uses `count` and `theme` just toggled. This causes:

- **Unnecessary re-renders** — wasted CPU cycles and potential UI jank.
- **Poor scalability** — as the store grows, performance degrades for every consumer.
- **Harder debugging** — it becomes unclear which state a component actually depends on.

Selective subscriptions eliminate all of the above by making each component re-render only when its specific data changes.

### 4. What is one advantage of Zustand over Context API?

**Zustand avoids the "context re-render cascade" problem.**

With the Context API, any update to the context value causes **every** component wrapped in that `Provider` to re-render — there is no built-in way to subscribe to only a slice of context without extra memoization (`useMemo`, `React.memo`, splitting contexts). This leads to significant boilerplate and easy-to-miss performance pitfalls.

Zustand's selector-based subscriptions are **granular by default** — each component independently declares exactly what it needs, and Zustand's internal diffing ensures only affected components re-render. No providers, no wrappers, no boilerplate.
