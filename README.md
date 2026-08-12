# RHEL 10 Installation Simulator

A self-contained, browser-based **RHEL 10 installation walkthrough** for demonstrations, training pages, and documentation. It is a static HTML/CSS/JavaScript site: there is no backend, build step, login, analytics, or package installation.

> **Important:** This is an unofficial educational UI simulation. It does not boot, install, configure, or download Red Hat Enterprise Linux. No device disks, files, network interfaces, or real accounts are accessed.

## Included experience

- Welcome language choice and guided sample configuration
- An installation-summary screen with configurable tiles
- Safe simulated choices for locale, time zone, keyboard, virtual disk, storage layout, software, network, subscription, root, and user creation
- Required-choice checks before a simulated install can begin
- Animated installation log and progress flow
- Completion/reboot simulation
- Responsive, keyboard-accessible UI with reduced-motion support
- `?embed=1` compact mode for iframe embeds

Everything runs in the current tab. Form values are held only in JavaScript memory for the session and are never sent to a server.

## Run locally

No dependency installation is required. Open `index.html` in a browser, or serve the folder with a lightweight static server:

```bash
cd rhel10-installer-simulator
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Publish with GitHub Pages

1. Create a new GitHub repository, for example `rhel10-installer-simulator`.
2. Upload all files in this folder to the repository root:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `.nojekyll`
3. In the GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select your deployment branch (usually `main`) and the **`/ (root)`** folder, then save.
6. Once deployed, GitHub will show a URL similar to:

   ```text
   https://YOUR-GITHUB-USERNAME.github.io/rhel10-installer-simulator/
   ```

For a repository named `YOUR-GITHUB-USERNAME.github.io`, the URL will instead be:

```text
https://YOUR-GITHUB-USERNAME.github.io/
```

The project has no special GitHub Pages configuration and does not need a build workflow.

## Embed in Blogger

In Blogger, open the post or page editor, switch to **HTML view**, and paste this snippet. Replace the placeholder URL with your GitHub Pages URL.

```html
<div style="max-width: 1240px; margin: 24px auto;">
  <iframe
    src="https://YOUR-GITHUB-USERNAME.github.io/rhel10-installer-simulator/?embed=1"
    title="RHEL 10 Installation Simulator"
    loading="lazy"
    style="display: block; width: 100%; height: 920px; border: 0; border-radius: 14px; background: #eef1ef;"
  ></iframe>
</div>
```

### Suggested adjustments

- Use `height: 1020px` if your Blogger content column is narrow or you want to avoid an inner scrollbar on phones.
- Remove `?embed=1` if you want the full standalone header treatment inside the iframe.
- If Blogger removes the iframe in the visual editor, paste it in **HTML view**, save, and then preview the post.

## Customize

| What to change | Where |
| --- | --- |
| Default language, time zone, and host name | `freshState()` in `app.js` |
| Guided sample choices | `applyGuidedDefaults()` in `app.js` |
| Installation log entries | `INSTALL_STEPS` in `app.js` |
| Installer wording and tile labels | `app.js` render functions |
| Colors, spacing, and responsive behavior | `styles.css` |
| Browser title and page description | `index.html` |

## File structure

```text
rhel10-installer-simulator/
├── .nojekyll        # Makes GitHub Pages serve the static files as-is
├── app.js            # Simulator state, screens, dialogs, and interaction logic
├── index.html        # Static page shell
├── styles.css        # Self-contained visual design and responsive styles
└── README.md         # Deployment and embedding guide
```

## Attribution and naming

“RHEL” and “Red Hat” are trademarks of Red Hat, Inc. This demo uses the name descriptively to communicate the intended training scenario. Before publishing publicly, keep the included unofficial/educational disclaimer and follow the applicable trademark and brand-use guidance.
