// Session 2: dynamic rendering using ES6 features

const skills = [
	'HTML',
	'CSS',
	'JavaScript',
	'Tailwind',
	'React',
	'Git'
];

const projects = [
	{ title: 'Landing Page', desc: 'Static → Tailwind rebuild', featured: true },
	{ title: 'Todo App', desc: 'React + state demo', featured: false },
	{ title: 'API Consumer', desc: 'Fetch and display JSON', featured: true }
];

const el = selector => document.querySelector(selector);

const renderSkills = () => {
	const container = el('#skills-list');
	// .map to transform array into HTML
	container.innerHTML = skills.map(s => `
		<div class="bg-white rounded p-3 text-center shadow-sm">${s}</div>
	`).join('');
    el('#add-skill').addEventListener('click', () => {
    const input = el('#skill-input');
    if (input.value) {
        // Using spread operator instead of .push (React style)
        const newSkills = [...skills, input.value]; 
        // Update the global array (if you change skills to 'let')
        skills.push(input.value); 
        renderSkills(); // Re-render the UI
        input.value = '';
    }
});
};

const renderProjects = () => {
	const container = el('#projects-list');
	// Use .filter to get featured projects first
	const featured = projects.filter(p => p.featured);
	const others = projects.filter(p => !p.featured);
	const ordered = [...featured, ...others];

	container.innerHTML = ordered.map(p => `
		<article class="bg-white p-4 rounded shadow-sm">
			<h5 class="font-semibold">${p.title}</h5>
			<p class="text-slate-600 text-sm">${p.desc}</p>
			<div class="mt-3 text-xs text-slate-500">${p.featured ? 'Featured' : 'Standard'}</div>
		</article>
	`).join('');
};

document.addEventListener('DOMContentLoaded', () => {
	renderSkills();
	renderProjects();

	// Small console demos
	const greet = name => `Hello, ${name}!`;
	console.log(greet('Student')); // template literal + arrow fn

	// Demonstrate .map usage separately
	const upper = skills.map(s => s.toUpperCase());
	console.log('Uppercase skills:', upper);
});

