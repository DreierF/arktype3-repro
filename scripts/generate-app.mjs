// Generates the parts of the app that do not depend on the schema library:
// - src/enums: enum classes in the shape of generated enums
// - src/app: a component graph, a lazily loaded view per route and the app shell. It stands in for the rest of a real
//   app, which every route module reaches through imports. Its size drives the @ark/aot cold build time.
// - src/loaders: a module per route with route-specific code, which spaces the route modules in the entry chunk as
//   in a real bundle.
// - src/router.ts and src/samples.ts
//
// Every run writes the same files.
//
// Usage: node scripts/generate-app.mjs [components]   (default 3000)
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { mulberry32, ROUTES, samplesOf } from './route-spec.mjs';

const root = join(import.meta.dirname, '..');
const src = join(root, 'src');
const componentCount = Number(process.argv[2] ?? 3000);
const random = mulberry32(42);

const VOCABULARY = (
	'account action active added address alert album anchor annotation archive area asset author badge baseline ' +
	'branch build bundle button cache caption card category change channel chart check child clock code collapse ' +
	'column comment canvas compare component condition config connector content context count cover created ' +
	'dashboard data date default depth dependency description detail dialog diff directory disabled document duration ' +
	'editor element empty entry error event expand export exterior field file filter figure flag folder format ' +
	'group header health height hidden history icon identifier import index info input issue item key label language ' +
	'layout level limit line link list loading location log marker menu message method meter mode model module name ' +
	'node note option order origin owner page panel parent party path pattern percent period plugin position ' +
	'preview profile progress project property query range rating reason record remark release report request result ' +
	'review revision role row rule scope score search section selection server session setting severity size snapshot ' +
	'sort source spark stage state status step style summary table tag target task template test text thread time ' +
	'title toggle token tooltip total tree trend type unit update uptake user value version view warning widget width'
).split(' ');

function pick(list) {
	return list[Math.floor(random() * list.length)];
}

function between(min, max) {
	return min + Math.floor(random() * (max - min + 1));
}

function words(count) {
	return Array.from({ length: count }, () => pick(VOCABULARY)).join(' ');
}

function camel(count) {
	const parts = Array.from({ length: count }, () => pick(VOCABULARY));
	return parts[0] + parts.slice(1).map(part => part[0].toUpperCase() + part.slice(1)).join('');
}

function sentence() {
	const text = words(between(3, 9));
	return text[0].toUpperCase() + text.slice(1) + '.';
}

function write(path, content) {
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, content);
}

const pad = (n, width = 4) => String(n).padStart(width, '0');

// --- enums -------------------------------------------------------------------------------------------------------

const ENUMS = {
	EventKind: ['CREATED', 'MOVED', 'REVIEWED', 'IMPORTED', 'ARCHIVED', 'LINKED'],
	EventAttribute: ['ANY_EVENT', 'HAS_COMMENTS', 'HAS_ALERTS'],
	Visibility: ['ALL', 'EXCLUDED', 'HIDE_REJECTED', 'HIDE_ACCEPTED', 'NONE', 'ONLY_MARKED', 'ONLY_REJECTED', 'ONLY_ACCEPTED'],
	SortOrder: ['ASCENDING', 'DESCENDING'],
	TaskState: ['NEW', 'ACTIVE', 'DONE', 'APPROVED', 'DROPPED'],
	RunOutcome: ['SUCCEEDED', 'IGNORED', 'SKIPPED', 'FAILED', 'ERROR'],
	DisplayMode: ['COMPACT', 'NORMAL', 'DETAILED'],
	SearchScope: ['ALL', 'TEXT', 'COMMENTS', 'TAGS'],
	StateFilter: ['ALL', 'CHANGED', 'CHECKED', 'UNCHECKED'],
	LogLevel: ['DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL']
};

rmSync(join(src, 'enums'), { recursive: true, force: true });
write(
	join(src, 'enums', 'EnumClass.ts'),
	`/** An entry of an enum class. */
export type EnumEntry<E extends string> = { readonly name: E };

/** An enum class, which lists its entries in \`values\`. */
export type EnumClass<E extends string, T extends EnumEntry<E>> = { readonly values: readonly T[] };
`
);
for (const [name, entries] of Object.entries(ENUMS)) {
	const readable = entry =>
		entry
			.toLowerCase()
			.split('_')
			.map(part => part[0].toUpperCase() + part.slice(1))
			.join(' ');
	write(
		join(src, 'enums', `${name}.ts`),
		`/** Generated enum. Do not modify this file. */

export type ${name}Entry = ${entries.map(entry => `'${entry}'`).join(' | ')};

export class ${name}<N extends ${name}Entry = ${name}Entry> {
${entries.map((entry, index) => `\tstatic readonly ${entry} = new ${name}(${index}, '${entry}', '${readable(entry)}');`).join('\n')}
	static readonly values: ${name}[] = [
${entries.map(entry => `\t\t${name}.${entry}`).join(',\n')}
	];

	private constructor(
		public readonly ordinal: number,
		public readonly name: N,
		public readonly readableName: string
	) {}

	toString(): string {
		return this.name;
	}

	/** @return The enum entry of the given name. */
	public static valueOf(entry: ${name}Entry): ${name} {
		return ${name}[entry];
	}
}
`
	);
}

