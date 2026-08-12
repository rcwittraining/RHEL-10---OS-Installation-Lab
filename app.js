/*
  RHEL 10 Installation Simulator
  This is a UI-only, client-side teaching/demo experience. It makes no network
  requests and does not install an operating system.
*/

const app = document.getElementById("main-content");
const dialog = document.getElementById("config-dialog");
const toastRegion = document.getElementById("toast-region");
const query = new URLSearchParams(window.location.search);

if (query.get("embed") === "1" || query.get("embedded") === "true") {
  document.body.classList.add("is-embed");
}

const LANGUAGES = [
  "English (United States)",
  "English (United Kingdom)",
  "Deutsch (Deutschland)",
  "Español (España)",
  "Français (France)",
  "Italiano (Italia)",
  "日本語 (日本)",
  "한국어 (대한민국)",
  "Português (Brasil)",
  "简体中文 (中国)",
];

const KEYBOARDS = [
  "English (US)",
  "English (UK)",
  "German", 
  "Spanish",
  "French",
  "Japanese",
];

const TIMEZONES = [
  "Asia/Kolkata",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Australia/Sydney",
  "UTC",
];

const INSTALL_STEPS = [
  { text: "Validating selected installation media", short: "Validating installation media" },
  { text: "Creating automatic storage layout on Virtual Disk 0", short: "Preparing storage" },
  { text: "Formatting /boot, swap, and root volumes", short: "Formatting volumes" },
  { text: "Deploying base RHEL 10 runtime", short: "Deploying base system" },
  { text: "Installing selected software environment", short: "Installing software" },
  { text: "Applying locale and keyboard configuration", short: "Applying localization" },
  { text: "Configuring network and host name", short: "Configuring network" },
  { text: "Creating requested user account", short: "Creating account" },
  { text: "Writing boot loader configuration", short: "Configuring boot loader" },
  { text: "Finalizing installation and syncing virtual disk", short: "Finalizing installation" },
];

const ICONS = {
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  check: '<path d="m5 12 4.2 4.2L19 6.5"/>',
  close: '<path d="m7 7 10 10M17 7 7 17"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5c2.2 2.35 3.35 5.18 3.35 8.5S14.2 18.15 12 20.5c-2.2-2.35-3.35-5.18-3.35-8.5S9.8 5.85 12 3.5Z"/>',
  keyboard: '<rect x="3" y="6.5" width="18" height="11" rx="2"/><path d="M6.5 10h.01M9.5 10h.01M12.5 10h.01M15.5 10h.01M18 10h.01M7 14h6M16.5 14h1.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.4 2"/>',
  disk: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8 7h8M8 16h.01M11 16h5"/>',
  network: '<path d="M4 12.5a11.5 11.5 0 0 1 16 0M7 15.5a7.3 7.3 0 0 1 10 0M10 18.4a3 3 0 0 1 4 0"/><circle cx="12" cy="20" r=".8" fill="currentColor" stroke="none"/>',
  package: '<path d="m12 3 8 4.4v9.2L12 21l-8-4.4V7.4L12 3Z"/><path d="m4.2 7.5 7.8 4.4 7.8-4.4M12 12v9"/>',
  key: '<circle cx="8.2" cy="15.8" r="3.3"/><path d="m10.6 13.4 7.1-7.1 2.2 2.2-1.8 1.8 1.2 1.2-2 2-1.2-1.2-2.5 2.5"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.75-3.6 3.2-5.5 7.5-5.5s6.75 1.9 7.5 5.5"/>',
  server: '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/>',
  receipt: '<path d="M6 3.5h12v17L15 19l-3 1.5L9 19l-3 1.5v-17Z"/><path d="M9 8h6M9 12h6"/>',
  warning: '<path d="M12 4 21 20H3L12 4Z"/><path d="M12 9v4.5M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
  terminal: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="m7 10 2.5 2L7 14M12.5 15h4"/>',
  play: '<path d="m9 5 10 7-10 7V5Z" fill="currentColor" stroke="none"/>',
  refresh: '<path d="M20 6v5h-5M4 18v-5h5"/><path d="M18.2 11a6.7 6.7 0 0 0-11.4-2.5L5 10M5.8 13A6.7 6.7 0 0 0 17.2 15l1.8-1.5"/>',
  shield: '<path d="M12 3.5 19 6v5.3c0 4.25-2.8 7.7-7 9.2-4.2-1.5-7-4.95-7-9.2V6l7-2.5Z"/><path d="m8.7 12 2.1 2.1 4.6-4.6"/>',
  spark: '<path d="m12 3 1.35 5.65L19 10l-5.65 1.35L12 17l-1.35-5.65L5 10l5.65-1.35L12 3ZM19 16l.62 2.38L22 19l-2.38.62L19 22l-.62-2.38L16 19l2.38-.62L19 16Z"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>',
};

