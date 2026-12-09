// Generates one route module per entry of scripts/route-spec.mjs into src/routes. Each module declares the search
// schema of its view with arktype, which @ark/aot precompiles: it composes the shared fragments with `.and()` and adds its own parameters.
//
// Usage: node scripts/generate-routes.mjs
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { FRAGMENTS, OWN_ENUMS, OWN_LITERALS, ownParameters, ROUTES } from './route-spec.mjs';

const routesDir = join(import.meta.dirname, '..', 'src', 'routes');

/** The literal name list in src/schema/EnumNames.ts of each enum. */
const ENUM_NAMES = {
	EventAttribute: 'EVENT_ATTRIBUTE_NAMES',
	LogLevel: 'LOG_LEVEL_NAMES',
	SortOrder: 'SORT_ORDER_NAMES'
};

/** @return The definition of an own parameter as an entry of an arktype object definition. */
function ownEntry([key, kind, variant], imports) {
	const quoted = /^[A-Za-z_$][\w$]*$/.test(key) ? key : `'${key}'`;
	switch (kind) {
		case 's':
			return `${quoted}: 'string?'`;
		case 'S':
			return `${quoted}: "string = ''"`;
		case 'b':
			return `${quoted}: 'boolean = false'`;
		case 'B':
			return `${quoted}: 'boolean = true'`;
		case 'o':
			return `${quoted}: 'boolean?'`;
		case 'n':
			return `${quoted}: 'number?'`;
		case 'N':
			return `${quoted}: 'number = 0'`;
		case 'a':
			imports.type = true;
			return `${quoted}: type('string[]').default(() => [])`;
		case 'l': {
			const values = OWN_LITERALS[variant % OWN_LITERALS.length];
			return `${quoted}: "${values.map(value => `'${value}'`).join(' | ')} = '${values[0]}'"`;
		}
		case 'e': {
			const [enumName, defaultEntry] = OWN_ENUMS[variant % OWN_ENUMS.length];
			imports.enumNames.add(ENUM_NAMES[enumName]);
			imports.enumType = true;
			return `${quoted}: enumType(${ENUM_NAMES[enumName]}, '${defaultEntry}')`;
		}
		case 'c':
			imports.snapshotRef = true;
			return `${quoted}: SNAPSHOT_REF`;
		case 'C':
			imports.snapshotRef = true;
			return `${quoted}: SNAPSHOT_REF.optional()`;
		case 'i':
			imports.type = true;
			return `${key}: type('string').or('number').pipe(String)`;
		case 'r':
			imports.rowRange = true;
			return `'${key}?': ROW_RANGE`;
	}
	throw new Error(`unknown kind ${kind}`);
}

/** @return The expression of the route's search schema. */
function schemaExpression(route, own, imports) {
	const entries = own.map(parameter => ownEntry(parameter, imports));
	const object = entries.length ? `{\n${entries.map(entry => `\t${entry}`).join(',\n')}\n}` : '';
	const fragments = route.fragments.map(fragment => FRAGMENTS[fragment].name);
	if (fragments.length === 0) {
		imports.type = true;
		return `type(${object || '{}'})`;
	}
	const chain = [fragments[0], ...fragments.slice(1).map(name => `.and(${name})`)];
	if (object) {
		chain.push(`.and(${object})`);
	}
	return chain.join('');
}

function storedSearchParams(route, own, imports) {
	if (route.fragments.includes('EVENT_FILTER')) {
		imports.eventFilterParams = true;
		return 'EVENT_FILTER_SEARCH_PARAMS';
	}
	if (route.fragments.length > 0 && route.index % 2 === 0) {
		imports.getSchemaKeys = true;
		return 'getSchemaKeys(searchSchema)';
	}
	const booleans = own.filter(([, kind]) => 'bBo'.includes(kind)).map(([key]) => `'${key}'`);
	return booleans.length ? `[${booleans.join(', ')}]` : undefined;
}

function routeModule(route) {
	const own = ownParameters(route);
	const imports = { enumNames: new Set() };
	const expression = schemaExpression(route, own, imports);
	const stored = storedSearchParams(route, own, imports);

	const schemaImports = new Map();
	const addImport = (module, name) => schemaImports.set(module, [...(schemaImports.get(module) ?? []), name]);
	for (const fragment of route.fragments) addImport(FRAGMENTS[fragment].module, FRAGMENTS[fragment].name);
	if (imports.snapshotRef) addImport('Snapshot', 'SNAPSHOT_REF');
	if (imports.eventFilterParams) addImport('EventFilter', 'EVENT_FILTER_SEARCH_PARAMS');
	if (imports.enumType) addImport('Enum', 'enumType');
	for (const names of imports.enumNames) addImport('EnumNames', names);
	if (imports.rowRange) addImport('RowRange', 'ROW_RANGE');
	if (imports.getSchemaKeys) addImport('utils', 'getSchemaKeys');

	const lines = [];
	if (imports.type) lines.push(`import { type } from 'arktype';`);
	lines.push(`import { defineView } from '../base/defineView.ts';`);
	lines.push(`import { loader${route.id} } from '../loaders/loader${route.id}.ts';`);
	for (const [module, names] of [...schemaImports.entries()].sort(([a], [b]) => a.localeCompare(b))) {
		lines.push(`import { ${[...new Set(names)].sort().join(', ')} } from '../schema/${module}.ts';`);
	}
	return `${lines.join('\n')}

const searchSchema = ${expression};

/** The ${route.name} view of the ${route.section} section. */
export const Route = defineView({
	path: '/${route.section}/${route.name}',
	view: () => import('../app/views/View${route.id}.ts'),
	searchSchema,
	loader: loader${route.id}${stored ? `,\n\tstoredSearchParams: ${stored}` : ''}
});
`;
}

rmSync(routesDir, { recursive: true, force: true });
mkdirSync(routesDir, { recursive: true });
for (const route of ROUTES) {
	writeFileSync(join(routesDir, `route${route.id}.ts`), routeModule(route));
}
console.log(`${ROUTES.length} route modules`);