// --- components --------------------------------------------------------------------------------------------------

rmSync(join(src, 'app'), { recursive: true, force: true });
const componentName = i => `c${pad(i)}`;

function componentBody(i, dependencies) {
	const name = componentName(i);
	const labels = Array.from({ length: between(4, 12) }, () => `'${words(between(1, 3))}'`);
	const calls = dependencies.map(d => `${componentName(d)}(${pick(['result', 'input', 'label', 'result.slice(1)'])})`);
	const variant = i % 4;
	let body;
	if (variant === 0) {
		body = `\tlet result = input;
\tfor (const label of LABELS) {
\t\tif (result.length > ${between(20, 80)}) {
\t\t\tresult = result.slice(0, ${between(5, 30)}) + label;
\t\t} else {
\t\t\tresult = \`\${result} \${label}\`;
\t\t}
\t}
\tconst label = LABELS[input.length % LABELS.length] ?? '';
\treturn [result${calls.map(call => `, ${call}`).join('')}].join('${pick([' ', '-', '/', ': '])}');`;
	} else if (variant === 1) {
		body = `\tconst counts = new Map<string, number>();
\tfor (const word of input.split(' ')) {
\t\tcounts.set(word, (counts.get(word) ?? 0) + 1);
\t}
\tconst label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
\tconst result = LABELS.filter(entry => !counts.has(entry)).join(' ');
\treturn \`\${label}|\${result}\`${calls.map(call => ` + ${call}`).join('')};`;
	} else if (variant === 2) {
		body = `\tconst config = { title: '${sentence()}', count: ${between(1, 999)}, enabled: ${random() > 0.5} };
\tconst result = input.trim().toLowerCase();
\tconst label = LABELS.includes(result) ? config.title : String(config.count);
\tif (!config.enabled && result === '') {
\t\treturn '${sentence()}';
\t}
\treturn [label, result, ${calls.length ? calls.join(', ') : `'${words(2)}'`}].join('${pick([' ', '-', '/'])}');`;
	} else {
		body = `\tconst parts: string[] = [];
\tfor (let index = 0; index < Math.min(input.length, ${between(3, 12)}); index++) {
\t\tparts.push(LABELS[index % LABELS.length] + input.charAt(index));
\t}
\tconst result = parts.join('${pick(['', ' ', ','])}');
\tconst label = result.length > ${between(10, 50)} ? '${words(1)}' : '${words(1)}';
\treturn label + result${calls.map(call => ` + ${call}`).join('')};`;
	}
	return (
		dependencies.map(d => `import { ${componentName(d)} } from './C${pad(d)}.ts';\n`).join('') +
		(dependencies.length ? '\n' : '') +
		`const LABELS = [${labels.join(', ')}];\n\n/** ${sentence()} */\nexport function ${name}(input: string): string {\n${body}\n}\n`
	);
}

for (let i = 0; i < componentCount; i++) {
	const dependencies = new Set();
	const dependencyCount = i === 0 ? 0 : between(0, 3);
	for (let k = 0; k < dependencyCount; k++) dependencies.add(Math.max(0, i - between(1, 200)));
	write(join(src, 'app', 'components', `C${pad(i)}.ts`), componentBody(i, [...dependencies].filter(d => d < i)));
}

// --- views (lazily loaded, one per route) --------------------------------------------------------------------------

for (const route of ROUTES) {
	const partCount = between(4, 12);
	for (let p = 0; p < partCount; p++) {
		const dependencies = Array.from({ length: between(2, 4) }, () => between(0, componentCount - 1));
		write(
			join(src, 'app', 'views', `view${route.id}`, `Part${p}.ts`),
			[...new Set(dependencies)].map(d => `import { ${componentName(d)} } from '../../components/C${pad(d)}.ts';\n`).join('') +
				`\n/** ${sentence()} */\nexport function part${p}(input: string): string {\n` +
				`\treturn ['${sentence()}', ${[...new Set(dependencies)].map(d => `${componentName(d)}(input)`).join(', ')}].join('${pick([' ', '\\n', ' | '])}');\n}\n`
		);
	}
	write(
		join(src, 'app', 'views', `View${route.id}.ts`),
		Array.from({ length: partCount }, (_, p) => `import { part${p} } from './view${route.id}/Part${p}.ts';\n`).join('') +
			`\n/** Renders the ${route.section} ${route.name} view. */\nexport default function render(element: HTMLElement): void {\n` +
			`\telement.textContent = [${Array.from({ length: partCount }, (_, p) => `part${p}('${route.name}')`).join(', ')}].join('\\n');\n}\n`
	);
}

