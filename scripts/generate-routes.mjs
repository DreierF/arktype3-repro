// Generates one route module per entry of scripts/route-spec.mjs into src/routes. Each module declares the search
// schema of its view with valibot: it spreads the entries of the shared fragments and adds its own parameters.
//
// Usage: node scripts/generate-routes.mjs
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { FRAGMENTS, OWN_ENUMS, OWN_LITERALS, ownParameters, ROUTES } from './route-spec.mjs';

const routesDir = join(import.meta.dirname, '..', 'src', 'routes');

/** @return The definition of an own parameter as an entry of a valibot object. */
function ownEntry([key, kind, variant], imports) {
	const quoted = /^[A-Za-z_$][\w$]*$/.test(key) ? key : `'${key}'`;
	switch (kind) {
		case 's':
			return `${quoted}: v.optional(v.string())`;
		case 'S':
			return `${quoted}: v.optional(v.string(), '')`;
		case 'b':
			return `${quoted}: v.optional(v.boolean(), false)`;
		case 'B':
			return `${quoted}: v.optional(v.boolean(), true)`;
		case 'o':
			return `${quoted}: v.optional(v.boolean())`;
		case 'n':
			return `${quoted}: v.optional(v.number())`;
		case 'N':
			return `${quoted}: v.optional(v.number(), 0)`;
		case 'a':
			return `${quoted}: v.optional(v.array(v.string()), () => [])`;
		case 'l': {
			const values = OWN_LITERALS[variant % OWN_LITERALS.length];
			return `${quoted}: v.optional(v.picklist([${values.map(value => `'${value}'`).join(', ')}]), '${values[0]}')`;
		}
		case 'e': {
			const [enumName, defaultEntry] = OWN_ENUMS[variant % OWN_ENUMS.length];
			imports.enums.add(enumName);
			imports.enumType = true;
			return `${quoted}: enumType(${enumName}, ${enumName}.${defaultEntry})`;
		}
		case 'c':
			imports.snapshotRef = true;
			return `${quoted}: SNAPSHOT_REF`;
		case 'C':
			imports.snapshotRef = true;
			return `${quoted}: v.optional(SNAPSHOT_REF)`;
		case 'i':
			return `${key}: v.pipe(v.union([v.string(), v.number()]), v.transform(String))`;
		case 'r':
			imports.rowRange = true;
			return `${key}: v.optional(ROW_RANGE)`;
	}
	throw new Error(`unknown kind ${kind}`);
}

/** @return The expression of the route's search schema. */
function schemaExpression(route, own, imports) {
	const fragments = route.fragments.map(fragment => FRAGMENTS[fragment].name);
	if (fragments.length === 1 && own.length === 0) {
		return fragments[0];
	}
	imports.searchObject = true;
	const entries = [...fragments.map(name => `...${name}.entries`), ...own.map(parameter => ownEntry(parameter, imports))];
	if (own.length > 0) {
		imports.v = true;
	}
	return `searchObject({\n${entries.map(entry => `\t${entry}`).join(',\n')}\n})`;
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
	const imports = { enums: new Set() };
	const expression = schemaExpression(route, own, imports);
	const stored = storedSearchParams(route, own, imports);

	const schemaImports = new Map();
	const addImport = (module, name) => schemaImports.set(module, [...(schemaImports.get(module) ?? []), name]);
	for (const fragment of route.fragments) addImport(FRAGMENTS[fragment].module, FRAGMENTS[fragment].name);
	if (imports.snapshotRef) addImport('Snapshot', 'SNAPSHOT_REF');
	if (imports.eventFilterParams) addImport('EventFilter', 'EVENT_FILTER_SEARCH_PARAMS');
	if (imports.enumType) addImport('Enum', 'enumType');
	if (imports.rowRange) addImport('RowRange', 'ROW_RANGE');
	if (imports.getSchemaKeys) addImport('utils', 'getSchemaKeys');
	if (imports.searchObject) addImport('utils', 'searchObject');

	const lines = [];
	lines.push(`import { defineView } from '../base/defineView.ts';`);
	for (const enumName of [...imports.enums].sort()) lines.push(`import { ${enumName} } from '../enums/${enumName}.ts';`);
	lines.push(`import { loader${route.id} } from '../loaders/loader${route.id}.ts';`);
	for (const [module, names] of [...schemaImports.entries()].sort(([a], [b]) => a.localeCompare(b))) {
		lines.push(`import { ${[...new Set(names)].sort().join(', ')} } from '../schema/${module}.ts';`);
	}
	if (imports.v) lines.push(`import * as v from 'valibot';`);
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
