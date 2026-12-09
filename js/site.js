import vibe from '/node_modules/@ape-egg/vibe/index.js';
import codie from '/node_modules/@ape-egg/codie/codie.js';
import { highlight } from '/node_modules/@ape-egg/codie/highlight.js';
import { diff } from '/node_modules/@ape-egg/codie/diff.js';
import { dedent } from '/node_modules/@ape-egg/codie/format.js';

const steps = Array.from({ length: 24 }, (_, at) => `const step${at} = run(${at});`).join('\n');
const edited = steps.replace('run(4);', 'run(4, { retry: true });').replace('const step19 = run', 'const step19 = await run');

window.$ = vibe({
  page: { name: location.pathname.slice(1) || 'home' },
  line: 'const greet = (name) => `Hello, ${name}!`;',
  folded: diff(steps, edited, 'js', { more: 'more lines' }),
});

Object.assign(globalThis, { highlight, codies: {} });

const mount = el => {
  const { id, dataset } = el;
  const view = codie({
    el,
    editable: el.hasAttribute('editable'),
    numberedRows: el.hasAttribute('numbered'),
    diff: el.hasAttribute('diff'),
    before: dataset.before && dedent(document.getElementById(dataset.before).innerHTML),
  });
  if (dataset.language) Object.assign(view, { language: dataset.language, code: view.code });
  if (dataset.output) view.onEdit = ({ formatted }) => (document.getElementById(dataset.output).innerHTML = formatted);
  if (id) codies[id] = view;
};

customElements.define(
  'site-page',
  class extends HTMLElement {
    connectedCallback() {
      this.querySelectorAll('codie, [codie]').forEach(mount);
    }
  },
);
