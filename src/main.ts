import { ROUTES } from './router.ts';

if (typeof document === 'undefined') {
	// scripts/check.mjs runs the built entry chunk in Node to compare the validation results of the branches.
	void import('./selfCheck.ts').then(({ runSelfCheck }) => runSelfCheck(ROUTES));
} else {
	const path = location.pathname;
	const route = ROUTES.find(candidate => candidate.path === path) ?? ROUTES[0]!;
	const search = route.validateSearch(Object.fromEntries(new URLSearchParams(location.search)));
	route.load(search);
	void route.render(document.body);
}
