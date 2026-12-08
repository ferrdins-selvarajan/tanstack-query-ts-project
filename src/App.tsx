import type { ComponentType } from 'react';
import './App.css';

// Every file in src/examples/ is a page:
// src/examples/01.tsx -> localhost:5174/01
const files = import.meta.glob<{ default: ComponentType }>(
  './examples/*.tsx',
  { eager: true },
);

const examples: Record<string, ComponentType> = Object.fromEntries(
  Object.entries(files).map(([path, file]) => [
    path.replace('./examples/', '').replace('.tsx', ''),
    file.default,
  ]),
);

function App() {
  const name = window.location.pathname.split('/')[1];
  const Example = examples[name];

  if (Example) return <Example />;

  return (
    <nav id="examples">
      <h2>TanStack Query examples</h2>
      <ul>
        {Object.keys(examples).map((n) => (
          <li key={n}>
            <a href={`/${n}`}>{n}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default App;