function icon(name, className = "") {
  const paths = ICONS[name] || ICONS.info;
  return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths}</svg>`;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  }[character]));
}

function optionList(items, selected) {
  return items
    .map((item) => `<option value="${escapeHTML(item)}" ${item === selected ? "selected" : ""}>${escapeHTML(item)}</option>`)
    .join("");
}

function freshState() {
  return {
    screen: "welcome",
    language: "English (United States)",
    keyboard: "English (US)",
    timezone: "Asia/Kolkata",
    timeSync: true,
    destination: null,
    storageMethod: "Automatic",
    software: "Server with GUI",
    network: true,
    hostname: "rhel10-lab.local",
    subscription: "Not registered",
    rootSet: false,
    rootPassword: "",
    rootSsh: false,
    user: {
      fullName: "",
      username: "",
      password: "",
      admin: true,
    },
    progress: 0,
    installIndex: 0,
    logs: [],
    fast: false,
  };
}

let state = freshState();
let installTimer = null;
let lastDialogType = "";
let lastDialogTrigger = null;

function getReadiness() {
  const missing = [];
  const hasCredentials = state.rootSet || Boolean(state.user.password);

  if (!state.destination) missing.push("an installation destination");
  if (!hasCredentials) missing.push("an account access method");

  return { ready: missing.length === 0, missing, hasCredentials };
}

function reviewedSettingsCount() {
  const hasCredentials = state.rootSet || Boolean(state.user.password);
  return [
    state.language,
    state.keyboard,
    state.timezone,
    state.destination,
    typeof state.network === "boolean",
    state.hostname,
    state.subscription,
    state.software,
    hasCredentials,
  ].filter(Boolean).length;
}

function userConfigured() {
  return Boolean(state.user.fullName && state.user.username && state.user.password);
}

function applyGuidedDefaults() {
  state.destination = "Virtual Disk 0 — 40 GiB";
  state.storageMethod = "Automatic";
  state.software = "Server with GUI";
  state.network = true;
  state.hostname = "rhel10-lab.local";
  state.user = {
    fullName: "Demo Administrator",
    username: "demo",
    password: "rhel10demo",
    admin: true,
  };
}

function pageTop() {
  try {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch {
    window.scrollTo(0, 0);
  }
}

function render() {
  if (state.screen === "welcome") {
    app.innerHTML = renderWelcome();
  } else if (state.screen === "summary") {
    app.innerHTML = renderSummary();
  } else if (state.screen === "installing") {
    app.innerHTML = renderInstalling();
  } else if (state.screen === "complete") {
    app.innerHTML = renderComplete();
  }
}

function renderWelcome() {
  return `
    <section class="welcome-layout" aria-labelledby="welcome-title">
      <aside class="welcome-hero">
        <div class="hero-inner">
          <span class="hero-system-label">rhel-10.0-x86_64 / simulated media</span>
          <div>
            <p class="hero-kicker">Interactive installer lab</p>
            <h1 class="hero-title">Learn the install flow without touching a server.</h1>
            <p class="hero-copy">A faithful, browser-only walkthrough of the key decisions in a RHEL 10 deployment.</p>
          </div>
          <div class="hero-meta" aria-label="Simulator features">
            <span>Guided decisions</span>
            <span>Safe demo data</span>
            <span>Works offline</span>
          </div>
        </div>
      </aside>

      <section class="welcome-panel">
        <p class="eyebrow">RHEL 10 installation simulator</p>
        <h1 id="welcome-title">Welcome to the installer.</h1>
        <p>Choose a language for this simulation, then review your installation choices before starting the guided setup.</p>

        <label class="field-label" for="welcome-language">Installation language</label>
        <div class="select-wrap">
          <select id="welcome-language" aria-describedby="language-note">
            ${optionList(LANGUAGES, state.language)}
          </select>
        </div>
        <div class="language-note" id="language-note">
          ${icon("info")}
          <span>This changes the simulator interface preference only; it does not download language packs.</span>
        </div>

        <div class="welcome-actions">
          <button class="primary-button" type="button" data-action="continue-summary">
            Review installation choices ${icon("arrowRight", "button-icon")}
          </button>
          <button class="tertiary-button" type="button" data-action="guided-welcome">
            ${icon("spark", "button-icon")} Load a guided sample
          </button>
        </div>

        <p class="welcome-disclaimer">This unofficial training experience is a visual simulation, not a Red Hat installer or a bootable image.</p>
      </section>
    </section>
  `;
}

function renderStepper(active) {
  const steps = [
    { label: "Welcome", icon: "check", state: active === "summary" || active === "installing" || active === "complete" ? "done" : "active" },
    { label: "Review configuration", icon: active === "summary" ? "play" : "check", state: active === "summary" ? "active" : active === "installing" || active === "complete" ? "done" : "future" },
    { label: "Install system", icon: active === "installing" ? "play" : "terminal", state: active === "installing" ? "active" : active === "complete" ? "done" : "future" },
    { label: "Finish", icon: "check", state: active === "complete" ? "active" : "future" },
  ];

  return `
    <aside class="stepper" aria-label="Installation progress">
      <p class="stepper-title">Installation path</p>
      <ol class="step-list">
        ${steps.map((step) => `
          <li class="step-item is-${step.state}">
            <span class="step-icon">${icon(step.icon)}</span>
            <span>${step.label}</span>
          </li>
        `).join("")}
      </ol>
    </aside>
  `;
}

function summaryCard({ type, iconName, title, value, status, statusType = "", required = false, complete = false }) {
  const classNames = ["summary-card"];
  if (required) classNames.push("is-required");
  if (complete) classNames.push("is-complete");

  return `
    <button class="${classNames.join(" ")}" type="button" data-action="open-dialog" data-dialog="${type}" aria-label="Configure ${escapeHTML(title)}. Current value: ${escapeHTML(value)}">
      <span class="card-icon">${icon(iconName)}</span>
      <span class="card-copy">
        <span class="card-title">${escapeHTML(title)}</span>
        <span class="card-value">${escapeHTML(value)}</span>
        <span class="card-status ${statusType}">${escapeHTML(status)}</span>
      </span>
      <span class="card-chevron">${icon("chevron")}</span>
    </button>
  `;
}

function renderSummary() {
  const readiness = getReadiness();
  const reviewCount = reviewedSettingsCount();
  const rootStatus = state.rootSet ? "Configured" : "Optional";
  const rootValue = state.rootSet ? "Root password is set" : "No root password configured";
  const userStatus = userConfigured() ? "Configured" : readiness.hasCredentials ? "Optional" : "Required";
  const userValue = userConfigured() ? `${state.user.fullName} (${state.user.username})` : "Create a user or set a root password";
  const networkValue = `${state.network ? "Connected" : "Disconnected"} · ${state.hostname}`;
  const remainingLabel = readiness.missing.length === 1
    ? "One quick choice remains."
    : `${readiness.missing.length} quick choices remain.`;
  const readinessCopy = readiness.ready
    ? `<strong>Ready to begin.</strong> Your simulated disk and account access have been configured.`
    : `<strong>${remainingLabel}</strong> Choose ${readiness.missing.join(" and ")} before beginning.`;

  return `
    <section class="summary-shell" aria-labelledby="summary-title">
      ${renderStepper("summary")}
      <div class="summary-content">
        <header class="summary-header">
          <div>
            <p class="eyebrow">RHEL 10 · simulated installer</p>
            <h1 class="screen-title" id="summary-title">Installation Summary</h1>
            <p class="screen-description">Review each tile to tailor this safe, virtual installation. Nothing on your device will be formatted or changed.</p>
          </div>
          <div class="review-counter" aria-label="${reviewCount} of 9 settings reviewed">
            <strong>${reviewCount} / 9</strong>
            <span>settings reviewed</span>
          </div>
        </header>

        <div class="readiness-banner ${readiness.ready ? "is-ready" : ""}" role="status">
          <span class="banner-icon">${icon(readiness.ready ? "check" : "warning")}</span>
          <span>${readinessCopy}</span>
          ${readiness.ready ? "" : `<button class="tertiary-button" type="button" data-action="apply-guided-defaults">Use guided demo setup</button>`}
        </div>

        <div class="config-groups">
          <section class="config-group" aria-labelledby="localization-heading">
            <h2 class="config-group-heading" id="localization-heading">Localization</h2>
            <div class="card-grid">
              ${summaryCard({ type: "language", iconName: "globe", title: "Language Support", value: state.language, status: "Configured", statusType: "complete", complete: true })}
              ${summaryCard({ type: "keyboard", iconName: "keyboard", title: "Keyboard", value: state.keyboard, status: "Configured", statusType: "complete", complete: true })}
              ${summaryCard({ type: "datetime", iconName: "clock", title: "Time & Date", value: `${state.timezone} · ${state.timeSync ? "Network time" : "Manual time"}`, status: "Configured", statusType: "complete", complete: true })}
            </div>
          </section>

          <section class="config-group" aria-labelledby="system-heading">
            <h2 class="config-group-heading" id="system-heading">System</h2>
            <div class="card-grid">
              ${summaryCard({ type: "destination", iconName: "disk", title: "Installation Destination", value: state.destination || "Select a simulated disk", status: state.destination ? state.storageMethod : "Required", statusType: state.destination ? "complete" : "required", required: !state.destination, complete: Boolean(state.destination) })}
              ${summaryCard({ type: "network", iconName: "network", title: "Network & Host Name", value: networkValue, status: state.network ? "Connected" : "Offline", statusType: state.network ? "complete" : "", complete: state.network })}
              ${summaryCard({ type: "subscription", iconName: "receipt", title: "Subscription", value: state.subscription, status: "Demo setting", statusType: "complete", complete: true })}
            </div>
          </section>

          <section class="config-group" aria-labelledby="software-heading">
            <h2 class="config-group-heading" id="software-heading">Software</h2>
            <div class="card-grid">
              ${summaryCard({ type: "software", iconName: "package", title: "Software Selection", value: state.software, status: "Configured", statusType: "complete", complete: true })}
            </div>
          </section>

          <section class="config-group" aria-labelledby="users-heading">
            <h2 class="config-group-heading" id="users-heading">User Settings</h2>
            <div class="card-grid">
              ${summaryCard({ type: "root", iconName: "key", title: "Root Account", value: rootValue, status: rootStatus, statusType: state.rootSet ? "complete" : "", complete: state.rootSet })}
              ${summaryCard({ type: "user", iconName: "user", title: "User Creation", value: userValue, status: userStatus, statusType: userConfigured() ? "complete" : readiness.hasCredentials ? "" : "required", required: !readiness.hasCredentials, complete: userConfigured() })}
            </div>
          </section>
        </div>

        <div class="install-bar">
          <div class="install-bar-copy">
            <strong>${readiness.ready ? "Configuration is ready for the simulated install." : "Required items must be completed before installation."}</strong>
            <span>${readiness.ready ? "You can return to any tile before starting." : "No physical disks or credentials are ever used by this demo."}</span>
          </div>
          <div class="install-bar-actions">
            <button class="tertiary-button" type="button" data-action="back-welcome">Back</button>
            <button class="primary-button" type="button" data-action="begin-install" ${readiness.ready ? "" : "disabled"}>
              Begin Installation ${icon("arrowRight", "button-icon")}
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderInstalling() {
  const total = INSTALL_STEPS.length;
  const currentStep = INSTALL_STEPS[Math.min(state.installIndex, total - 1)];
  const logLines = state.logs.slice(-5);
  const logHTML = logLines.map((line) => `<span class="log-line">${escapeHTML(line.text)}</span>`).join("");
  const currentHTML = state.installIndex < total
    ? `<span class="log-line is-current">${escapeHTML(currentStep.short)}…</span>`
    : `<span class="log-line is-current">Verifying completed setup…</span>`;

  return `
    <section class="installing-layout" aria-labelledby="installing-title">
      <article class="installing-panel">
        <div class="installing-titlebar">
          <span><i class="pulse-dot" aria-hidden="true"></i> SIMULATED INSTALLATION IN PROGRESS</span>
          <small>virtual-disk-0 / safe-demo</small>
        </div>
        <div class="installing-main">
          <p class="eyebrow">Step ${Math.min(state.installIndex + 1, total)} of ${total}</p>
          <h1 id="installing-title">Building your RHEL 10 environment</h1>
          <p>Follow the progress below. This animation represents the installer workflow only; no files are written to your computer.</p>

          <div class="progress-cluster" aria-label="Installation progress: ${state.progress}%">
            <div class="progress-label"><span>${escapeHTML(currentStep.short)}</span><strong>${state.progress}%</strong></div>
            <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${state.progress}">
              <div class="progress-fill" style="width: ${state.progress}%"></div>
            </div>
          </div>

          <div class="log-window" aria-label="Simulated installer activity log">
            ${logHTML || '<span class="log-line">Initializing guided setup queue</span>'}
            ${currentHTML}
          </div>

          <div class="installing-actions">
            <small>${state.fast ? "Demo speed enabled" : "Typical demo duration: about 8 seconds"}</small>
            <button class="secondary-button" type="button" data-action="speed-up" ${state.fast ? "disabled" : ""}>
              ${icon("spark", "button-icon")} Speed up demo
            </button>
          </div>
        </div>
      </article>
    </section>
  `;
}

