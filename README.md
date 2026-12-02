# IGB AI Workflow

A one-page site documenting how Immersive Gamebox prototypes are made with AI
agents, with links to the platform features we're developing and the games on
the prototype hub.

**Live:** https://electricplaybox.github.io/igb-ai-workflow/

## Editing

Everything listed on the page (workflow steps, production routes, AI tools,
features, games) lives in [`data.js`](data.js). Add or change an entry there
and push to `main`; GitHub Pages republishes in a minute or two. `index.html`
holds the layout and copy around it.

Game icons load from the live hub (`electricplaybox.github.io/igb/assets/icons/<id>.png`),
so nothing needs copying here when a game gets an icon.

To preview locally:

```bash
python3 -m http.server 4400
```

then open http://localhost:4400.

## Related

- Prototype hub: https://github.com/electricplaybox/igb (live at https://electricplaybox.github.io/igb/)
- IGB Web Host builds: https://github.com/electricplaybox/igb-web-host-unity/releases
