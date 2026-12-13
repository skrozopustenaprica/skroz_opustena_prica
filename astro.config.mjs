// @ts-check
import { defineConfig } from 'astro/config';

// Svaki novi red (Shift+Enter u editoru) ostaje novi red i na sajtu.
function remarkRedovi() {
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return;
      const out = [];
      for (const child of node.children) {
        if (child.type === 'text' && child.value.includes('\n')) {
          child.value.split('\n').forEach((deo, i) => {
            if (i > 0) out.push({ type: 'break' });
            if (deo) out.push({ type: 'text', value: deo });
          });
        } else {
          walk(child);
          out.push(child);
        }
      }
      node.children = out;
    };
    walk(tree);
  };
}

export default defineConfig({
  site: 'https://skrozopustenaprica.com',
  markdown: { remarkPlugins: [remarkRedovi] },
});