function renderComplete() {
  const account = userConfigured() ? state.user.username : "root";
  return `
    <section class="complete-layout" aria-labelledby="complete-title">
      <article class="complete-panel">
        <div class="complete-content">
          <div class="complete-seal">${icon("check")}</div>
          <p class="eyebrow">Simulation complete</p>
          <h1 id="complete-title">Your RHEL 10 lab is ready.</h1>
          <p>The simulated installer completed its configuration workflow. In a real environment, the next step would boot into the newly installed system.</p>

          <ul class="complete-summary" aria-label="Installation simulation summary">
            <li><span>Target</span><strong>${escapeHTML(state.destination || "Virtual Disk 0")}</strong></li>
            <li><span>Environment</span><strong>${escapeHTML(state.software)}</strong></li>
            <li><span>Account</span><strong>${escapeHTML(account)}</strong></li>
          </ul>

          <div class="complete-actions">
            <button class="primary-button" type="button" data-action="reboot">
              ${icon("refresh", "button-icon")} Reboot simulator
            </button>
            <button class="secondary-button" type="button" data-action="view-summary">Review choices</button>
          </div>
          <p class="complete-footnote">No virtual machine, disk, operating system, or user account was actually created.</p>
        </div>
      </article>
    </section>
  `;
}

function dialogShell({ type, kicker, title, intro, body, primaryLabel = "Save changes", save = true }) {
  return `
    <div class="dialog-shell" data-dialog-type="${type}">
      <header class="dialog-header">
        <div>
          <p class="dialog-kicker">${escapeHTML(kicker)}</p>
          <h2 id="dialog-title">${escapeHTML(title)}</h2>
        </div>
        <button class="icon-button" type="button" data-action="close-dialog" aria-label="Close ${escapeHTML(title)}">${icon("close")}</button>
      </header>
      <div class="dialog-body">
        ${intro ? `<p class="dialog-intro">${intro}</p>` : ""}
        ${body}
        <p class="error-message" id="dialog-error" role="alert"></p>
      </div>
      <footer class="dialog-footer">
        <button class="secondary-button" type="button" data-action="close-dialog">${save ? "Cancel" : "Close"}</button>
        ${save ? `<button class="primary-button" type="button" data-action="save-dialog" data-dialog="${type}">${escapeHTML(primaryLabel)}</button>` : ""}
      </footer>
    </div>
  `;
}

