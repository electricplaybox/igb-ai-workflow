/*
 * Everything the page lists. Edit this file to add or change a link;
 * index.html draws it. Keep entries short: one line of what it is, one of
 * why it matters.
 *
 *   status: 'live' (anyone can open it), 'team' (needs electricplaybox org
 *   access), 'wip' (in progress, may change or break).
 */

const HUB = 'https://electricplaybox.github.io/igb/';
const REPO = 'https://github.com/electricplaybox/igb';

window.WORKFLOW = {

	// The loop, in order. Shown as the big numbered strip.
	steps: [
		{ title: 'Ideation', who: 'Team', text: 'A game idea in a sentence or two: the fantasy, what players do with their bodies, what the walls show.' },
		{ title: 'Concept', who: 'Team + AI', text: 'Concept frames and storyboards rendered with image models, laid out as a deck the team can react to.' },
		{ title: 'AI web prototype', who: 'Claude Code', text: 'Described in plain words to an agent working in the prototype hub. It starts from the template, so the standard show comes for free.' },
		{ title: 'Testing', who: 'Desk + box', text: 'Played at a desk with the built-in gamebox simulator, then in a real box through the web host, straight from GitHub Pages.' },
		{ title: 'Iteration', who: 'Team + Claude Code', text: 'Notes go back in plain language ("the ghosts are too fast"). Push to main and it is live everywhere a minute later.' },
	],

	// The two production routes the prototype forks into.
	routes: [
		{ title: 'Web production', text: 'Bring in production assets and ship the web game itself, packaged inside a Unity SDK scene by the web host.',
		  questions: ['How do we integrate hand-crafted assets?', 'Is there enough performance on the pod?', 'Is there enough memory?'] },
		{ title: 'Unity production', text: 'Restart on the Unity platform with the prototype as the spec: a mix of AI and hand-crafted work, packaged as a Unity game.',
		  questions: ['Is this any faster than before?'] },
	],

	// The AI tools in the loop and what each one does for us.
	tools: [
		{ name: 'Claude Code', role: 'Code, art and tooling', text: 'Writes and iterates the games, the shared show, the 3D scenes, test harnesses and the Unity host. Draws most art in code (canvas, three.js).' },
		{ name: 'ChatGPT images', role: 'Concept art and sprites', text: 'Storyboard frames, style references, sprite sheets and card art, in one chat per set so the style holds.' },
		{ name: 'ElevenLabs', role: 'Voices', text: 'Designed voices (never cloned from real actors) for hosts and villains, generated line by line from the game\'s script.' },
		{ name: 'Claude artifacts', role: 'Decks and storyboards', text: 'Storyboards, animatics and pitch decks as small web apps, with live games running in the slides and .pptx export.' },
		{ name: 'Open assets', role: 'Models and fonts', text: 'CC0 models (Quaternius mannequins), open fonts. Nothing copyrighted goes into the shared hub.' },
	],

	// Features we're developing. href = where to try it; docs = how it works.
	features: [
		{ name: 'Prototype hub', status: 'live', href: HUB, docs: REPO + '#readme',
		  text: 'Every web prototype in one menu, served from GitHub Pages. Pick a player count and play any game on three walls.' },
		{ name: 'Agent house rules', status: 'live', href: REPO + '/blob/main/CLAUDE.md', docs: REPO + '#for-the-team-making-and-updating-prototypes',
		  text: 'CLAUDE.md gives any teammate\'s agent the platform rules (template, tracking axes, reachable taps), so a short brief is enough.' },
		{ name: 'Showtime', status: 'live', href: HUB + '#show-debug', docs: REPO + '/blob/main/shared/showtime.js',
		  text: 'The standard 10-minute show every game gets: player picker, sting, title drop, clock, visor check, tutorial, scores, rank, leaderboard, replay.' },
		{ name: 'Desk simulator', status: 'live', href: HUB + '?players=3#temple-of-coins',
		  text: 'A little 3D gamebox under the walls stands in for tracking: walk with WASD, squat, jump, set height, gaze with the mouse, click to touch a wall.' },
		{ name: 'Virtual gamebox', status: 'live', href: HUB + 'gamebox.html?game=loop-island&play=1',
		  text: 'The real games running on the walls of a 3D room, with bot players driving the actual tracking input. Used live inside storyboards.' },
		{ name: 'IGB Studio', status: 'wip', href: HUB + 'studio.html?game=scene-demo', docs: REPO + '/blob/main/docs/studio.md',
		  text: 'A Unity-style scene editor for the 3D games: hierarchy, inspector, gizmos, model import (FBX/OBJ/glTF), render settings and wall cameras, with live edits in a running game.' },
		{ name: 'IGB Web Host', status: 'team', href: 'https://github.com/electricplaybox/igb-web-host-unity/releases', docs: 'https://github.com/electricplaybox/igb-web-host',
		  text: 'Runs the web hub unchanged inside the gamebox\'s Unity SDK (Electron or Vuplex), with tracking and wall touches passed through. No porting needed to test in a box.' },
		{ name: 'Unity port: Red Light Green Light', status: 'team', href: 'https://github.com/electricplaybox/igb-content-redlightgreenlight',
		  text: 'The web prototype ported to Unity line for line through a canvas-like renderer: a test of the Unity production route.' },
		{ name: 'Storyboard format', status: 'team',
		  text: 'A house format for storyboards and animatics (16:10 slides, IGB palette, rendered frames, live games in slides), reusable on any project. Ask the prototyping team for a link.' },
	],

	// Games on the hub menu. id = the hub's game id; icon defaults to assets/icons/<id>.png.
	games: [
		{ id: 'grub-o-tron', name: 'Fission Chips', text: 'Co-op kitchen in a glass diner over a 3D city. Walk up to a station to cook.' },
		{ id: 'red-light-green-light', name: 'Red Light Green Light', text: 'Survival classic: move on green, freeze on red, or you are out.' },
		{ id: 'temple-of-coins', name: 'Temple of Coins', text: 'A temple maze mapped 1:1 to the floor, with a Minotaur finale.' },
		{ id: 'dream-catcher', name: 'Dream Catcher', icon: null, text: 'Night village maze across three walls, catching snake-tail dreams before dawn.' },
		{ id: 'boogie-woods', name: 'GrooveWood', text: 'Musical forest sandbox: creatures sing on the beat when you stand in front of them.' },
		{ id: 'small-talk', name: 'Small Talk', text: 'Comedy-horror memory game at an office leaving do. Spot what changed.' },
		{ id: 'riddler-says', name: 'Riddler Says', text: 'Riddles, touch rules and movement rules on twenty little screens round the room.' },
		{ id: 'melody-canvas', name: 'Melody Canvas', text: 'A drawing instrument: the walls are paper and a playhead plays what you draw.' },
		{ id: 'loop-island', name: 'Sonic Dash', icon: 'sonic-dash', text: '3D three-lane speed runner.' },
		{ id: 'quill-relay', name: 'Sonic Classic', icon: 'sonic-classic', text: 'Side-on speedster relay round three walls.' },
		{ id: 'iron-stride', name: 'Sonic Robot', icon: 'sonic-robot', text: 'Cockpit-view walker: each half of the room drives a leg.' },
		{ id: 'twin-tail-tower', name: 'Tails Jump', icon: 'sonic-tails', text: 'Vertical climb round the room.' },
		{ id: 'tails-escape', name: 'Tails Escape', text: 'One pilot weaves through factory tunnels; the others vote at junctions.' },
		{ id: 'knuckles-quest', name: 'Knuckles Quest', text: '3D maze climb: run, leap, glide, collect emerald fragments.' },
		{ id: 'super-sonic-battle', name: 'Super Sonic Battle', text: 'Boss battle with a mid-game transformation and handovers.' },
		{ id: 'sonic-characters', name: 'Sonic Characters', text: 'Sandbox of every character model, built on IGB Studio scenes.' },
		{ id: 'show-debug', name: 'UX Demo', icon: 'show-debug', text: 'The standard show end to end, as a tiny stacking game (Wacky Stacky).' },
		{ id: 'gaze-test', name: 'Gaze Test', icon: 'gaze-test.svg', text: 'Shows where each player is looking, to check head-gaze input in a box.' },
	],
};