// --- app shell ----------------------------------------------------------------------------------------------------

const shellComponents = Array.from({ length: 40 }, (_, k) => componentCount - 1 - k * 3);
write(
	join(src, 'app', 'shell', 'navigation.ts'),
	`/** The views of the navigation menu. The shell prefetches a view when the user hovers its menu entry. */\nexport const VIEWS: Record<string, () => Promise<unknown>> = {\n` +
		ROUTES.map(route => `\t'${route.section}/${route.name}': () => import('../views/View${route.id}.ts')`).join(',\n') +
		'\n};\n'
);
write(
	join(src, 'app', 'shell', 'ViewRoot.ts'),
	shellComponents.map(d => `import { ${componentName(d)} } from '../components/C${pad(d)}.ts';\n`).join('') +
		`import { VIEWS } from './navigation.ts';\n\n` +
		`/** Renders the shell around a view and then the view itself. */\nexport async function renderView(element: HTMLElement, load: () => Promise<unknown>): Promise<void> {\n` +
		`\telement.dataset.shell = [${shellComponents.map(d => `${componentName(d)}('shell')`).join(', ')}].join('');\n` +
		`\tconst module = (await load()) as { default: (element: HTMLElement) => void };\n\tmodule.default(element);\n}\n\n` +
		`/** Loads the view of a menu entry ahead of time. */\nexport function prefetchView(name: string): void {\n\tvoid VIEWS[name]?.();\n}\n`
);

// --- loaders (one per route, in the entry chunk) -------------------------------------------------------------------

rmSync(join(src, 'loaders'), { recursive: true, force: true });
for (const route of ROUTES) {
	// log-uniform between 2 KB and 20 KB, about 8 KB on average
	const targetBytes = Math.round(2000 * Math.pow(10, random()));
	const dependencies = [...new Set([between(0, componentCount - 1), between(0, componentCount - 1)])];
	let columns = '';
	let messages = '';
	const messageKeys = new Set();
	while (columns.length + messages.length < targetBytes) {
		columns += `\t{ id: '${words(2).replace(' ', '-')}', title: '${words(between(1, 3))}', width: ${between(40, 400)}, sortable: ${random() > 0.5} },\n`;
		let key = camel(between(2, 3));
		if (messageKeys.has(key)) key += messageKeys.size;
		messageKeys.add(key);
		messages += `\t'${key}': '${sentence()}',\n`;
	}
	write(
		join(src, 'loaders', `loader${route.id}.ts`),
		dependencies.map(d => `import { ${componentName(d)} } from '../app/components/C${pad(d)}.ts';\n`).join('') +
			`\nconst COLUMNS = [\n${columns}];\n\nconst MESSAGES: Record<string, string> = {\n${messages}};\n\n` +
			`/** Loads the data of the ${route.section} ${route.name} view. */\nexport function loader${route.id}(search: Record<string, unknown>): string[] {\n` +
			`\tconst visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));\n` +
			`\treturn visible.map(column => MESSAGES[column.id] ?? ${dependencies.map(d => `${componentName(d)}(column.title)`).join(' + ')});\n}\n`
	);
}

// --- router and samples -------------------------------------------------------------------------------------------

write(
	join(src, 'router.ts'),
	`// Generated by scripts/generate-app.mjs. The route tree of the app.\n` +
		ROUTES.map(route => `import { Route as route${route.id} } from './routes/route${route.id}.ts';\n`).join('') +
		`\n/** Every view route of the app. */\nexport const ROUTES = [\n${ROUTES.map(route => `\troute${route.id}`).join(',\n')}\n];\n`
);
write(
	join(src, 'samples.ts'),
	`// Generated by scripts/generate-app.mjs. Searches that src/selfCheck.ts validates with each route.\n\n` +
		`/** Per route path, named sample searches. */\nexport const SAMPLES: Record<string, Record<string, Record<string, unknown>>> = {\n` +
		ROUTES.map(route => `\t'/${route.section}/${route.name}': ${JSON.stringify(samplesOf(route))}`).join(',\n') +
		'\n};\n'
);

console.log(`${componentCount} components, ${ROUTES.length} views and loaders`);