function radioOption({ name, value, checked, title, description }) {
  return `
    <label class="choice-option">
      <input type="radio" name="${name}" value="${escapeHTML(value)}" ${checked ? "checked" : ""} />
      <span class="choice-title">${escapeHTML(title)}</span>
      <span class="choice-description">${escapeHTML(description)}</span>
    </label>
  `;
}

function dialogTemplate(type) {
  switch (type) {
    case "language":
      return dialogShell({
        type,
        kicker: "Localization",
        title: "Language Support",
        intro: "Choose the primary language displayed in this simulated installation. The selection is kept only for this browser session.",
        body: `
          <div class="form-stack">
            <div class="text-field">
              <label for="language-select">Primary installation language</label>
              <div class="select-wrap"><select id="language-select" class="form-select" autofocus>${optionList(LANGUAGES, state.language)}</select></div>
              <span class="help-text">Language-pack installation is represented visually; no package is downloaded.</span>
            </div>
            <div class="inline-message">${icon("info")}<span>English remains available as the fallback language for this educational demo.</span></div>
          </div>
        `,
      });

    case "keyboard":
      return dialogShell({
        type,
        kicker: "Localization",
        title: "Keyboard",
        intro: "Select the key layout that would be active for the installer and installed system.",
        body: `
          <div class="form-stack">
            <div class="text-field">
              <label for="keyboard-select">Keyboard layout</label>
              <div class="select-wrap"><select id="keyboard-select" class="form-select" autofocus>${optionList(KEYBOARDS, state.keyboard)}</select></div>
            </div>
            <div class="inline-message">${icon("keyboard")}<span>This UI does not capture keystrokes beyond normal browser form behavior.</span></div>
          </div>
        `,
      });

    case "datetime":
      return dialogShell({
        type,
        kicker: "Localization",
        title: "Time & Date",
        intro: "Set a time zone and choose whether the virtual installation would synchronize its clock over the network.",
        body: `
          <div class="form-stack">
            <div class="text-field">
              <label for="timezone-select">Time zone</label>
              <div class="select-wrap"><select id="timezone-select" class="form-select" autofocus>${optionList(TIMEZONES, state.timezone)}</select></div>
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><strong>Use network time</strong><span>Represent NTP time synchronization</span></div>
              <label class="toggle"><input id="time-sync" type="checkbox" ${state.timeSync ? "checked" : ""} /><span class="toggle-track"></span><span class="sr-only">Use network time</span></label>
            </div>
          </div>
        `,
      });

    case "destination":
      return dialogShell({
        type,
        kicker: "System",
        title: "Installation Destination",
        intro: "Choose a virtual target disk and storage setup method. This selection only changes the animation and summary shown in this simulator.",
        body: `
          <div class="form-stack">
            <div>
              <p class="subsection-label">Available virtual disks</p>
              <label class="disk-option">
                <input type="radio" name="destination" value="Virtual Disk 0 — 40 GiB" ${state.destination ? "checked" : ""} />
                <span class="disk-glyph" aria-hidden="true"></span>
                <span class="disk-name">Virtual Disk 0</span>
                <span class="disk-meta">QEMU / thin-provisioned training disk · available</span>
                <span class="disk-capacity">40 GiB</span>
              </label>
            </div>
            <div>
              <p class="subsection-label">Storage configuration</p>
              <div class="choice-list">
                ${radioOption({ name: "storage-method", value: "Automatic", checked: state.storageMethod === "Automatic", title: "Automatic", description: "Let the simulated installer create a recommended layout." })}
                ${radioOption({ name: "storage-method", value: "Custom", checked: state.storageMethod === "Custom", title: "Custom", description: "Record a custom-layout choice without creating partitions." })}
              </div>
            </div>
            <div class="inline-message">${icon("shield")}<span>Safe by design: this page has no access to your browser, files, disks, or local storage devices.</span></div>
          </div>
        `,
        primaryLabel: "Use selected disk",
      });

    case "network":
      return dialogShell({
        type,
        kicker: "System",
        title: "Network & Host Name",
        intro: "Set the simulated connection state and a host name for the summary. No network interface is configured by this page.",
        body: `
          <div class="form-stack">
            <div class="toggle-row">
              <div class="toggle-copy"><strong>Ethernet (enp1s0)</strong><span>${state.network ? "Connected in simulation" : "Disconnected in simulation"}</span></div>
              <label class="toggle"><input id="network-enabled" type="checkbox" ${state.network ? "checked" : ""} /><span class="toggle-track"></span><span class="sr-only">Enable simulated Ethernet connection</span></label>
            </div>
            <div class="text-field">
              <label for="hostname-input">Host name</label>
              <input id="hostname-input" type="text" maxlength="63" value="${escapeHTML(state.hostname)}" placeholder="rhel10-lab.local" autofocus />
              <span class="help-text">Use letters, digits, hyphens, and dots. This is display-only demo data.</span>
            </div>
          </div>
        `,
      });

    case "subscription":
      return dialogShell({
        type,
        kicker: "System",
        title: "Subscription",
        intro: "Registration is optional in this simulator. Choose how the simulated system should be represented in the summary.",
        body: `
          <div class="choice-list">
            ${radioOption({ name: "subscription", value: "Not registered", checked: state.subscription === "Not registered", title: "Not registered", description: "Use local media only for this demo." })}
            ${radioOption({ name: "subscription", value: "Training subscription attached", checked: state.subscription === "Training subscription attached", title: "Training subscription attached", description: "Represent an attached, non-production subscription." })}
          </div>
        `,
      });

    case "software":
      return dialogShell({
        type,
        kicker: "Software",
        title: "Software Selection",
        intro: "Pick an environment to demonstrate. The packages are not fetched; this choice only affects the installation narrative.",
        body: `
          <div class="choice-list">
            ${radioOption({ name: "software", value: "Server with GUI", checked: state.software === "Server with GUI", title: "Server with GUI", description: "A graphical administration-oriented server environment." })}
            ${radioOption({ name: "software", value: "Minimal Install", checked: state.software === "Minimal Install", title: "Minimal Install", description: "A lean command-line base environment." })}
            ${radioOption({ name: "software", value: "Workstation", checked: state.software === "Workstation", title: "Workstation", description: "A desktop-focused learning environment." })}
          </div>
        `,
      });

    case "root":
      return dialogShell({
        type,
        kicker: "User settings",
        title: "Root Account",
        intro: "Set a demonstration-only root password, or leave it blank and create a standard user instead. Password values stay in page memory and are never sent anywhere.",
        body: `
          <div class="form-stack">
            <div class="form-grid">
              <div class="text-field">
                <label for="root-password">Root password</label>
                <input id="root-password" type="password" autocomplete="new-password" placeholder="${state.rootSet ? "Leave blank to keep current demo password" : "Leave blank to keep root unset"}" autofocus />
              </div>
              <div class="text-field">
                <label for="root-confirm">Confirm root password</label>
                <input id="root-confirm" type="password" autocomplete="new-password" placeholder="Repeat if provided" />
              </div>
            </div>
            <div class="password-guidance">${icon("lock")}<span>${state.rootSet ? "An existing simulation password is intentionally hidden. Leave both fields blank to preserve it, or enter a new one." : "For the simulation, a password needs at least 8 characters. Leave both fields empty if you prefer to use a standard user account."}</span></div>
            <div class="toggle-row">
              <div class="toggle-copy"><strong>Allow root SSH login</strong><span>Represent the setting only; no SSH service exists here.</span></div>
              <label class="toggle"><input id="root-ssh" type="checkbox" ${state.rootSsh ? "checked" : ""} /><span class="toggle-track"></span><span class="sr-only">Allow root SSH login in simulation</span></label>
            </div>
          </div>
        `,
      });

    case "user":
      return dialogShell({
        type,
        kicker: "User settings",
        title: "Create User",
        intro: "Create the standard account that will appear in the simulated installation summary. All values remain in this browser tab only.",
        body: `
          <div class="form-stack">
            <div class="form-grid">
              <div class="text-field">
                <label for="full-name">Full name</label>
                <input id="full-name" type="text" maxlength="60" value="${escapeHTML(state.user.fullName)}" placeholder="e.g. Demo Administrator" autofocus />
              </div>
              <div class="text-field">
                <label for="username">User name</label>
                <input id="username" type="text" maxlength="32" value="${escapeHTML(state.user.username)}" placeholder="e.g. demo" autocapitalize="none" />
              </div>
            </div>
            <div class="form-grid">
              <div class="text-field">
                <label for="user-password">Password</label>
                <input id="user-password" type="password" autocomplete="new-password" placeholder="At least 8 characters" />
              </div>
              <div class="text-field">
                <label for="user-confirm">Confirm password</label>
                <input id="user-confirm" type="password" autocomplete="new-password" placeholder="Repeat password" />
              </div>
            </div>
            <label class="toggle-row">
              <span class="toggle-copy"><strong>Make this user an administrator</strong><span>Represent sudo access in the completed demo.</span></span>
              <span class="toggle"><input id="user-admin" type="checkbox" ${state.user.admin ? "checked" : ""} /><span class="toggle-track"></span><span class="sr-only">Make this user an administrator</span></span>
            </label>
          </div>
        `,
      });

    case "about":
      return dialogShell({
        type,
        kicker: "About this experience",
        title: "A safe installation walkthrough",
        intro: "This self-contained web page is designed for training, presentations, documentation, and embedded demos.",
        save: false,
        body: `
          <div class="form-stack">
            <div class="inline-message">${icon("shield")}<span><strong>Nothing is installed.</strong> The disk, network, package, and account choices exist solely in JavaScript while this tab is open.</span></div>
            <div class="choice-list">
              <div class="choice-option"><span class="choice-title">Portable static site</span><span class="choice-description">It can be published directly on GitHub Pages without a server or database.</span></div>
              <div class="choice-option"><span class="choice-title">Embed-friendly</span><span class="choice-description">Add <code>?embed=1</code> to use its compact presentation inside a Blogger iframe.</span></div>
              <div class="choice-option"><span class="choice-title">Unofficial educational demo</span><span class="choice-description">This is not affiliated with, endorsed by, or a replacement for Red Hat installation tools.</span></div>
            </div>
          </div>
        `,
      });

    default:
      return "";
  }
}

function openDialog(type, trigger) {
  const template = dialogTemplate(type);
  if (!template) return;

  lastDialogType = type;
  lastDialogTrigger = trigger || document.activeElement;
  dialog.dataset.type = type;
  dialog.innerHTML = template;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }

  const autoFocusTarget = dialog.querySelector("[autofocus]");
  if (autoFocusTarget) autoFocusTarget.focus();
}

function closeDialog(restoreFocus = true) {
  const type = dialog.dataset.type;
  if (dialog.open && typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }

  if (restoreFocus) {
    requestAnimationFrame(() => {
      if (type === "about") {
        document.querySelector('[data-action="about"]')?.focus();
      } else if (type) {
        document.querySelector(`[data-action="open-dialog"][data-dialog="${type}"]`)?.focus();
      } else {
        lastDialogTrigger?.focus();
      }
    });
  }
}

function showDialogError(message) {
  const error = dialog.querySelector("#dialog-error");
  if (!error) return;
  error.textContent = message;
  error.classList.add("is-visible");
  error.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function dialogValue(id) {
  return dialog.querySelector(`#${id}`)?.value ?? "";
}

function dialogChecked(id) {
  return Boolean(dialog.querySelector(`#${id}`)?.checked);
}

function selectedDialogValue(name) {
  return dialog.querySelector(`input[name="${name}"]:checked`)?.value ?? "";
}

function saveDialog(type) {
  const error = dialog.querySelector("#dialog-error");
  if (error) error.classList.remove("is-visible");
  let confirmation = "Changes saved for this simulation.";

  switch (type) {
    case "language":
      state.language = dialogValue("language-select");
      confirmation = "Language preference updated.";
      break;

    case "keyboard":
      state.keyboard = dialogValue("keyboard-select");
      confirmation = "Keyboard layout updated.";
      break;

    case "datetime":
      state.timezone = dialogValue("timezone-select");
      state.timeSync = dialogChecked("time-sync");
      confirmation = "Time and date preference updated.";
      break;

    case "destination": {
      const destination = selectedDialogValue("destination");
      if (!destination) {
        showDialogError("Select the available virtual disk to continue.");
        return;
      }
      state.destination = destination;
      state.storageMethod = selectedDialogValue("storage-method") || "Automatic";
      confirmation = "Virtual installation destination selected.";
      break;
    }

    case "network": {
      const hostname = dialogValue("hostname-input").trim().toLowerCase();
      if (!hostname) {
        showDialogError("Enter a host name to save this setting.");
        return;
      }
      if (!/^[a-z0-9][a-z0-9.-]*[a-z0-9]$|^[a-z0-9]$/i.test(hostname)) {
        showDialogError("Use a host name with letters, numbers, dots, or hyphens.");
        return;
      }
      state.network = dialogChecked("network-enabled");
      state.hostname = hostname;
      confirmation = "Network and host name preferences updated.";
      break;
    }

    case "subscription":
      state.subscription = selectedDialogValue("subscription") || "Not registered";
      confirmation = "Subscription display preference updated.";
      break;

    case "software":
      state.software = selectedDialogValue("software") || "Server with GUI";
      confirmation = "Software environment selected.";
      break;

    case "root": {
      const password = dialogValue("root-password");
      const confirmationPassword = dialogValue("root-confirm");
      if (password || confirmationPassword) {
        if (password.length < 8) {
          showDialogError("Use at least 8 characters for the demonstration password.");
          return;
        }
        if (password !== confirmationPassword) {
          showDialogError("The root password confirmation does not match.");
          return;
        }
        state.rootPassword = password;
        state.rootSet = true;
        state.rootSsh = dialogChecked("root-ssh");
        confirmation = "Root account setting saved for this browser session.";
      } else if (state.rootSet) {
        // Existing passwords are deliberately never placed back into the DOM.
        // Blank fields therefore preserve an already configured demo password.
        state.rootSsh = dialogChecked("root-ssh");
        confirmation = "Existing root account setting preserved.";
      } else {
        state.rootPassword = "";
        state.rootSet = false;
        state.rootSsh = false;
        confirmation = "Root account remains unset. Create a standard user to continue.";
      }
      break;
    }

    case "user": {
      const fullName = dialogValue("full-name").trim();
      const username = dialogValue("username").trim().toLowerCase();
      const password = dialogValue("user-password");
      const confirmationPassword = dialogValue("user-confirm");
      const anyValue = fullName || username || password || confirmationPassword;
      const hasExistingPassword = Boolean(state.user.password);

      if (!anyValue) {
        state.user = { fullName: "", username: "", password: "", admin: true };
        confirmation = "No standard user created. A root password can be used instead.";
        break;
      }
      if (!fullName || !username) {
        showDialogError("Enter both a full name and a user name, or clear all fields to leave user creation unset.");
        return;
      }
      if (!/^[a-z_][a-z0-9_-]{0,31}$/.test(username)) {
        showDialogError("Use a lowercase user name beginning with a letter or underscore.");
        return;
      }
      if ((password || confirmationPassword) && (!password || !confirmationPassword)) {
        showDialogError("Enter and confirm the demonstration password.");
        return;
      }
      if (password && password.length < 8) {
        showDialogError("Use at least 8 characters for the demonstration password.");
        return;
      }
      if (password && password !== confirmationPassword) {
        showDialogError("The user password confirmation does not match.");
        return;
      }
      if (!password && !hasExistingPassword) {
        showDialogError("Enter and confirm a password for this new user.");
        return;
      }
      state.user = {
        fullName,
        username,
        password: password || state.user.password,
        admin: dialogChecked("user-admin"),
      };
      confirmation = hasExistingPassword && !password
        ? "Existing user account setting preserved."
        : "Standard user created for this browser session.";
      break;
    }

    default:
      return;
  }

  closeDialog(false);
  render();
  requestAnimationFrame(() => {
    document.querySelector(`[data-action="open-dialog"][data-dialog="${type}"]`)?.focus();
  });
  showToast(confirmation);
}

function startInstallation() {
  const readiness = getReadiness();
  if (!readiness.ready) {
    showToast("Finish the required installation and account settings first.", "warning");
    return;
  }

  if (installTimer) window.clearTimeout(installTimer);
  state.screen = "installing";
  state.progress = 0;
  state.installIndex = 0;
  state.logs = [];
  state.fast = false;
  render();
  pageTop();
  installTimer = window.setTimeout(advanceInstallation, 550);
}

function advanceInstallation() {
  const step = INSTALL_STEPS[state.installIndex];
  if (!step) {
    state.progress = 100;
    state.screen = "complete";
    installTimer = null;
    render();
    pageTop();
    return;
  }

  state.logs.push(step);
  state.installIndex += 1;
  state.progress = Math.round((state.installIndex / INSTALL_STEPS.length) * 100);
  render();
  installTimer = window.setTimeout(advanceInstallation, state.fast ? 135 : 760);
}

function speedUpInstallation() {
  if (state.screen !== "installing" || state.fast) return;
  state.fast = true;
  if (installTimer) window.clearTimeout(installTimer);
  advanceInstallation();
}

function resetSimulator(showMessage = true) {
  if (installTimer) window.clearTimeout(installTimer);
  installTimer = null;
  if (dialog.open) closeDialog(false);
  state = freshState();
  render();
  pageTop();
  if (showMessage) showToast("The simulator has been reset.");
}

function rebootSimulator() {
  showToast("Rebooting the browser-only simulation…");
  window.setTimeout(() => resetSimulator(false), 550);
}

function showToast(message, kind = "success") {
  const toast = document.createElement("div");
  toast.className = `toast${kind === "warning" ? " is-warning" : ""}`;
  toast.innerHTML = `${icon(kind === "warning" ? "warning" : "check")}<span>${escapeHTML(message)}</span>`;
  toastRegion.append(toast);
  window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(5px)";
    window.setTimeout(() => toast.remove(), 170);
  }, 3300);
}

function changeScreen(screen) {
  state.screen = screen;
  render();
  pageTop();
  requestAnimationFrame(() => app.focus());
}

document.addEventListener("click", (event) => {
  const actionNode = event.target.closest("[data-action]");
  if (!actionNode) return;
  const action = actionNode.dataset.action;

  switch (action) {
    case "continue-summary":
      changeScreen("summary");
      break;
    case "guided-welcome":
      applyGuidedDefaults();
      changeScreen("summary");
      showToast("A safe guided configuration has been loaded.");
      break;
    case "apply-guided-defaults":
      applyGuidedDefaults();
      render();
      showToast("A safe guided configuration has been loaded.");
      break;
    case "back-welcome":
      changeScreen("welcome");
      break;
    case "open-dialog":
      openDialog(actionNode.dataset.dialog, actionNode);
      break;
    case "close-dialog":
      closeDialog();
      break;
    case "save-dialog":
      saveDialog(actionNode.dataset.dialog);
      break;
    case "begin-install":
      startInstallation();
      break;
    case "speed-up":
      speedUpInstallation();
      break;
    case "reset":
      resetSimulator();
      break;
    case "reboot":
      rebootSimulator();
      break;
    case "view-summary":
      changeScreen("summary");
      break;
    case "about":
      openDialog("about", actionNode);
      break;
    default:
      break;
  }
});

app.addEventListener("change", (event) => {
  if (event.target.id === "welcome-language") {
    state.language = event.target.value;
  }
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

dialog.addEventListener("cancel", () => {
  lastDialogType = "";
});

render();
