(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/fast-deep-equal/es6/index.js
  var require_es6 = __commonJS({
    "node_modules/fast-deep-equal/es6/index.js"(exports, module) {
      "use strict";
      module.exports = function equal2(a, b) {
        if (a === b) return true;
        if (a && b && typeof a == "object" && typeof b == "object") {
          if (a.constructor !== b.constructor) return false;
          var length, i, keys;
          if (Array.isArray(a)) {
            length = a.length;
            if (length != b.length) return false;
            for (i = length; i-- !== 0; )
              if (!equal2(a[i], b[i])) return false;
            return true;
          }
          if (a instanceof Map && b instanceof Map) {
            if (a.size !== b.size) return false;
            for (i of a.entries())
              if (!b.has(i[0])) return false;
            for (i of a.entries())
              if (!equal2(i[1], b.get(i[0]))) return false;
            return true;
          }
          if (a instanceof Set && b instanceof Set) {
            if (a.size !== b.size) return false;
            for (i of a.entries())
              if (!b.has(i[0])) return false;
            return true;
          }
          if (ArrayBuffer.isView(a) && ArrayBuffer.isView(b)) {
            length = a.length;
            if (length != b.length) return false;
            for (i = length; i-- !== 0; )
              if (a[i] !== b[i]) return false;
            return true;
          }
          if (a.constructor === RegExp) return a.source === b.source && a.flags === b.flags;
          if (a.valueOf !== Object.prototype.valueOf) return a.valueOf() === b.valueOf();
          if (a.toString !== Object.prototype.toString) return a.toString() === b.toString();
          keys = Object.keys(a);
          length = keys.length;
          if (length !== Object.keys(b).length) return false;
          for (i = length; i-- !== 0; )
            if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return false;
          for (i = length; i-- !== 0; ) {
            var key = keys[i];
            if (!equal2(a[key], b[key])) return false;
          }
          return true;
        }
        return a !== a && b !== b;
      };
    }
  });

  // src/action-manager.js
  var ActionManager = class _ActionManager extends EventTarget {
    constructor() {
      super();
      this.actions = Object.seal({
        "copy-name": {
          enabled: true,
          text: "Copy name"
        },
        "deselect-all": {
          enabled: false,
          shortcut: "D",
          text: "Deselect all"
        },
        "move-bottom": { enabled: false, text: "Bottom" },
        "move-down": { enabled: false, text: "Down" },
        "move-top": { enabled: false, text: "Top" },
        "move-up": { enabled: false, text: "Up" },
        "open-torrent": {
          enabled: true,
          shortcut: "O",
          text: "Open torrent\u2026"
        },
        "pause-all-torrents": { enabled: false, text: "Pause all" },
        "pause-selected-torrents": {
          enabled: false,
          shortcut: "U",
          text: "Pause"
        },
        "reannounce-selected-torrents": {
          enabled: false,
          text: "Ask tracker for more peers"
        },
        "remove-selected-torrents": {
          enabled: false,
          text: "Remove selected torrents"
        },
        "resume-selected-torrents": {
          enabled: false,
          shortcut: "R",
          text: "Resume"
        },
        "resume-selected-torrents-now": { enabled: false, text: "Resume now" },
        "select-all": {
          enabled: false,
          shortcut: "A",
          text: "Select all"
        },
        "show-about-dialog": { enabled: true, text: "About" },
        "show-inspector": {
          enabled: false,
          shortcut: "I",
          text: "Torrent Inspector"
        },
        "show-labels-dialog": {
          enabled: false,
          shortcut: "K",
          text: "Edit Labels\u2026"
        },
        "show-move-dialog": {
          enabled: false,
          shortcut: "L",
          text: "Set location\u2026"
        },
        "show-overflow-menu": { enabled: true, text: "More options\u2026" },
        "show-preferences-dialog": {
          enabled: true,
          shortcut: "P",
          text: "Edit preferences"
        },
        "show-rename-dialog": {
          enabled: false,
          shortcut: "N",
          text: "Rename\u2026"
        },
        "show-servers-dialog": {
          enabled: true,
          text: "Manage servers"
        },
        "show-shortcuts-dialog": { enabled: true, text: "Keyboard shortcuts" },
        "show-statistics-dialog": {
          enabled: true,
          shortcut: "S",
          text: "Statistics"
        },
        "start-all-torrents": { enabled: false, text: "Start all" },
        "toggle-compact-rows": { enabled: true, text: "Compact rows" },
        "toggle-contrast": { enabled: true, text: "High contrast UI" },
        "verify-selected-torrents": {
          enabled: false,
          shortcut: "V",
          text: "Verify local data"
        }
      });
    }
    click(name) {
      if (this.isEnabled(name)) {
        const event_ = new Event("click");
        event_.action = name;
        this.dispatchEvent(event_);
      }
    }
    getActionForShortcut(shortcut) {
      for (const [name, properties] of Object.entries(this.actions)) {
        if (shortcut === properties.shortcut) {
          return name;
        }
      }
      return null;
    }
    // return a map of shortcuts to action names
    allShortcuts() {
      return new Map(
        Object.entries(this.actions).filter(([, properties]) => properties.shortcut).map(([name, properties]) => [properties.shortcut, name])
      );
    }
    isEnabled(name) {
      return this._getAction(name).enabled;
    }
    text(name) {
      return this._getAction(name).text;
    }
    keyshortcuts(name) {
      return this._getAction(name).shortcut;
    }
    update(event_) {
      const counts = _ActionManager._recount(event_.selected, event_.nonselected);
      this._updateStates(counts);
    }
    _getAction(name) {
      const action = this.actions[name];
      if (!action) {
        throw new Error(`no such action: ${name}`);
      }
      return action;
    }
    static _recount(selected, nonselected) {
      const total = selected.length + nonselected.length;
      const selected_paused = selected.filter((tor) => tor.isStopped()).length;
      const selected_active = selected.length - selected_paused;
      const nonselected_paused = nonselected.filter(
        (tor) => tor.isStopped()
      ).length;
      const nonselected_active = nonselected.length - nonselected_paused;
      const paused = selected_paused + nonselected_paused;
      const active = selected_active + nonselected_active;
      const selected_queued = selected.filter((tor) => tor.isQueued()).length;
      return {
        active,
        nonselected_active,
        nonselected_paused,
        paused,
        selected: selected.length,
        selected_active,
        selected_paused,
        selected_queued,
        total
      };
    }
    _updateStates(counts) {
      const set_enabled = (enabled, actions) => {
        for (const action of actions) {
          this._updateActionState(action, enabled);
        }
      };
      set_enabled(counts.selected_paused > 0, ["resume-selected-torrents"]);
      set_enabled(counts.paused > 0, ["start-all-torrents"]);
      set_enabled(counts.active > 0, ["pause-all-torrents"]);
      set_enabled(counts.selected_paused > 0 || counts.selected_queued > 0, [
        "resume-selected-torrents-now"
      ]);
      set_enabled(counts.selected_active > 0, [
        "pause-selected-torrents",
        "reannounce-selected-torrents"
      ]);
      set_enabled(counts.selected > 0, [
        "deselect-all",
        "move-bottom",
        "move-down",
        "move-top",
        "move-up",
        "remove-selected-torrents",
        "show-inspector",
        "show-labels-dialog",
        "show-move-dialog",
        "verify-selected-torrents"
      ]);
      set_enabled(counts.selected === 1, ["show-rename-dialog"]);
      set_enabled(counts.selected < counts.total, ["select-all"]);
    }
    _updateActionState(name, enabled) {
      const action = this.actions[name];
      if (!action) {
        throw new Error(`no such action: ${name}`);
      }
      if (action.enabled !== enabled) {
        action.enabled = enabled;
        const event = new Event("change");
        event.action = name;
        event.enabled = enabled;
        this.dispatchEvent(event);
      }
    }
  };

  // src/utils.js
  var import_es6 = __toESM(require_es6(), 1);
  var Utils = {
    /** Given a numerator and denominator, return a ratio string */
    ratio(numerator, denominator) {
      let result = Math.floor(100 * numerator / denominator) / 100;
      if (result === Number.POSITIVE_INFINITY || result === Number.NEGATIVE_INFINITY) {
        result = -2;
      } else if (Number.isNaN(result)) {
        result = -1;
      }
      return result;
    }
  };
  var icon26 = {
    fill: "none",
    height: 26,
    stroke: "currentColor",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "stroke-width": 2,
    viewBox: "0 0 24 24",
    width: 26
  };
  function toggleClass(buttons, button, pages, page, callback) {
    for (const element of buttons.children) {
      element.classList.toggle("selected", element === button);
    }
    for (const element of pages.children) {
      element.classList.toggle("hidden", element !== page);
    }
    if (callback) {
      callback(page);
    }
  }
  function namespace(tagname, attrs) {
    const e = document.createElementNS("http://www.w3.org/2000/svg", tagname);
    for (const attr of Object.keys(attrs)) {
      e.setAttribute(attr, attrs[attr]);
    }
    return e;
  }
  function renderIcon(...svgca) {
    const svg = namespace("svg", icon26);
    for (const [tagname, attrs] of svgca) {
      svg.append(namespace(tagname, attrs));
    }
    return svg;
  }
  function createTextualTabsContainer(id, tabs, callback) {
    const root = document.createElement("div");
    root.id = id;
    root.classList.add("tabs-container");
    const buttons = document.createElement("div");
    buttons.classList.add("tabs-buttons");
    root.append(buttons);
    const dismiss = document.createElement("button");
    dismiss.classList.add("tabs-container-close");
    dismiss.innerHTML = "&times;";
    root.append(dismiss);
    const pages = document.createElement("div");
    pages.classList.add("tabs-pages");
    root.append(pages);
    const button_array = [];
    for (const [button_id, page, tabname] of tabs) {
      const button = document.createElement("button");
      button.id = button_id;
      button.classList.add("tabs-button");
      button.setAttribute("type", "button");
      button.textContent = tabname;
      buttons.append(button);
      button_array.push(button);
      page.classList.add("hidden", "tabs-page");
      pages.append(page);
      button.addEventListener(
        "click",
        () => toggleClass(buttons, button, pages, page, callback)
      );
    }
    button_array[0].classList.add("selected");
    pages.children[0].classList.remove("hidden");
    return {
      buttons: button_array,
      dismiss,
      root
    };
  }
  function createDialogContainer(id) {
    const root = document.createElement("dialog");
    root.classList.add("dialog-container", "popup", id);
    root.open = true;
    root.setAttribute("role", "dialog");
    const win = document.createElement("div");
    win.classList.add("dialog-window");
    root.append(win);
    const logo = document.createElement("div");
    logo.classList.add("dialog-logo");
    win.append(logo);
    const heading = document.createElement("div");
    heading.classList.add("dialog-heading");
    win.append(heading);
    const message = document.createElement("div");
    message.classList.add("dialog-message");
    win.append(message);
    const workarea = document.createElement("div");
    workarea.classList.add("dialog-workarea");
    win.append(workarea);
    const buttons = document.createElement("div");
    buttons.classList.add("dialog-buttons");
    win.append(buttons);
    const bbegin = document.createElement("span");
    bbegin.className = "flexible-space";
    buttons.append(bbegin);
    const dismiss = document.createElement("button");
    dismiss.classList.add("dialog-dismiss-button");
    dismiss.textContent = "Cancel";
    buttons.append(dismiss);
    const confirm2 = document.createElement("button");
    confirm2.textContent = "OK";
    buttons.append(confirm2);
    win.addEventListener("keyup", ({ key }) => {
      if (key === "Enter") {
        confirm2.click();
      }
    });
    return {
      confirm: confirm2,
      dismiss,
      heading,
      message,
      root,
      workarea
    };
  }
  function makeUUID() {
    if (typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return ("10000000-1000-4000-8000" + -1e11).replaceAll(
      /[018]/g,
      (c) => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
    );
  }
  function newOpts(element, l, a) {
    const opts = a.map((t) => new Option(...t));
    if (l) {
      const e = document.createElement("OPTGROUP");
      e.label = l;
      e.append(...opts);
      element.append(e);
    } else {
      element.append(...opts);
    }
  }
  var icon = Object.freeze({
    delete: () => {
      return renderIcon(
        [
          "path",
          {
            d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2L21 6L3 6"
          }
        ],
        ["line", { x1: 10, x2: 10, y1: 11, y2: 17 }],
        ["line", { x1: 14, x2: 14, y1: 11, y2: 17 }]
      );
    },
    inspector: () => {
      const svg = namespace("svg", {
        fill: "none",
        "fill-opacity": 1,
        height: 26,
        stroke: "currentColor",
        viewBox: "-1 -1 26 26",
        width: 26
      });
      const g = namespace("g", {});
      g.append(
        namespace("circle", {
          cx: 12,
          cy: 12,
          r: 11,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "stroke-width": 2
        }),
        namespace("path", {
          d: "M 11.88208 4.883789 C 12.326418 4.883789 12.702391 5.039305 13.01001 5.350342 C 13.317628 5.6613785 13.471436 6.035642 13.471436 6.4731445 C 13.471436 6.910647 13.31592 7.283202 13.004883 7.59082 C 12.693846 7.898439 12.319582 8.052246 11.88208 8.052246 C 11.444578 8.052246 11.072023 7.898439 10.764404 7.59082 C 10.456786 7.283202 10.302979 6.910647 10.302979 6.4731445 C 10.302979 6.035642 10.456786 5.6613785 10.764404 5.350342 C 11.072023 5.039305 11.444578 4.883789 11.88208 4.883789 Z M 13.317627 9.528809 L 13.317627 17.126953 C 13.317627 17.803714 13.39624 18.236083 13.553467 18.424072 C 13.710694 18.612061 14.018308 18.719726 14.476318 18.74707 L 14.476318 19.11621 L 9.298096 19.11621 L 9.298096 18.74707 C 9.721926 18.733398 10.036376 18.610353 10.241455 18.37793 C 10.378175 18.220702 10.446533 17.803714 10.446533 17.126953 L 10.446533 11.52832 C 10.446533 10.851559 10.367921 10.41919 10.210693 10.231201 C 10.053466 10.043212 9.74927 9.935547 9.298096 9.908203 L 9.298096 9.528809 Z",
          fill: "currentColor"
        })
      );
      svg.append(g);
      return svg;
    },
    open: () => {
      return renderIcon(
        [
          "path",
          {
            d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
          }
        ],
        ["line", { x1: 12, x2: 12, y1: 11, y2: 17 }],
        ["line", { x1: 9, x2: 15, y1: 14, y2: 14 }]
      );
    },
    overflow: () => {
      return renderIcon(
        ["line", { x1: 3, x2: 21, y1: 12, y2: 12 }],
        ["line", { x1: 3, x2: 21, y1: 6, y2: 6 }],
        ["line", { x1: 3, x2: 21, y1: 18, y2: 18 }]
      );
    },
    pause: () => {
      return renderIcon(
        ["rect", { height: 16, width: 4, x: 6, y: 4 }],
        ["rect", { height: 16, width: 4, x: 14, y: 4 }]
      );
    },
    speedDown: () => {
      return renderIcon(["polyline", { points: "6 9 12 15 18 9" }]);
    },
    speedUp: () => {
      return renderIcon(["polyline", { points: "18 15 12 9 6 15" }]);
    },
    start: () => {
      return renderIcon(["polyline", { points: "5 3 19 12 5 21 5 3" }]);
    }
  });
  function createSection(title) {
    const root = document.createElement("fieldset");
    root.classList.add("section");
    const legend = document.createElement("legend");
    legend.classList.add("title");
    legend.textContent = title;
    root.append(legend);
    const content = document.createElement("div");
    content.classList.add("content");
    root.append(content);
    return { content, root };
  }
  function createInfoSection(title, labels) {
    const children = [];
    const { root, content } = createSection(title);
    for (const label_text of labels) {
      const label_element = document.createElement("label");
      label_element.textContent = label_text;
      content.append(label_element);
      const item = document.createElement("div");
      item.id = makeUUID();
      content.append(item);
      label_element.setAttribute("for", item.id);
      children.push(item);
    }
    return { children, root };
  }
  function debounce(callback, wait = 100) {
    let timeout = null;
    return (...arguments_) => {
      if (!timeout) {
        timeout = setTimeout(() => {
          timeout = null;
          callback(...arguments_);
        }, wait);
      }
    };
  }
  function deepEqual(a, b) {
    return (0, import_es6.default)(a, b);
  }
  function setOrDeleteAttribute(element, attribute, b) {
    if (b) {
      element.setAttribute(attribute, true);
    } else {
      element.removeAttribute(attribute);
    }
  }
  function setEnabled(element, b) {
    setOrDeleteAttribute(element, "disabled", !b);
  }
  function addCheckedClass(element, b) {
    element.classList.toggle("checked", b);
  }
  var OutsideClickListener = class extends EventTarget {
    constructor(element) {
      super();
      this.listener = (event_) => {
        if (!element.contains(event_.target)) {
          this.dispatchEvent(new MouseEvent(event_.type, event_));
          event_.preventDefault();
        }
      };
      Object.seal(this);
      this.start();
    }
    start() {
      setTimeout(() => document.addEventListener("click", this.listener), 0);
    }
    stop() {
      document.removeEventListener("click", this.listener);
    }
  };
  function setTextContent(e, text) {
    if (e.textContent !== text) {
      e.textContent = text;
    }
  }

  // src/notifications.js
  var Notifications = class {
    constructor(prefs) {
      this._prefs = prefs;
      this._elements = {
        toggle: document.querySelector("#toggle-notifications")
      };
    }
    _setEnabled(enabled) {
      this.prefs.notifications_enabled = enabled;
      setTextContent(
        this._toggle,
        `${enabled ? "Disable" : "Enable"} Notifications`
      );
    }
    _requestPermission() {
      Notification.requestPermission().then(
        (s) => this._setEnabled(s === "granted")
      );
    }
    toggle() {
      if (this._enabled) {
        this._setEnabled(false);
      } else if (Notification.permission === "granted") {
        this._setEnabled(true);
      } else if (Notification.permission !== "denied") {
        this._requestPermission();
      }
    }
    /*
      // TODO:
      // $(transmission).bind('downloadComplete seedingComplete', (event, torrent) => {
      //  if (notificationsEnabled) {
          const title = `${event.type === 'downloadComplete' ? 'Download' : 'Seeding'} complete`;
          const content = torrent.getName();
          const notification = window.webkitNotifications.createNotification(
            'assets/img/logo.png',
            title,
            content
          );
          notification.show();
          setTimeout(() => {
            notification.cancel();
          }, 5000);
        }
      });
    */
  };

  // src/prefs.js
  var Prefs = class _Prefs extends EventTarget {
    constructor() {
      super();
      this._cache = {};
      this.dispatchPrefsChange = debounce((key, old_value, value) => {
        const event = new Event("change");
        Object.assign(event, { key, old_value, value });
        this.dispatchEvent(event);
      });
      for (const [key, default_value] of Object.entries(_Prefs._Defaults)) {
        this._set(key, _Prefs._getCookie(key, default_value));
        Object.defineProperty(this, key.replaceAll("-", "_"), {
          get: () => this._get(key),
          set: (value) => {
            this._set(key, value);
          }
        });
      }
      Object.seal(this);
    }
    entries() {
      return Object.entries(this._cache);
    }
    keys() {
      return Object.keys(this._cache);
    }
    _get(key) {
      const { _cache } = this;
      if (!Object.prototype.hasOwnProperty.call(_cache, key)) {
        throw new Error(key);
      }
      return _cache[key];
    }
    _set(key, value) {
      const { _cache } = this;
      const old_value = _cache[key];
      if (old_value !== value) {
        _cache[key] = value;
        _Prefs._setCookie(key, value);
        this.dispatchPrefsChange(key, old_value, value);
      }
    }
    static _setCookie(key, value) {
      const date = /* @__PURE__ */ new Date();
      date.setFullYear(date.getFullYear() + 1);
      document.cookie = `${key}=${value}; SameSite=Strict; expires=${date.toGMTString()}`;
    }
    static _getCookie(key, fallback) {
      const value = _Prefs._readCookie(key);
      if (value === null) {
        return fallback;
      }
      const type = typeof fallback;
      if (type === "boolean") {
        if (value === "true") {
          return true;
        }
        if (value === "false") {
          return false;
        }
        return fallback;
      }
      if (type === "number") {
        const f = Number.parseFloat(value);
        return Number.isNaN(f) ? fallback : f;
      }
      return value;
    }
    static _readCookie(key) {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${key}=`);
      return parts.length === 2 ? parts.pop().split(";").shift() : null;
    }
  };
  Prefs.AltSpeedEnabled = "alt-speed-enabled";
  Prefs.DisplayCompact = "compact";
  Prefs.DisplayFull = "full";
  Prefs.DisplayMode = "display-mode";
  Prefs.ContrastLess = "less";
  Prefs.ContrastMore = "more";
  Prefs.ContrastMode = "contrast-mode";
  Prefs.FilterActive = "active";
  Prefs.FilterAll = "all";
  Prefs.FilterDownloading = "downloading";
  Prefs.FilterError = "error";
  Prefs.FilterFinished = "finished";
  Prefs.FilterMode = "filter-mode";
  Prefs.FilterPaused = "paused";
  Prefs.FilterPrivate = "private";
  Prefs.FilterPublic = "public";
  Prefs.FilterSeeding = "seeding";
  Prefs.NotificationsEnabled = "notifications-enabled";
  Prefs.RefreshRate = "refresh-rate-sec";
  Prefs.SortAscending = "ascending";
  Prefs.SortByActivity = "activity";
  Prefs.SortByAge = "age";
  Prefs.SortByName = "name";
  Prefs.SortByProgress = "progress";
  Prefs.SortByQueue = "queue";
  Prefs.SortByRatio = "ratio";
  Prefs.SortBySize = "size";
  Prefs.SortByState = "state";
  Prefs.SortDescending = "descending";
  Prefs.SortDirection = "sort-direction";
  Prefs.SortMode = "sort-mode";
  Prefs._Defaults = {
    [Prefs.AltSpeedEnabled]: false,
    [Prefs.DisplayMode]: Prefs.DisplayFull,
    [Prefs.ContrastMode]: globalThis.matchMedia("(prefers-contrast: more)").matches ? Prefs.ContrastMore : Prefs.ContrastLess,
    [Prefs.FilterMode]: Prefs.FilterAll,
    [Prefs.NotificationsEnabled]: false,
    [Prefs.RefreshRate]: 5,
    [Prefs.SortDirection]: Prefs.SortAscending,
    [Prefs.SortMode]: Prefs.SortByName
  };

  // src/about-dialog.js
  var AboutDialog = class _AboutDialog extends EventTarget {
    constructor(version_info) {
      super();
      this.elements = _AboutDialog._create(version_info);
      this.elements.dismiss.addEventListener("click", () => this.close());
      document.body.append(this.elements.root);
      this.elements.dismiss.focus();
    }
    close() {
      this.elements.root.remove();
      this.dispatchEvent(new Event("close"));
      delete this.elements;
    }
    static _create(version_info) {
      const elements = createDialogContainer("about-dialog");
      elements.root.setAttribute("aria-label", "About transmission");
      elements.heading.textContent = "Transmission";
      elements.dismiss.textContent = "Close";
      let e = document.createElement("div");
      e.classList.add("about-dialog-version-number");
      e.textContent = version_info.version;
      elements.heading.append(e);
      e = document.createElement("div");
      e.classList.add("about-dialog-version-checksum");
      e.textContent = version_info.checksum;
      elements.heading.append(e);
      e = document.createElement("div");
      e.textContent = "A fast and easy bitTorrent client";
      elements.workarea.append(e);
      e = document.createElement("div");
      e.textContent = "Copyright \xA9 The Transmission Project";
      elements.workarea.append(e);
      e = document.createElement("a");
      e.href = "https://transmissionbt.com/";
      e.target = "_blank";
      e.textContent = "https://transmissionbt.com/";
      elements.workarea.append(e);
      elements.confirm.remove();
      delete elements.confirm;
      return elements;
    }
  };

  // src/context-menu.js
  var ContextMenu = class extends EventTarget {
    constructor(controller, menu_items) {
      super();
      this.action_listener = this._update.bind(this);
      this.controller = controller;
      this.action_manager = controller.action_manager;
      this.action_manager.addEventListener("change", this.action_listener);
      this.handler = controller.handler;
      this.menu_items = menu_items;
      Object.assign(this, this._create());
      this.outside = new OutsideClickListener(this.root);
      this.outside.addEventListener("click", () => {
        if (this.handler) {
          this.handler.classList.remove("selected");
        }
        this.close();
      });
      this.show();
    }
    show() {
      for (const [action, item] of Object.entries(this.actions)) {
        setEnabled(item, this.action_manager.isEnabled(action));
      }
      document.body.append(this.root);
    }
    close() {
      if (!this.closed) {
        this.outside.stop();
        this.action_manager.removeEventListener("change", this.action_listener);
        this.root.remove();
        this.dispatchEvent(new Event("close"));
        for (const key of Object.keys(this)) {
          delete this[key];
        }
        this.closed = true;
      }
    }
    _update(event_) {
      const e = this.actions[event_.action];
      if (e) {
        setEnabled(e, event_.enabled);
      }
    }
    _create() {
      const root = document.createElement("div");
      root.role = "menu";
      root.classList.add("context-menu", "popup");
      root.addEventListener("contextmenu", (e_) => {
        e_.preventDefault();
      });
      root.style.pointerEvents = "none";
      const actions = {};
      const new_item = (action, warn = false) => {
        const item = document.createElement("div");
        const text = this.action_manager.text(action);
        item.role = "menuitem";
        if (warn) {
          item.classList.add("context-menuitem", "warning");
        } else {
          item.classList.add("context-menuitem");
        }
        item.dataset.action = action;
        item.textContent = text;
        const keyshortcuts = this.action_manager.keyshortcuts(action);
        if (keyshortcuts) {
          item.setAttribute("aria-keyshortcuts", keyshortcuts);
        }
        item.addEventListener("click", () => {
          this.action_manager.click(action);
          this.close();
        });
        actions[action] = item;
        return item;
      };
      const new_separator = () => {
        const item = document.createElement("div");
        item.classList.add("context-menu-separator");
        return item;
      };
      const new_submenu = (text, ...items) => {
        const item = document.createElement("div");
        item.className = "context-menuitem";
        item.textContent = text;
        const arrow = document.createElement("div");
        arrow.className = "arrow";
        item.append(arrow);
        const submenu = document.createElement("div");
        submenu.className = "submenu";
        arrow.append(submenu);
        const open = document.createElement("div");
        open.className = "open right";
        submenu.append(open);
        open.append(...items.map((t) => new_item(t)));
        item.addEventListener("click", (e_) => {
          const t = item.lastChild.lastChild;
          if (!e_.target.classList.contains("right") && !e_.target.parentNode.classList.contains("right") && !e_.target.classList.contains("left") && !e_.target.parentNode.classList.contains("left") && t.style.display === "block") {
            t.style.display = "none";
            return;
          }
          for (const p of root.querySelectorAll(".submenu")) {
            p.style.display = "none";
          }
          t.style.display = "block";
          const where = item.getBoundingClientRect();
          const wheret = t.lastChild.getBoundingClientRect();
          const y = Math.min(
            0,
            document.documentElement.clientHeight - window.visualViewport.offsetTop - where.top - t.clientHeight + 3
          );
          const x = Math.min(
            0,
            document.documentElement.clientWidth - window.visualViewport.offsetLeft - where.right - t.clientWidth
          );
          t.style.top = `${y}px`;
          if (x) {
            t.lastChild.className = "open left";
            t.style.left = `${-where.width - wheret.width}px`;
          } else {
            t.lastChild.className = "open right";
            t.style.left = `${x}px`;
          }
        });
        return item;
      };
      if (this.menu_items) {
        for (const item of this.menu_items) {
          root.append(item ? new_item(item) : new_separator());
        }
      } else {
        root.append(
          new_item("resume-selected-torrents"),
          new_item("resume-selected-torrents-now"),
          new_item("pause-selected-torrents"),
          new_separator(),
          new_submenu(
            "Move in the queue",
            "move-top",
            "move-up",
            "move-down",
            "move-bottom"
          ),
          new_separator(),
          new_item("remove-selected-torrents", true),
          new_separator(),
          new_item("verify-selected-torrents"),
          new_item("show-move-dialog"),
          new_item("show-rename-dialog"),
          new_item("show-labels-dialog"),
          new_separator(),
          new_item("reannounce-selected-torrents"),
          new_separator(),
          new_submenu("Select operation", "select-all", "deselect-all")
        );
      }
      return { actions, root };
    }
  };

  // src/formatter.js
  var plural_rules = new Intl.PluralRules();
  var current_locale = plural_rules.resolvedOptions().locale;
  var number_format = new Intl.NumberFormat(current_locale);
  var kilo = 1e3;
  var mem_formatters = [
    new Intl.NumberFormat(current_locale, {
      maximumFractionDigits: 0,
      style: "unit",
      unit: "byte"
    }),
    new Intl.NumberFormat(current_locale, {
      maximumFractionDigits: 0,
      style: "unit",
      unit: "kilobyte"
    }),
    new Intl.NumberFormat(current_locale, {
      maximumFractionDigits: 0,
      style: "unit",
      unit: "megabyte"
    }),
    new Intl.NumberFormat(current_locale, {
      maximumFractionDigits: 2,
      style: "unit",
      unit: "gigabyte"
    }),
    new Intl.NumberFormat(current_locale, {
      maximumFractionDigits: 2,
      style: "unit",
      unit: "terabyte"
    }),
    new Intl.NumberFormat(current_locale, {
      maximumFractionDigits: 2,
      style: "unit",
      unit: "petabyte"
    })
  ];
  var fmt_kBps = new Intl.NumberFormat(current_locale, {
    maximumFractionDigits: 2,
    style: "unit",
    unit: "kilobyte-per-second"
  });
  var fmt_MBps = new Intl.NumberFormat(current_locale, {
    maximumFractionDigits: 2,
    style: "unit",
    unit: "megabyte-per-second"
  });
  var fmt_GBps = new Intl.NumberFormat(current_locale, {
    maximumFractionDigits: 2,
    style: "unit",
    unit: "gigabyte-per-second"
  });
  var Formatter = {
    /** Round a string of a number to a specified number of decimal places */
    _toTruncFixed(number, places) {
      const returnValue = Math.floor(number * 10 ** places) / 10 ** places;
      return returnValue.toFixed(places);
    },
    countString(msgid, msgid_plural, n) {
      return `${this.number(n)} ${this.ngettext(msgid, msgid_plural, n)}`;
    },
    // Formats a memory size into a human-readable string
    // @param {Number} bytes the filesize in bytes
    // @return {String} human-readable string
    mem(bytes) {
      if (bytes < 0) {
        return "Unknown";
      }
      if (bytes === 0) {
        return "None";
      }
      let size = bytes;
      for (const nf of mem_formatters) {
        if (size < kilo) {
          return nf.format(size);
        }
        size /= kilo;
      }
      return "E2BIG";
    },
    ngettext(msgid, msgid_plural, n) {
      return plural_rules.select(n) === "one" ? msgid : msgid_plural;
    },
    number(number) {
      return number_format.format(number);
    },
    // format a percentage to a string
    percentString(x, decimal_places) {
      decimal_places = x < 100 ? decimal_places : 0;
      return this._toTruncFixed(x, decimal_places);
    },
    /*
     *   Format a ratio to a string
     */
    ratioString(x) {
      if (x === -1) {
        return "None";
      }
      if (x === -2) {
        return "&infin;";
      }
      return this.percentString(x, 1);
    },
    /**
     * Formats a disk capacity or file size into a human-readable string
     * @param {Number} bytes the filesize in bytes
     * @return {String} human-readable string
     */
    size(bytes) {
      return this.mem(bytes);
    },
    speed(KBps) {
      if (KBps < 999.95) {
        return fmt_kBps.format(KBps);
      } else if (KBps < 999950) {
        return fmt_MBps.format(KBps / 1e3);
      }
      return fmt_GBps.format(KBps / 1e6);
    },
    speedBps(Bps) {
      return this.speed(this.toKBps(Bps));
    },
    stringSanitizer(str) {
      return ["E2BIG", "NaN"].some((badStr) => str.includes(badStr)) ? `\u2026` : str;
    },
    timeInterval(seconds, granular_depth = 3) {
      const days = Math.floor(seconds / 86400);
      let buffer = [];
      if (days) {
        buffer.push(this.countString("day", "days", days));
      }
      const hours = Math.floor(seconds % 86400 / 3600);
      if (days || hours) {
        buffer.push(this.countString("hour", "hours", hours));
      }
      const minutes = Math.floor(seconds % 3600 / 60);
      if (days || hours || minutes) {
        buffer.push(this.countString("minute", "minutes", minutes));
        buffer = buffer.slice(0, granular_depth);
        return buffer.length > 1 ? `${buffer.slice(0, -1).join(", ")} and ${buffer.slice(-1)}` : buffer[0];
      }
      return this.countString("second", "seconds", Math.floor(seconds % 60));
    },
    timestamp(seconds) {
      if (!seconds) {
        return "N/A";
      }
      const myDate = new Date(seconds * 1e3);
      const now = /* @__PURE__ */ new Date();
      let date = "";
      let time = "";
      const sameYear = now.getFullYear() === myDate.getFullYear();
      const sameMonth = now.getMonth() === myDate.getMonth();
      const dateDiff = now.getDate() - myDate.getDate();
      if (sameYear && sameMonth && Math.abs(dateDiff) <= 1) {
        if (dateDiff === 0) {
          date = "Today";
        } else if (dateDiff === 1) {
          date = "Yesterday";
        } else {
          date = "Tomorrow";
        }
      } else {
        date = myDate.toDateString();
      }
      let hours = myDate.getHours();
      let period = "AM";
      if (hours > 12) {
        hours = hours - 12;
        period = "PM";
      }
      if (hours === 0) {
        hours = 12;
      }
      if (hours < 10) {
        hours = `0${hours}`;
      }
      let minutes = myDate.getMinutes();
      if (minutes < 10) {
        minutes = `0${minutes}`;
      }
      seconds = myDate.getSeconds();
      if (seconds < 10) {
        seconds = `0${seconds}`;
      }
      time = [hours, minutes, seconds].join(":");
      return [date, time, period].join(" ");
    },
    toKBps(Bps) {
      return Math.floor(Bps / kilo);
    }
  };

  // src/file-row.js
  var FileRow = class extends EventTarget {
    isDone() {
      return this.fields.have >= this.fields.size;
    }
    isEditable() {
      return this.fields.torrent.getFileCount() > 1 && !this.isDone();
    }
    refreshWantedHTML() {
      const e = this.elements.root;
      e.classList.toggle("skip", !this.fields.isWanted);
      e.classList.toggle("complete", this.isDone());
      setEnabled(e.checkbox, this.isEditable());
      e.checkbox.checked = this.fields.isWanted;
    }
    refreshProgressHTML() {
      const { size, have } = this.fields;
      const pct = 100 * (size ? have / size : 1);
      const fmt = Formatter;
      const c = `${fmt.size(have)} of ${fmt.size(size)} (${fmt.percentString(
        pct,
        1
      )}%)`;
      setTextContent(this.elements.progress, c);
    }
    refresh() {
      let have = 0;
      let high = false;
      let low = false;
      let normal = false;
      let size = 0;
      let wanted = false;
      const files = this.fields.torrent.getFiles();
      for (const index of this.fields.indices) {
        const file = files[index];
        have += file.bytes_completed;
        size += file.length;
        wanted |= file.wanted;
        switch (file.priority.toString()) {
          case "-1":
            low = true;
            break;
          case "1":
            high = true;
            break;
          default:
            normal = true;
            break;
        }
      }
      addCheckedClass(this.elements.priority_low_button, low);
      addCheckedClass(this.elements.priority_normal_button, normal);
      addCheckedClass(this.elements.priority_high_button, high);
      if (this.fields.have !== have || this.fields.size !== size) {
        this.fields.have = have;
        this.fields.size = size;
        this.refreshProgressHTML();
      }
      if (this.fields.isWanted !== wanted) {
        this.fields.isWanted = wanted;
        this.refreshWantedHTML();
      }
    }
    fireWantedChanged(wanted) {
      const e = new Event("wantedToggled");
      e.indices = [...this.fields.indices];
      e.wanted = wanted;
      this.dispatchEvent(e);
    }
    firePriorityChanged(priority) {
      const e = new Event("priorityToggled");
      e.indices = [...this.fields.indices];
      e.priority = priority;
      this.dispatchEvent(e);
    }
    createRow(torrent, subtree) {
      const root = document.createElement("li");
      root.classList.add("inspector-torrent-file-list-entry");
      root.subtree = subtree;
      this.elements.root = root;
      const right_click = (e_) => {
        if (this.controller.handler) {
          this.controller.handler.classList.remove("selected");
        }
        setTimeout(() => {
          root.classList.add("selected");
        }, 0);
        let file_path = subtree.name;
        let sub = subtree.parent;
        while (sub.name) {
          root.subdir = true;
          file_path = `${sub.name}/${file_path}`;
          const { parent } = sub;
          sub = parent;
        }
        root.file_path = file_path;
        this.controller.handler = root;
        const menu_items = ["show-rename-dialog", null, "copy-name"];
        this.controller.context_menu("#inspector", menu_items);
        e_.preventDefault();
      };
      this.controller.pointer_event(root, right_click);
      let e = document.createElement("input");
      const check_id = makeUUID();
      e.type = "checkbox";
      e.className = "file-wanted-control";
      e.title = "Download file";
      e.id = check_id;
      e.addEventListener(
        "change",
        (event_) => this.fireWantedChanged(event_.target.checked)
      );
      root.checkbox = e;
      root.append(e);
      e = document.createElement("label");
      e.className = "inspector-torrent-file-list-entry-name";
      e.setAttribute("for", check_id);
      setTextContent(e, subtree.name);
      root.append(e);
      root.name_container = e;
      e = document.createElement("div");
      e.className = "inspector-torrent-file-list-entry-progress";
      root.append(e);
      this.elements.progress = e;
      e = document.createElement("div");
      e.className = "file-priority-radiobox";
      const box = e;
      const priority_click_listener = (event_) => this.firePriorityChanged(event_.target.value);
      e = document.createElement("input");
      e.type = "radio";
      e.value = "-1";
      e.className = "low";
      e.title = "Low Priority";
      e.addEventListener("click", priority_click_listener);
      this.elements.priority_low_button = e;
      box.append(e);
      e = document.createElement("input");
      e.type = "radio";
      e.value = "0";
      e.className = "normal";
      e.title = "Normal Priority";
      e.addEventListener("click", priority_click_listener);
      this.elements.priority_normal_button = e;
      box.append(e);
      e = document.createElement("input");
      e.type = "radio";
      e.value = "1";
      e.title = "High Priority";
      e.className = "high";
      e.addEventListener("click", priority_click_listener);
      this.elements.priority_high_button = e;
      box.append(e);
      root.append(box);
      root.style.paddingLeft = `${subtree.depth * 20}px`;
      this.refresh();
    }
    /// PUBLIC
    getElement() {
      return this.elements.root;
    }
    constructor(controller, torrent, subtree) {
      super();
      this.controller = controller;
      this.fields = {
        have: 0,
        indices: subtree.file_indices,
        isWanted: true,
        // priorityHigh: false,
        // priorityLow: false,
        // priorityNormal: false,
        size: 0,
        torrent
      };
      this.elements = {
        priority_high_button: null,
        priority_low_button: null,
        priority_normal_button: null,
        progress: null,
        root: null
      };
      this.createRow(torrent, subtree);
    }
  };

  // src/torrent.js
  var Torrent = class _Torrent extends EventTarget {
    constructor(data) {
      super();
      this.fieldObservers = {};
      this.fields = {};
      this.refresh(data);
      this.setLazyCollatedField("name", "collatedName");
      this.setLazyCollatedField("trackers", "collatedTrackers");
    }
    setLazyCollatedField(name, collated_name) {
      this.notifyOnFieldChange(name, () => delete this.fields[collated_name]);
    }
    notifyOnFieldChange(field, callback) {
      const observers = this.fieldObservers[field] ??= [];
      observers.push(callback);
    }
    setField(o, name, value) {
      const old_value = o[name];
      if (deepEqual(old_value, value)) {
        return false;
      }
      const observers = this.fieldObservers[name];
      if (o === this.fields && observers && observers.length > 0) {
        for (const observer of observers) {
          observer.call(this, value, old_value, name);
        }
      }
      o[name] = value;
      return true;
    }
    // fields.files is an array of unions of RPC's "files" and "fileStats" objects.
    updateFiles(files) {
      let changed = false;
      const myfiles = this.fields.files || [];
      const keys = ["length", "name", "bytes_completed", "wanted", "priority"];
      for (const [index, f] of files.entries()) {
        const myfile = myfiles[index] || {};
        for (const key of keys) {
          if (key in f) {
            changed |= this.setField(myfile, key, f[key]);
          }
        }
        myfiles[index] = myfile;
      }
      this.fields.files = myfiles;
      return changed;
    }
    static collateTrackers(trackers) {
      return trackers.map((t) => t.announce.toLowerCase()).join("	");
    }
    refreshFields(data) {
      let changed = false;
      for (const [key, value] of Object.entries(data)) {
        switch (key) {
          case "files":
          case "file_stats":
            changed |= this.updateFiles(value);
            break;
          case "tracker_stats":
            changed |= this.setField(this.fields, "trackers", value);
            break;
          case "trackers":
            if (!(key in this.fields)) {
              changed |= this.setField(this.fields, key, value);
            }
            break;
          default:
            changed |= this.setField(this.fields, key, value);
        }
      }
      return changed;
    }
    refresh(data) {
      if (this.refreshFields(data)) {
        this.dispatchEvent(new Event("dataChanged"));
      }
    }
    getIndividualFile(file_path) {
      return this.fields.files.find((f) => f.name === file_path);
    }
    ///
    // simple accessors
    getComment() {
      return this.fields.comment;
    }
    getCreator() {
      return this.fields.creator;
    }
    getDateAdded() {
      return this.fields.added_date;
    }
    getDateCreated() {
      return this.fields.date_created;
    }
    getDesiredAvailable() {
      return this.fields.desired_available;
    }
    getDownloadDir() {
      return this.fields.download_dir;
    }
    getDownloadSpeed() {
      return this.fields.rate_download;
    }
    getDownloadedEver() {
      return this.fields.downloaded_ever;
    }
    getError() {
      return this.fields.error;
    }
    getErrorString() {
      return this.fields.error_string;
    }
    getETA() {
      return this.fields.eta;
    }
    getFailedEver() {
      return this.fields.corrupt_ever;
    }
    getFiles() {
      return this.fields.files || [];
    }
    getFile(index) {
      return this.fields.files[index];
    }
    getFileCount() {
      return this.fields.file_count;
    }
    getHashString() {
      return this.fields.hash_string;
    }
    getHave() {
      return this.getHaveValid() + this.getHaveUnchecked();
    }
    getHaveUnchecked() {
      return this.fields.have_unchecked;
    }
    getHaveValid() {
      return this.fields.have_valid;
    }
    getId() {
      return this.fields.id;
    }
    getLabels() {
      return this.fields.labels.toSorted();
    }
    getLastActivity() {
      return this.fields.activity_date;
    }
    getLeftUntilDone() {
      return this.fields.left_until_done;
    }
    getMagnetLink() {
      return this.fields.magnet_link;
    }
    getMetadataPercentComplete() {
      return this.fields.metadata_percent_complete;
    }
    getName() {
      return this.fields.name || "Unknown";
    }
    getPeers() {
      return this.fields.peers || [];
    }
    getPeersConnected() {
      return this.fields.peers_connected;
    }
    getPeersGettingFromUs() {
      return this.fields.peers_getting_from_us;
    }
    getPeersSendingToUs() {
      return this.fields.peers_sending_to_us;
    }
    getPieceCount() {
      return this.fields.piece_count;
    }
    getPieceSize() {
      return this.fields.piece_size;
    }
    getPrimaryMimeType() {
      return this.fields.primary_mime_type || "application/octet-stream";
    }
    getPrivateFlag() {
      return this.fields.is_private;
    }
    getQueuePosition() {
      return this.fields.queue_position;
    }
    getRecheckProgress() {
      return this.fields.recheck_progress;
    }
    getSeedRatioLimit() {
      return this.fields.seed_ratio_limit;
    }
    getSeedRatioMode() {
      return this.fields.seed_ratio_mode;
    }
    getSizeWhenDone() {
      return this.fields.size_when_done;
    }
    getStartDate() {
      return this.fields.start_date;
    }
    getStatus() {
      return this.fields.status;
    }
    getTotalSize() {
      return this.fields.total_size;
    }
    getTrackers() {
      return this.fields.trackers || [];
    }
    getUploadSpeed() {
      return this.fields.rate_upload;
    }
    getUploadRatio() {
      return this.fields.upload_ratio;
    }
    getUploadedEver() {
      return this.fields.uploaded_ever;
    }
    getWebseedsSendingToUs() {
      return this.fields.webseeds_sending_to_us;
    }
    isFinished() {
      return this.fields.is_finished;
    }
    // derived accessors
    hasExtraInfo() {
      return "hash_string" in this.fields;
    }
    isSeeding() {
      return this.getStatus() === _Torrent._StatusSeed;
    }
    isStopped() {
      return this.getStatus() === _Torrent._StatusStopped;
    }
    isChecking() {
      return this.getStatus() === _Torrent._StatusCheck;
    }
    isDownloading() {
      return this.getStatus() === _Torrent._StatusDownload;
    }
    isQueued() {
      return this.getStatus() === _Torrent._StatusDownloadWait || this.getStatus() === _Torrent._StatusSeedWait;
    }
    isDone() {
      return this.getLeftUntilDone() < 1;
    }
    needsMetaData() {
      return this.getMetadataPercentComplete() < 1;
    }
    getActivity() {
      return this.getDownloadSpeed() + this.getUploadSpeed();
    }
    getPercentDoneStr() {
      return Formatter.percentString(100 * this.getPercentDone(), 1);
    }
    getPercentDone() {
      return this.fields.percent_done;
    }
    getStateString() {
      switch (this.getStatus()) {
        case _Torrent._StatusStopped:
          return this.isFinished() ? "Seeding complete" : "Paused";
        case _Torrent._StatusCheckWait:
          return "Queued for verification";
        case _Torrent._StatusCheck:
          return "Verifying local data";
        case _Torrent._StatusDownloadWait:
          return "Queued for download";
        case _Torrent._StatusDownload:
          return "Downloading";
        case _Torrent._StatusSeedWait:
          return "Queued for seeding";
        case _Torrent._StatusSeed:
          return "Seeding";
        case null:
          return "Unknown";
        default:
          return "Error";
      }
    }
    seedRatioLimit(controller) {
      switch (this.getSeedRatioMode()) {
        case _Torrent._RatioUseGlobal:
          return controller.seedRatioLimit();
        case _Torrent._RatioUseLocal:
          return this.getSeedRatioLimit();
        default:
          return -1;
      }
    }
    getErrorMessage() {
      const string = this.getErrorString();
      switch (this.getError()) {
        case _Torrent._ErrTrackerWarning:
          return `Tracker returned a warning: ${string}`;
        case _Torrent._ErrTrackerError:
          return `Tracker returned an error: ${string}`;
        case _Torrent._ErrLocalError:
          return `Error: ${string}`;
        default:
          return null;
      }
    }
    getCollatedName() {
      const f = this.fields;
      if (!f.collatedName && f.name) {
        f.collatedName = f.name.toLowerCase();
      }
      return f.collatedName || "";
    }
    getCollatedTrackers() {
      const f = this.fields;
      if (!f.collatedTrackers && f.trackers) {
        f.collatedTrackers = _Torrent.collateTrackers(f.trackers);
      }
      return f.collatedTrackers || "";
    }
    /****
     *****
     ****/
    testState(state) {
      const s = this.getStatus();
      switch (state) {
        case Prefs.FilterError:
          return this.getError();
        case Prefs.FilterPrivate:
          return this.getPrivateFlag();
        case Prefs.FilterPublic:
          return !this.getPrivateFlag();
        case Prefs.FilterActive:
          return this.getPeersGettingFromUs() > 0 || this.getPeersSendingToUs() > 0 || this.getWebseedsSendingToUs() > 0 || this.isChecking();
        case Prefs.FilterSeeding:
          return s === _Torrent._StatusSeed || s === _Torrent._StatusSeedWait;
        case Prefs.FilterDownloading:
          return s === _Torrent._StatusDownload || s === _Torrent._StatusDownloadWait;
        case Prefs.FilterPaused:
          return this.isStopped();
        case Prefs.FilterFinished:
          return this.isFinished();
        default:
          return true;
      }
    }
    /**
     * @param state one of Prefs.Filter*
     * @param tracker tracker name
     * @param search substring to look for, or null
     * @param labels array of labels. Empty array matches all.
     * @return true if it passes the test, false if it fails
     */
    test(state, tracker, search, labels) {
      let pass = this.testState(state);
      if (pass && search) {
        pass = this.getCollatedName().includes(search.toLowerCase());
      }
      if (pass) {
        const torrent_labels = this.getLabels();
        if (labels.length > 0) {
          pass = labels.some((label) => torrent_labels.includes(label));
        }
      }
      if (pass && tracker && tracker.length > 0) {
        pass = this.getCollatedTrackers().includes(tracker);
      }
      return pass;
    }
    static compareById(ta, tb) {
      return ta.getId() - tb.getId();
    }
    static compareByName(ta, tb) {
      return ta.getCollatedName().localeCompare(tb.getCollatedName()) || _Torrent.compareById(ta, tb);
    }
    static compareByQueue(ta, tb) {
      return ta.getQueuePosition() - tb.getQueuePosition();
    }
    static compareByAge(ta, tb) {
      const a = ta.getDateAdded();
      const b = tb.getDateAdded();
      return b - a || _Torrent.compareByQueue(ta, tb);
    }
    static compareByState(ta, tb) {
      const a = ta.getStatus();
      const b = tb.getStatus();
      return b - a || _Torrent.compareByQueue(ta, tb);
    }
    static compareByActivity(ta, tb) {
      const a = ta.getActivity();
      const b = tb.getActivity();
      return b - a || _Torrent.compareByState(ta, tb);
    }
    static compareByRatio(ta, tb) {
      const a = ta.getUploadRatio();
      const b = tb.getUploadRatio();
      if (a < b) {
        return 1;
      }
      if (a > b) {
        return -1;
      }
      return _Torrent.compareByState(ta, tb);
    }
    static compareByProgress(ta, tb) {
      const a = ta.getPercentDone();
      const b = tb.getPercentDone();
      return a - b || _Torrent.compareByRatio(ta, tb);
    }
    static compareBySize(ta, tb) {
      const a = ta.getTotalSize();
      const b = tb.getTotalSize();
      return a - b || _Torrent.compareByName(ta, tb);
    }
    static compareTorrents(a, b, sortMode, sortDirection) {
      let index = 0;
      switch (sortMode) {
        case Prefs.SortByActivity:
          index = _Torrent.compareByActivity(a, b);
          break;
        case Prefs.SortByAge:
          index = _Torrent.compareByAge(a, b);
          break;
        case Prefs.SortByQueue:
          index = _Torrent.compareByQueue(a, b);
          break;
        case Prefs.SortByProgress:
          index = _Torrent.compareByProgress(a, b);
          break;
        case Prefs.SortBySize:
          index = _Torrent.compareBySize(a, b);
          break;
        case Prefs.SortByState:
          index = _Torrent.compareByState(a, b);
          break;
        case Prefs.SortByRatio:
          index = _Torrent.compareByRatio(a, b);
          break;
        case Prefs.SortByName:
          index = _Torrent.compareByName(a, b);
          break;
        default:
          console.log(`Unrecognized sort mode: ${sortMode}`);
          index = _Torrent.compareByName(a, b);
          break;
      }
      if (sortDirection === Prefs.SortDescending) {
        index = -index;
      }
      return index;
    }
    /**
     * @param torrents an array of Torrent objects
     * @param sortMode one of Prefs.SortBy*
     * @param sortDirection Prefs.SortAscending or Prefs.SortDescending
     */
    static sortTorrents(torrents, sortMode, sortDirection) {
      switch (sortMode) {
        case Prefs.SortByActivity:
          torrents.sort(this.compareByActivity);
          break;
        case Prefs.SortByAge:
          torrents.sort(this.compareByAge);
          break;
        case Prefs.SortByName:
          torrents.sort(this.compareByName);
          break;
        case Prefs.SortByProgress:
          torrents.sort(this.compareByProgress);
          break;
        case Prefs.SortByQueue:
          torrents.sort(this.compareByQueue);
          break;
        case Prefs.SortByRatio:
          torrents.sort(this.compareByRatio);
          break;
        case Prefs.SortBySize:
          torrents.sort(this.compareBySize);
          break;
        case Prefs.SortByState:
          torrents.sort(this.compareByState);
          break;
        default:
          console.log(`Unrecognized sort mode: ${sortMode}`);
          torrents.sort(this.compareByName);
          break;
      }
      if (sortDirection === Prefs.SortDescending) {
        torrents.reverse();
      }
      return torrents;
    }
  };
  Torrent._StatusStopped = 0;
  Torrent._StatusCheckWait = 1;
  Torrent._StatusCheck = 2;
  Torrent._StatusDownloadWait = 3;
  Torrent._StatusDownload = 4;
  Torrent._StatusSeedWait = 5;
  Torrent._StatusSeed = 6;
  Torrent._RatioUseGlobal = 0;
  Torrent._RatioUseLocal = 1;
  Torrent._RatioUnlimited = 2;
  Torrent._ErrNone = 0;
  Torrent._ErrTrackerWarning = 1;
  Torrent._ErrTrackerError = 2;
  Torrent._ErrLocalError = 3;
  Torrent._TrackerInactive = 0;
  Torrent._TrackerWaiting = 1;
  Torrent._TrackerQueued = 2;
  Torrent._TrackerActive = 3;
  Torrent.Fields = {};
  Torrent.Fields.Metadata = [
    "added_date",
    "file_count",
    "name",
    "primary_mime_type",
    "total_size"
  ];
  Torrent.Fields.Stats = [
    "error",
    "error_string",
    "eta",
    "is_finished",
    "is_stalled",
    "labels",
    "left_until_done",
    "metadata_percent_complete",
    "peers_connected",
    "peers_getting_from_us",
    "peers_sending_to_us",
    "percent_done",
    "queue_position",
    "rate_download",
    "rate_upload",
    "recheck_progress",
    "seed_ratio_mode",
    "seed_ratio_limit",
    "size_when_done",
    "status",
    "trackers",
    "download_dir",
    "uploaded_ever",
    "upload_ratio",
    "webseeds_sending_to_us"
  ];
  Torrent.Fields.InfoExtra = [
    "comment",
    "creator",
    "date_created",
    "files",
    "hash_string",
    "is_private",
    "magnet_link",
    "piece_count",
    "piece_size"
  ];
  Torrent.Fields.StatsExtra = [
    "activity_date",
    "corrupt_ever",
    "desired_available",
    "downloaded_ever",
    "file_stats",
    "have_unchecked",
    "have_valid",
    "peers",
    "start_date",
    "tracker_stats"
  ];

  // src/inspector.js
  var peer_column_classes = [
    "encryption",
    "speed-up",
    "speed-down",
    "percent-done",
    "status",
    "peer-address",
    "peer-app-name"
  ];
  var Inspector = class _Inspector extends EventTarget {
    constructor(controller) {
      super();
      this.closed = false;
      this.controller = controller;
      this.elements = this._create();
      this.current_page = this.elements.info.root;
      this.interval = setInterval(this._refreshTorrents.bind(this), 3e3);
      this.name = "inspector";
      this.selection_listener = (event_) => this._setTorrents(event_.selected);
      this.torrent_listener = () => this._updateCurrentPage();
      this.torrents = [];
      this.file_torrent = null;
      this.file_torrent_n = null;
      this.file_rows = null;
      this.elements.dismiss.addEventListener("click", () => this.close());
      Object.seal(this);
      controller.addEventListener(
        "torrent-selection-changed",
        this.selection_listener
      );
      this._setTorrents(this.controller.getSelectedTorrents());
      document.querySelector("#mainwin-workarea").append(this.elements.root);
    }
    close() {
      if (!this.closed) {
        clearInterval(this.interval);
        this._setTorrents([]);
        this.elements.root.remove();
        this.controller.removeEventListener(
          "torrent-selection-changed",
          this.selection_listener
        );
        this.dispatchEvent(new Event("close"));
        for (const property of Object.keys(this)) {
          this[property] = null;
        }
        this.closed = true;
      }
    }
    static _createInfoPage() {
      const root = document.createElement("div");
      root.classList.add("inspector-info-page");
      const elements = { root };
      const append_section_title = (text) => {
        const label = document.createElement("div");
        label.textContent = text;
        label.classList.add("section-label");
        root.append(label);
      };
      const append_row = (text) => {
        const lhs = document.createElement("label");
        setTextContent(lhs, text);
        root.append(lhs);
        const rhs = document.createElement("span");
        root.append(rhs);
        return rhs;
      };
      append_section_title("Activity");
      let rows = [
        ["have", "Have:"],
        ["availability", "Availability:"],
        ["uploaded", "Uploaded:"],
        ["downloaded", "Downloaded:"],
        ["state", "State:"],
        ["running_time", "Running time:"],
        ["remaining_time", "Remaining:"],
        ["last_activity", "Last activity:"],
        ["error", "Error:"]
      ];
      for (const [name, text] of rows) {
        elements[name] = append_row(text);
      }
      append_section_title("Details");
      rows = [
        ["name", "Name:"],
        ["size", "Size:"],
        ["location", "Location:"],
        ["hash", "Hash:"],
        ["privacy", "Privacy:"],
        ["origin", "Origin:"],
        ["date_added", "Date added:"],
        ["magnet_link", "Magnet:"],
        ["comment", "Comment:"],
        ["labels", "Labels:"]
      ];
      for (const [name, text] of rows) {
        elements[name] = append_row(text);
      }
      return elements;
    }
    static _createListPage(list_type, list_id) {
      const root = document.createElement("div");
      const list = document.createElement(list_type);
      list.id = list_id;
      root.append(list);
      return { list, root };
    }
    static _createTiersPage() {
      return _Inspector._createListPage("div", "inspector-tiers-list");
    }
    static _createFilesPage() {
      return _Inspector._createListPage("ul", "inspector-file-list");
    }
    static _createPeersPage() {
      const table = document.createElement("table");
      table.classList.add("peer-list");
      const thead = document.createElement("thead");
      const tr = document.createElement("tr");
      const names = ["", "Up", "Down", "Done", "Status", "Address", "Client"];
      for (const [index, name] of names.entries()) {
        const th = document.createElement("th");
        const classname = peer_column_classes[index];
        if (classname === "encryption") {
          th.dataset.encrypted = true;
        }
        th.classList.add(classname);
        setTextContent(th, name);
        tr.append(th);
      }
      const tbody = document.createElement("tbody");
      thead.append(tr);
      table.append(thead);
      table.append(tbody);
      return {
        root: table,
        tbody
      };
    }
    _create() {
      const pages = {
        files: _Inspector._createFilesPage(),
        info: _Inspector._createInfoPage(),
        peers: _Inspector._createPeersPage(),
        tiers: _Inspector._createTiersPage()
      };
      const on_activated = (page) => {
        this.current_page = page;
        this._updateCurrentPage();
      };
      const elements = createTextualTabsContainer(
        "inspector",
        [
          ["inspector-tab-info", pages.info.root, "Info"],
          ["inspector-tab-peers", pages.peers.root, "Peers"],
          ["inspector-tab-tiers", pages.tiers.root, "Tiers"],
          ["inspector-tab-files", pages.files.root, "Files"]
        ],
        on_activated.bind(this)
      );
      return { ...elements, ...pages };
    }
    _setTorrents(torrents) {
      const key = "dataChanged";
      const callback = this.torrent_listener;
      for (const t of this.torrents) {
        t.removeEventListener(key, callback);
      }
      this.torrents = [...torrents];
      for (const t of this.torrents) {
        t.addEventListener(key, callback);
      }
      this._refreshTorrents();
      this._updateCurrentPage();
    }
    static _needsExtraInfo(torrents) {
      return torrents.some((tor) => !tor.hasExtraInfo());
    }
    _refreshTorrents() {
      const { controller, torrents } = this;
      const ids = torrents.map((t) => t.getId());
      if (ids && ids.length > 0) {
        const fields = ["id", ...Torrent.Fields.StatsExtra];
        if (_Inspector._needsExtraInfo(torrents)) {
          fields.push(...Torrent.Fields.InfoExtra);
        }
        controller.updateTorrents(ids, fields);
      }
    }
    _updateCurrentPage() {
      const { current_page, elements } = this;
      switch (current_page) {
        case elements.files.root:
          this._updateFiles();
          break;
        case elements.info.root:
          this._updateInfo();
          break;
        case elements.peers.root:
          this._updatePeers();
          break;
        case elements.tiers.root:
          this._updateTiers();
          break;
        default:
          console.warn("unexpected page");
          console.log(current_page);
      }
    }
    _updateInfo() {
      const none = "None";
      const mixed = "Mixed";
      const unknown = "Unknown";
      const fmt = Formatter;
      const now = Date.now();
      const { elements: e, torrents } = this;
      const sizeWhenDone = torrents.reduce(
        (accumulator, t) => accumulator + t.getSizeWhenDone(),
        0
      );
      let string = null;
      if (torrents.length === 0) {
        string = none;
      } else if (torrents.every((t) => t.isFinished())) {
        string = "Finished";
      } else if (torrents.every((t) => t.isStopped())) {
        string = "Paused";
      } else {
        const get = (t) => t.getStateString();
        const first = get(torrents[0]);
        string = torrents.every((t) => get(t) === first) ? first : mixed;
      }
      setTextContent(e.info.state, string);
      const stateString = string;
      if (torrents.length === 0) {
        string = none;
      } else {
        const verified = torrents.reduce(
          (accumulator, t) => accumulator + t.getHaveValid(),
          0
        );
        const unverified = torrents.reduce(
          (accumulator, t) => accumulator + t.getHaveUnchecked(),
          0
        );
        const leftUntilDone = torrents.reduce(
          (accumulator, t) => accumulator + t.getLeftUntilDone(),
          0
        );
        const d = 100 * (sizeWhenDone ? (sizeWhenDone - leftUntilDone) / sizeWhenDone : 1);
        string = fmt.percentString(d, 1);
        if (unverified) {
          string = `${fmt.size(verified)} of ${fmt.size(
            sizeWhenDone
          )} (${string}%), ${fmt.size(unverified)} Unverified`;
        } else if (leftUntilDone) {
          string = `${fmt.size(verified)} of ${fmt.size(
            sizeWhenDone
          )} (${string}%)`;
        } else {
          string = `${fmt.size(verified)} (100%)`;
        }
      }
      setTextContent(e.info.have, fmt.stringSanitizer(string));
      if (torrents.length === 0) {
        string = none;
      } else if (sizeWhenDone === 0) {
        string = none;
      } else {
        const available = torrents.reduce(
          (accumulator, t) => t.getHave() + t.getDesiredAvailable(),
          0
        );
        string = `${fmt.percentString(100 * available / sizeWhenDone, 1)}%`;
      }
      setTextContent(e.info.availability, fmt.stringSanitizer(string));
      if (torrents.length === 0) {
        string = none;
      } else {
        const d = torrents.reduce(
          (accumulator, t) => accumulator + t.getDownloadedEver(),
          0
        );
        const f = torrents.reduce(
          (accumulator, t) => accumulator + t.getFailedEver(),
          0
        );
        string = f ? `${fmt.size(d)} (+${fmt.size(f)} discarded after failed checksum)` : fmt.size(d);
      }
      setTextContent(e.info.downloaded, fmt.stringSanitizer(string));
      if (torrents.length === 0) {
        string = none;
      } else {
        const uploaded = torrents.reduce(
          (accumulator, t) => accumulator + t.getUploadedEver(),
          0
        );
        const denominator = torrents.reduce(
          (accumulator, t) => accumulator + t.getSizeWhenDone(),
          0
        ) || torrents.reduce((accumulator, t) => accumulator + t.getHaveValid(), 0);
        string = `${fmt.size(uploaded)} (Ratio: ${fmt.ratioString(
          Utils.ratio(uploaded, denominator)
        )})`;
      }
      setTextContent(e.info.uploaded, string);
      if (torrents.length === 0) {
        string = none;
      } else if (torrents.every((t) => t.isStopped())) {
        string = stateString;
      } else {
        const get = (t) => t.getStartDate();
        const first = get(torrents[0]);
        string = torrents.every((t) => get(t) === first) ? fmt.timeInterval(now / 1e3 - first) : mixed;
      }
      setTextContent(e.info.running_time, string);
      if (torrents.length === 0) {
        string = none;
      } else {
        const get = (t) => t.getETA();
        const first = get(torrents[0]);
        if (!torrents.every((t) => get(t) === first)) {
          string = mixed;
        } else if (first < 0) {
          string = unknown;
        } else {
          string = fmt.timeInterval(first);
        }
      }
      setTextContent(e.info.remaining_time, string);
      if (torrents.length === 0) {
        string = none;
      } else {
        const latest = torrents.reduce(
          (accumulator, t) => Math.max(accumulator, t.getLastActivity()),
          -1
        );
        const now_seconds = Math.floor(now / 1e3);
        if (0 < latest && latest <= now_seconds) {
          const idle_secs = now_seconds - latest;
          string = idle_secs < 5 ? "Active now" : `${fmt.timeInterval(idle_secs)} ago`;
        } else {
          string = none;
        }
      }
      setTextContent(e.info.last_activity, string);
      if (torrents.length === 0) {
        string = none;
      } else {
        const get = (t) => t.getErrorString();
        const first = get(torrents[0]);
        string = torrents.every((t) => get(t) === first) ? first : mixed;
      }
      setTextContent(e.info.error, string || none);
      if (torrents.length === 1) {
        string = torrents[0].getName();
      } else {
        string = torrents.length > 0 ? mixed : none;
      }
      setTextContent(e.info.name, string);
      if (torrents.length === 0) {
        string = none;
      } else {
        const size = torrents.reduce(
          (accumulator, t) => accumulator + t.getTotalSize(),
          0
        );
        if (size) {
          const get = (t) => t.getPieceSize();
          const pieceCount = torrents.reduce(
            (accumulator, t) => accumulator + t.getPieceCount(),
            0
          );
          const pieceString = fmt.number(pieceCount);
          const pieceSize = get(torrents[0]);
          string = torrents.every((t) => get(t) === pieceSize) ? `${fmt.size(size)} (${pieceString} pieces @ ${fmt.mem(pieceSize)})` : `${fmt.size(size)} (${pieceString} pieces)`;
        } else {
          string = "None";
        }
      }
      setTextContent(e.info.size, fmt.stringSanitizer(string));
      if (torrents.length === 0) {
        string = none;
      } else {
        const get = (t) => t.getHashString();
        const first = get(torrents[0]);
        string = torrents.every((t) => get(t) === first) ? first : mixed;
      }
      setTextContent(e.info.hash, string);
      if (torrents.length === 0) {
        string = none;
      } else {
        const get = (t) => t.getPrivateFlag();
        const first = get(torrents[0]);
        if (!torrents.every((t) => get(t) === first)) {
          string = mixed;
        } else if (first) {
          string = "Private to this tracker -- DHT and PEX disabled";
        } else {
          string = "Public torrent";
        }
      }
      setTextContent(e.info.privacy, string);
      if (torrents.length === 0) {
        string = none;
      } else {
        const get = (t) => t.getComment();
        const first = get(torrents[0]);
        string = torrents.every((t) => get(t) === first) ? first : mixed;
      }
      string = string || none;
      if (string.startsWith("https://") || string.startsWith("http://")) {
        string = encodeURI(string);
        e.info.comment.innerHTML = `<a href="${string}" target="_blank" >${string}</a>`;
      } else {
        setTextContent(e.info.comment, string);
      }
      string = torrents.length === 0 ? none : torrents[0].getLabels().join(", ");
      setTextContent(e.info.labels, string);
      if (torrents.length === 0) {
        string = none;
      } else {
        let get = (t) => t.getCreator();
        const creator = get(torrents[0]);
        const mixed_creator = !torrents.every((t) => get(t) === creator);
        get = (t) => t.getDateCreated();
        const date = get(torrents[0]);
        const mixed_date = !torrents.every((t) => get(t) === date);
        const empty_creator = !creator || creator.length === 0;
        const empty_date = !date;
        if (mixed_creator || mixed_date) {
          string = mixed;
        } else if (empty_creator && empty_date) {
          string = unknown;
        } else if (empty_date && !empty_creator) {
          string = `Created by ${creator}`;
        } else if (empty_creator && !empty_date) {
          string = `Created on ${new Date(date * 1e3).toDateString()}`;
        } else {
          string = `Created by ${creator} on ${new Date(
            date * 1e3
          ).toDateString()}`;
        }
      }
      setTextContent(e.info.origin, string);
      if (torrents.length === 0) {
        string = none;
      } else {
        const get = (t) => t.getDownloadDir();
        const first = get(torrents[0]);
        string = torrents.every((t) => get(t) === first) ? first : mixed;
      }
      setTextContent(e.info.location, string);
      if (torrents.length === 0) {
        string = none;
      } else {
        const get = (t) => t.getDateAdded();
        const first = get(torrents[0]);
        string = torrents.every((t) => get(t) === first) ? new Date(first * 1e3).toLocaleString(navigator.language, {
          day: "2-digit",
          hour: "2-digit",
          hour12: false,
          minute: "2-digit",
          month: "short",
          second: "2-digit",
          timeZoneName: "short",
          weekday: "short",
          year: "numeric"
        }) : mixed;
      }
      setTextContent(e.info.date_added, string);
      if (torrents.length === 0) {
        setTextContent(e.info.magnet_link, none);
      } else if (torrents.length > 1) {
        setTextContent(e.info.magnet_link, mixed);
      } else {
        const link = torrents[0].getMagnetLink();
        e.info.magnet_link.innerHTML = `<a class="inspector-info-magnet" href="${link}"><button></button></a>`;
      }
    }
    ///  PEERS PAGE
    static _peerStatusTitle(flag_string) {
      const texts = Object.seal({
        "?": "We unchoked this peer, but they're not interested",
        D: "Downloading from this peer",
        E: "Encrypted Connection",
        H: "Peer was discovered through Distributed Hash Table (DHT)",
        I: "Peer is an incoming connection",
        K: "Peer has unchoked us, but we're not interested",
        O: "Optimistic unchoke",
        T: "Peer is connected via uTP",
        U: "Uploading to peer",
        X: "Peer was discovered through Peer Exchange (PEX)",
        d: "We would download from this peer if they'd let us",
        u: "We would upload to this peer if they'd ask"
      });
      return [...flag_string].filter((ch) => texts[ch]).map((ch) => `${ch}: ${texts[ch]}`).join("\n");
    }
    _updatePeers() {
      const fmt = Formatter;
      const { elements, torrents } = this;
      const { tbody } = elements.peers;
      const cell_setters = [
        (peer, td) => {
          td.dataset.encrypted = peer.is_encrypted;
        },
        (peer, td) => setTextContent(
          td,
          peer.rate_to_peer ? fmt.speedBps(peer.rate_to_peer) : ""
        ),
        (peer, td) => setTextContent(
          td,
          peer.rate_to_client ? fmt.speedBps(peer.rate_to_client) : ""
        ),
        (peer, td) => setTextContent(td, `${Math.floor(peer.progress * 100)}%`),
        (peer, td) => {
          setTextContent(td, peer.flag_str);
          td.setAttribute("title", _Inspector._peerStatusTitle(peer.flag_str));
        },
        (peer, td) => {
          setTextContent(td, peer.address);
          td.setAttribute("title", peer.address);
        },
        (peer, td) => {
          setTextContent(td, peer.client_name);
          td.setAttribute("title", peer.client_name);
        }
      ];
      const rows = [];
      for (const tor of torrents) {
        const tortr = document.createElement("tr");
        tortr.classList.add("torrent-row");
        const tortd = document.createElement("td");
        tortd.setAttribute("colspan", cell_setters.length);
        setTextContent(tortd, tor.getName());
        tortr.append(tortd);
        rows.push(tortr);
        for (const peer of tor.getPeers()) {
          const tr = document.createElement("tr");
          tr.classList.add("peer-row");
          for (const [index, setter] of cell_setters.entries()) {
            const td = document.createElement("td");
            td.classList.add(peer_column_classes[index]);
            setter(peer, td);
            tr.append(td);
          }
          rows.push(tr);
        }
        while (tbody.firstChild) {
          tbody.firstChild.remove();
        }
        tbody.append(...rows);
      }
    }
    /// TRACKERS PAGE
    static getAnnounceState(tracker) {
      switch (tracker.announce_state) {
        case Torrent._TrackerActive:
          return "Announce in progress";
        case Torrent._TrackerWaiting: {
          const timeUntilAnnounce = Math.max(
            0,
            tracker.next_announce_time - Date.now() / 1e3
          );
          return `Next announce in ${Formatter.timeInterval(timeUntilAnnounce)}`;
        }
        case Torrent._TrackerQueued:
          return "Announce is queued";
        case Torrent._TrackerInactive:
          return tracker.is_backup ? "Tracker will be used as a backup" : "Announce not scheduled";
        default:
          return `unknown announce state: ${tracker.announce_state}`;
      }
    }
    static lastAnnounceStatus(tracker) {
      let lastAnnounceLabel = "Last Announce";
      let lastAnnounce = ["N/A"];
      if (tracker.has_announced) {
        const lastAnnounceTime = Formatter.timestamp(tracker.last_announce_time);
        if (tracker.last_announce_succeeded) {
          lastAnnounce = [
            lastAnnounceTime,
            " (got ",
            Formatter.countString(
              "peer",
              "peers",
              tracker.last_announce_peer_count
            ),
            ")"
          ];
        } else {
          lastAnnounceLabel = "Announce error";
          lastAnnounce = [
            tracker.last_announce_result ? `${tracker.last_announce_result} - ` : "",
            lastAnnounceTime
          ];
        }
      }
      return {
        label: lastAnnounceLabel,
        value: lastAnnounce.join("")
      };
    }
    static lastScrapeStatus(tracker) {
      let lastScrapeLabel = "Last Scrape";
      let lastScrape = "N/A";
      if (tracker.has_scraped) {
        const lastScrapeTime = Formatter.timestamp(tracker.last_scrape_time);
        if (tracker.last_scrape_succeeded) {
          lastScrape = lastScrapeTime;
        } else {
          lastScrapeLabel = "Scrape error";
          lastScrape = (tracker.last_scrape_result ? `${tracker.last_scrape_result} - ` : "") + lastScrapeTime;
        }
      }
      return {
        label: lastScrapeLabel,
        value: lastScrape
      };
    }
    static _getOrigin(tracker) {
      try {
        const udp_prefix = "udp://";
        const is_udp = tracker.announce.startsWith(udp_prefix);
        if (is_udp) {
          const http_prefix = "http://";
          const munged = tracker.announce.replace(udp_prefix, http_prefix);
          return new URL(munged).origin.replace(http_prefix, udp_prefix);
        }
        return new URL(tracker.announce).origin;
      } catch {
        return [tracker.sitename || tracker.host || tracker.announce];
      }
    }
    _updateTiers() {
      const na = "N/A";
      const { list } = this.elements.tiers;
      const { torrents } = this;
      const rows = [];
      for (const tor of torrents) {
        if (torrents.length > 1) {
          const title = document.createElement("div");
          title.classList.add("tier-list-torrent");
          setTextContent(title, tor.getName());
          rows.push(title);
        }
        for (const tracker of tor.getTrackers()) {
          const announceState = _Inspector.getAnnounceState(tracker);
          const lastAnnounceStatusHash = _Inspector.lastAnnounceStatus(tracker);
          const lastScrapeStatusHash = _Inspector.lastScrapeStatus(tracker);
          const tier_div = document.createElement("div");
          tier_div.classList.add("tier-list-row");
          let element = document.createElement("div");
          const site = _Inspector._getOrigin(tracker);
          element.classList.add("tier-list-tracker");
          setTextContent(element, `${site} - tier ${tracker.tier + 1}`);
          element.setAttribute("title", tracker.announce);
          tier_div.append(element);
          element = document.createElement("div");
          element.classList.add("tier-announce");
          setTextContent(
            element,
            `${lastAnnounceStatusHash.label}: ${lastAnnounceStatusHash.value}`
          );
          tier_div.append(element);
          element = document.createElement("div");
          element.classList.add("tier-seeders");
          setTextContent(
            element,
            `Seeders: ${tracker.seeder_count > -1 ? tracker.seeder_count : na}`
          );
          tier_div.append(element);
          element = document.createElement("div");
          element.classList.add("tier-state");
          setTextContent(element, announceState);
          tier_div.append(element);
          element = document.createElement("div");
          element.classList.add("tier-leechers");
          setTextContent(
            element,
            `Leechers: ${tracker.leecher_count > -1 ? tracker.leecher_count : na}`
          );
          tier_div.append(element);
          element = document.createElement("div");
          element.classList.add("tier-scrape");
          setTextContent(
            element,
            `${lastScrapeStatusHash.label}: ${lastScrapeStatusHash.value}`
          );
          tier_div.append(element);
          element = document.createElement("div");
          element.classList.add("tier-downloads");
          setTextContent(
            element,
            `Downloads: ${tracker.download_count > -1 ? tracker.download_count : na}`
          );
          tier_div.append(element);
          rows.push(tier_div);
        }
      }
      while (list.firstChild) {
        list.firstChild.remove();
      }
      list.append(...rows);
    }
    ///  FILES PAGE
    _changeFileCommand(fileIndices, command) {
      const { controller, file_torrent } = this;
      const torrentId = file_torrent.getId();
      controller.changeFileCommand(torrentId, fileIndices, command);
    }
    _onFileWantedToggled(event_) {
      const { indices, wanted } = event_;
      this._changeFileCommand(
        indices,
        wanted ? "files_wanted" : "files_unwanted"
      );
    }
    _onFilePriorityToggled(event_) {
      const { indices, priority } = event_;
      let command = null;
      switch (priority.toString()) {
        case "-1":
          command = "priority_low";
          break;
        case "1":
          command = "priority_high";
          break;
        default:
          command = "priority_normal";
      }
      this._changeFileCommand(indices, command);
    }
    _clearFileList() {
      const { list } = this.elements.files;
      while (list.firstChild) {
        list.firstChild.remove();
      }
      this.file_torrent = null;
      this.file_torrent_n = null;
      this.file_rows = null;
    }
    static createFileTreeModel(tor) {
      const leaves = [];
      const tree = {
        children: {},
        file_indices: []
      };
      for (const [index, file] of tor.getFiles().entries()) {
        const { name } = file;
        const tokens = name.split("/");
        let walk = tree;
        for (const [index_, token] of tokens.entries()) {
          let sub = walk.children[token];
          if (!sub) {
            walk.children[token] = sub = {
              children: {},
              depth: index_,
              file_indices: [],
              name: token,
              parent: walk
            };
          }
          walk = sub;
        }
        walk.file_index = index;
        delete walk.children;
        leaves.push(walk);
      }
      for (const leaf of leaves) {
        const { file_index } = leaf;
        let walk = leaf;
        do {
          walk.file_indices.push(file_index);
          walk = walk.parent;
        } while (walk);
      }
      return tree;
    }
    addNodeToView(tor, parent, subtree) {
      const row = new FileRow(this.controller, tor, subtree);
      row.addEventListener("wantedToggled", this._onFileWantedToggled.bind(this));
      row.addEventListener(
        "priorityToggled",
        this._onFilePriorityToggled.bind(this)
      );
      this.file_rows.push(row);
      parent.append(row.getElement());
    }
    addSubtreeToView(tor, parent, sub) {
      if (sub.parent) {
        this.addNodeToView(tor, parent, sub);
      }
      if (sub.children) {
        for (const value of Object.values(sub.children)) {
          this.addSubtreeToView(tor, parent, value);
        }
      }
    }
    _updateFiles() {
      const { list } = this.elements.files;
      const { file_rows, file_torrent, file_torrent_n, torrents } = this;
      if (torrents.length !== 1) {
        this._clearFileList();
        return;
      }
      const [tor] = torrents;
      const n = tor.getFiles().length;
      if (tor !== file_torrent || n !== file_torrent_n) {
        this._clearFileList();
        this.file_torrent = tor;
        this.file_torrent_n = n;
        this.file_rows = [];
        const fragment = document.createDocumentFragment();
        const tree = _Inspector.createFileTreeModel(tor);
        this.addSubtreeToView(tor, fragment, tree);
        list.append(fragment);
      } else {
        for (const row of file_rows) {
          row.refresh();
        }
      }
    }
  };

  // src/move-dialog.js
  var MoveDialog = class _MoveDialog extends EventTarget {
    constructor(controller, remote) {
      super();
      this.controller = controller;
      this.remote = remote;
      this.elements = {};
      this.torrents = [];
      this.show();
    }
    show() {
      const torrents = this.controller.getSelectedTorrents();
      if (torrents.length === 0) {
        return;
      }
      this.torrents = torrents;
      this.elements = _MoveDialog._create();
      this.elements.confirm.addEventListener("click", () => this._onConfirm());
      this.elements.dismiss.addEventListener("click", () => this._onDismiss());
      this.elements.entry.value = torrents[0].getDownloadDir();
      document.body.append(this.elements.root);
      this.elements.entry.focus();
    }
    close() {
      this.elements.root.remove();
      this.dispatchEvent(new Event("close"));
      delete this.controller;
      delete this.remote;
      delete this.elements;
      delete this.torrents;
    }
    _onDismiss() {
      this.close();
    }
    _onConfirm() {
      const ids = this.torrents.map((tor) => tor.getId());
      const path = this.elements.entry.value.trim();
      this.remote.moveTorrents(ids, path);
      this.close();
    }
    static _create() {
      const elements = createDialogContainer("move-dialog");
      elements.root.setAttribute("aria-label", "Move Torrent");
      elements.heading.textContent = "Set Torrent Location";
      confirm.textContent = "Apply";
      const label = document.createElement("label");
      label.setAttribute("for", "torrent-path");
      label.textContent = "Location:";
      elements.workarea.append(label);
      const entry = document.createElement("input");
      entry.setAttribute("type", "text");
      entry.id = "torrent-path";
      elements.entry = entry;
      elements.workarea.append(entry);
      return elements;
    }
  };

  // src/alert-dialog.js
  var AlertDialog = class _AlertDialog extends EventTarget {
    constructor(options) {
      super();
      this.elements = _AlertDialog._create(options);
      this.elements.dismiss.addEventListener("click", () => this._onDismiss());
      this.options = options;
      document.body.append(this.elements.root);
      this.elements.dismiss.focus();
    }
    close() {
      if (!this.closed) {
        this.elements.root.remove();
        this.dispatchEvent(new Event("close"));
        for (const key of Object.keys(this)) {
          delete this[key];
        }
        this.closed = true;
      }
    }
    _onDismiss() {
      this.close();
    }
    static _create(options) {
      const { heading, message } = options;
      const elements = createDialogContainer("confirm-dialog");
      elements.confirm.remove();
      delete elements.confirm;
      elements.heading.textContent = heading;
      elements.workarea.textContent = message;
      return elements;
    }
  };

  // src/remote.js
  var RPC = {
    _DaemonVersion: "version",
    _DownSpeedLimit: "speed_limit_down",
    _DownSpeedLimited: "speed_limit_down_enabled",
    _JsonRpcVersion: "2.0",
    _QueueMoveBottom: "queue_move_bottom",
    _QueueMoveDown: "queue_move_down",
    _QueueMoveTop: "queue_move_top",
    _QueueMoveUp: "queue_move_up",
    _TurtleDownSpeedLimit: "alt_speed_down",
    _TurtleState: "alt_speed_enabled",
    _TurtleUpSpeedLimit: "alt_speed_up",
    _UpSpeedLimit: "speed_limit_up",
    _UpSpeedLimited: "speed_limit_up_enabled"
  };
  var Remote = class _Remote {
    _connection_alert = null;
    _session_id = "";
    _server_url = null;
    _server_auth = null;
    // TODO: decouple from controller
    constructor(controller, currentServer) {
      this._controller = controller;
      this.setServer(currentServer);
    }
    setServer(server) {
      if (!server) {
        this._server_url = null;
        this._server_auth = null;
        return;
      }
      this._server_url = server.address;
      if (server.login && server.password) {
        const credentials = btoa(`${server.login}:${server.password}`);
        this._server_auth = `Basic ${credentials}`;
      } else {
        this._server_auth = null;
      }
      this._session_id = "";
    }
    sendRequest(data, callback, context) {
      if (!this._server_url) {
        return;
      }
      const headers = new Headers();
      headers.append("cache-control", "no-cache");
      headers.append("content-type", "application/json");
      headers.append("pragma", "no-cache");
      if (this._session_id) {
        headers.append(_Remote._SessionHeader, this._session_id);
      }
      if (this._server_auth) {
        headers.append("Authorization", this._server_auth);
      }
      let response_argument = null;
      fetch(this._server_url, {
        body: JSON.stringify(data),
        headers,
        method: "POST"
      }).then((response) => {
        response_argument = response;
        switch (response.status) {
          case 409: {
            const error = new Error(_Remote._SessionHeader);
            error.header = response.headers.get(_Remote._SessionHeader);
            throw error;
          }
          case 204:
            return null;
          default:
            return response.json();
        }
      }).then((payload) => {
        if (callback) {
          callback.call(context, payload, response_argument);
        }
        if (this._connection_alert) {
          this._connection_alert.close();
          this._connection_alert = null;
        }
      }).catch((error) => {
        if (error.message === _Remote._SessionHeader) {
          this._session_id = error.header;
          this.sendRequest(data, callback, context);
          return;
        }
        console.trace(error);
        this._controller.togglePeriodicSessionRefresh(false);
        this._connection_alert = new AlertDialog({
          heading: "Connection failed",
          message: "Could not connect to the server. You may need to reload the page to reconnect."
        });
        this._controller.setCurrentPopup(this._connection_alert);
      });
    }
    // TODO: return a Promise
    loadDaemonPrefs(callback, context) {
      const o = {
        id: "webui",
        jsonrpc: RPC._JsonRpcVersion,
        method: "session_get"
      };
      this.sendRequest(o, callback, context);
    }
    checkPort(ip_protocol, callback, context) {
      const o = {
        id: "webui",
        jsonrpc: RPC._JsonRpcVersion,
        method: "port_test",
        params: {
          ip_protocol
        }
      };
      this.sendRequest(o, callback, context);
    }
    renameTorrent(torrentIds, oldpath, newname, callback, context) {
      const o = {
        id: "webui",
        jsonrpc: RPC._JsonRpcVersion,
        method: "torrent_rename_path",
        params: {
          ids: torrentIds,
          name: newname,
          path: oldpath
        }
      };
      this.sendRequest(o, callback, context);
    }
    setLabels(torrentIds, labels, callback) {
      const params = {
        ids: torrentIds,
        labels
      };
      this.sendRequest(
        {
          id: "webui",
          jsonrpc: RPC._JsonRpcVersion,
          method: "torrent_set",
          params
        },
        callback
      );
    }
    loadDaemonStats(callback, context) {
      const o = {
        id: "webui",
        jsonrpc: RPC._JsonRpcVersion,
        method: "session_stats"
      };
      this.sendRequest(o, callback, context);
    }
    updateTorrents(torrentIds, fields, callback, context) {
      const o = {
        id: "webui",
        jsonrpc: RPC._JsonRpcVersion,
        method: "torrent_get",
        params: {
          fields,
          format: "table"
        }
      };
      if (torrentIds) {
        o.params.ids = torrentIds;
      }
      this.sendRequest(o, (response) => {
        const { torrents, removed } = response.result;
        callback.call(context, torrents, removed);
      });
    }
    getFreeSpace(dir, callback, context) {
      const o = {
        id: "webui",
        jsonrpc: RPC._JsonRpcVersion,
        method: "free_space",
        params: { path: dir }
      };
      this.sendRequest(o, (response) => {
        const { path, size_bytes } = response.result;
        callback.call(context, path, size_bytes);
      });
    }
    changeFileCommand(torrentId, fileIndices, command) {
      const params = {
        ids: [torrentId]
      };
      params[command] = fileIndices;
      this.sendRequest(
        {
          jsonrpc: RPC._JsonRpcVersion,
          method: "torrent_set",
          params
        },
        () => {
          this._controller.refreshTorrents([torrentId]);
        }
      );
    }
    sendTorrentSetRequests(method, torrent_ids, params, callback, context) {
      params ||= {};
      params.ids = torrent_ids;
      const o = {
        id: "webui",
        jsonrpc: RPC._JsonRpcVersion,
        method,
        params
      };
      this.sendRequest(o, callback, context);
    }
    sendTorrentActionRequests(method, torrent_ids, callback, context) {
      this.sendTorrentSetRequests(method, torrent_ids, null, callback, context);
    }
    startTorrents(torrent_ids, noqueue, callback, context) {
      const name = noqueue ? "torrent_start_now" : "torrent_start";
      this.sendTorrentActionRequests(name, torrent_ids, callback, context);
    }
    stopTorrents(torrent_ids, callback, context) {
      this.sendTorrentActionRequests(
        "torrent_stop",
        torrent_ids,
        callback,
        context
      );
    }
    moveTorrents(torrent_ids, new_location, callback, context) {
      this.sendTorrentSetRequests(
        "torrent_set_location",
        torrent_ids,
        {
          location: new_location,
          move: true
        },
        callback,
        context
      );
    }
    removeTorrents(torrents, trash) {
      const o = {
        jsonrpc: RPC._JsonRpcVersion,
        method: "torrent_remove",
        params: {
          delete_local_data: trash,
          ids: []
        }
      };
      if (torrents) {
        for (let index = 0, length_ = torrents.length; index < length_; ++index) {
          o.params.ids.push(torrents[index].getId());
        }
      }
      this.sendRequest(o, () => {
        this._controller.refreshTorrents();
      });
    }
    verifyTorrents(torrent_ids, callback, context) {
      this.sendTorrentActionRequests(
        "torrent_verify",
        torrent_ids,
        callback,
        context
      );
    }
    reannounceTorrents(torrent_ids, callback, context) {
      this.sendTorrentActionRequests(
        "torrent_reannounce",
        torrent_ids,
        callback,
        context
      );
    }
    addTorrentByUrl(url, options) {
      if (/^[\da-f]{40}$/i.test(url)) {
        url = `magnet:?xt=urn:btih:${url}`;
      }
      const o = {
        jsonrpc: RPC._JsonRpcVersion,
        method: "torrent_add",
        params: {
          filename: url,
          paused: options.paused
        }
      };
      this.sendRequest(o, () => {
        this._controller.refreshTorrents();
      });
    }
    savePrefs(params) {
      const o = {
        jsonrpc: RPC._JsonRpcVersion,
        method: "session_set",
        params
      };
      this.sendRequest(o, () => {
        this._controller.loadDaemonPrefs();
      });
    }
    updateBlocklist() {
      const o = {
        jsonrpc: RPC._JsonRpcVersion,
        method: "blocklist_update"
      };
      this.sendRequest(o, () => {
        this._controller.loadDaemonPrefs();
      });
    }
    // Added queue calls
    moveTorrentsToTop(torrent_ids, callback, context) {
      this.sendTorrentActionRequests(
        RPC._QueueMoveTop,
        torrent_ids,
        callback,
        context
      );
    }
    moveTorrentsToBottom(torrent_ids, callback, context) {
      this.sendTorrentActionRequests(
        RPC._QueueMoveBottom,
        torrent_ids,
        callback,
        context
      );
    }
    moveTorrentsUp(torrent_ids, callback, context) {
      this.sendTorrentActionRequests(
        RPC._QueueMoveUp,
        torrent_ids,
        callback,
        context
      );
    }
    moveTorrentsDown(torrent_ids, callback, context) {
      this.sendTorrentActionRequests(
        RPC._QueueMoveDown,
        torrent_ids,
        callback,
        context
      );
    }
  };
  Remote._SessionHeader = "X-Transmission-Session-Id";

  // src/open-dialog.js
  var is_ios = /iPad|iPhone|iPod/.test(navigator.userAgent) && !globalThis.MSStream;
  var is_safari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  var can_use_input_accept = !(is_ios && is_safari);
  var OpenDialog = class extends EventTarget {
    constructor(controller, remote, url = "", files = null) {
      super();
      this.controller = controller;
      this.remote = remote;
      this.elements = this._create(url);
      this.elements.dismiss.addEventListener("click", () => this._onDismiss());
      this.elements.confirm.addEventListener("click", () => this._onConfirm());
      document.body.append(this.elements.root);
      if (files) {
        this.elements.file_input.files = files;
      }
      this._updateFreeSpaceInAddDialog();
      this.elements.url_input.focus();
    }
    close() {
      if (!this.closed) {
        clearInterval(this.interval);
        this.elements.root.remove();
        this.dispatchEvent(new Event("close"));
        for (const key of Object.keys(this)) {
          delete this[key];
        }
        this.closed = true;
      }
    }
    _onDismiss() {
      this.close();
    }
    _updateFreeSpaceInAddDialog() {
      const path = this.elements.folder_input.value;
      this.remote.getFreeSpace(path, (dir, bytes) => {
        if (!this.closed) {
          this.elements.freespace.textContent = bytes > 0 ? `${Formatter.size(bytes)} Free` : "";
        }
      });
    }
    _onConfirm() {
      const { controller, elements, remote } = this;
      const { file_input, folder_input, start_input, url_input } = elements;
      const paused = !start_input.checked;
      const destination = folder_input.value.trim();
      for (const file of file_input.files) {
        const reader = new FileReader();
        reader.addEventListener("load", (e) => {
          const contents = e.target.result;
          const key = "base64,";
          const index = contents.indexOf(key);
          if (index === -1) {
            return;
          }
          const o = {
            id: "webui",
            jsonrpc: RPC._JsonRpcVersion,
            method: "torrent_add",
            params: {
              download_dir: destination,
              metainfo: contents.slice(Math.max(0, index + key.length)),
              paused
            }
          };
          remote.sendRequest(o, (response) => {
            if ("error" in response) {
              const message = response.error.data?.errorString ?? response.error.message;
              alert(`Error adding "${file.name}": ${message}`);
              controller.setCurrentPopup(
                new AlertDialog({
                  heading: `Error adding "${file.name}"`,
                  message
                })
              );
            }
          });
        });
        reader.readAsDataURL(file);
      }
      let url = url_input.value.trim();
      if (url.length > 0) {
        if (/^[\da-f]{40}$/i.test(url)) {
          url = `magnet:?xt=urn:btih:${url}`;
        }
        const o = {
          id: "webui",
          jsonrpc: RPC._JsonRpcVersion,
          method: "torrent_add",
          params: {
            download_dir: destination,
            filename: url,
            paused
          }
        };
        remote.sendRequest(o, (payload) => {
          if ("error" in payload) {
            controller.setCurrentPopup(
              new AlertDialog({
                heading: `Error adding "${url}"`,
                message: payload.error.data?.errorString ?? payload.error.message
              })
            );
          }
        });
      }
      this._onDismiss();
    }
    _create(url) {
      const elements = createDialogContainer();
      const { confirm: confirm2, root, heading, workarea } = elements;
      root.classList.add("open-torrent");
      heading.textContent = "Add Torrents";
      confirm2.textContent = "Add";
      let input_id = makeUUID();
      let label = document.createElement("label");
      label.setAttribute("for", input_id);
      label.textContent = "Please select torrent files to add:";
      workarea.append(label);
      let input = document.createElement("input");
      input.type = "file";
      input.name = "torrent-files[]";
      input.id = input_id;
      input.multiple = true;
      if (can_use_input_accept) {
        input.accept = ".torrent,application/x-bittorrent";
      }
      workarea.append(input);
      elements.file_input = input;
      input_id = makeUUID();
      label = document.createElement("label");
      label.setAttribute("for", input_id);
      label.textContent = "Or enter a URL:";
      workarea.append(label);
      input = document.createElement("input");
      input.type = "url";
      input.id = input_id;
      input.value = url;
      workarea.append(input);
      elements.url_input = input;
      input_id = makeUUID();
      label = document.createElement("label");
      label.id = "add-dialog-folder-label";
      label.for = input_id;
      label.textContent = "Destination folder: ";
      workarea.append(label);
      const freespace = document.createElement("span");
      freespace.id = "free-space-text";
      label.append(freespace);
      workarea.append(label);
      elements.freespace = freespace;
      input = document.createElement("input");
      input.type = "text";
      input.id = "add-dialog-folder-input";
      input.addEventListener("change", () => this._updateFreeSpaceInAddDialog());
      input.value = this.controller.session_properties.download_dir;
      workarea.append(input);
      elements.folder_input = input;
      const checkarea = document.createElement("div");
      workarea.append(checkarea);
      const check = document.createElement("input");
      check.type = "checkbox";
      check.id = "auto-start-check";
      check.checked = this.controller.shouldAddedTorrentsStart();
      checkarea.append(check);
      elements.start_input = check;
      label = document.createElement("label");
      label.id = "auto-start-label";
      label.setAttribute("for", check.id);
      label.textContent = "Start when added";
      checkarea.append(label);
      return elements;
    }
  };

  // src/overflow-menu.js
  function make_section(classname, title) {
    const section = document.createElement("fieldset");
    section.classList.add("section", classname);
    const legend = document.createElement("legend");
    legend.classList.add("title");
    legend.textContent = title;
    section.append(legend);
    return section;
  }
  function make_button(parent, text, action, on_click) {
    const button = document.createElement("button");
    button.textContent = text;
    button.addEventListener("click", on_click);
    parent.append(button);
    button.dataset.action = action;
    return button;
  }
  var OverflowMenu = class extends EventTarget {
    constructor(session_manager, prefs, remote, action_manager) {
      super();
      this.action_listener = this._onActionChange.bind(this);
      this.action_manager = action_manager;
      this.action_manager.addEventListener("change", this.action_listener);
      this.prefs_listener = this._onPrefsChange.bind(this);
      this.prefs = prefs;
      this.prefs.addEventListener("change", this.prefs_listener);
      this.closed = false;
      this.remote = remote;
      this.name = "overflow-menu";
      this.session_listener = this._onSessionChange.bind(this);
      this.session_manager = session_manager;
      this.session_manager.addEventListener(
        "session-change",
        this.session_listener
      );
      const { session_properties } = session_manager;
      Object.assign(this, this._create(session_properties));
      this.outside = new OutsideClickListener(this.root);
      this.outside.addEventListener("click", () => this.close());
      Object.seal(this);
      this.show();
    }
    show() {
      document.body.append(this.root);
    }
    close() {
      if (!this.closed) {
        this.outside.stop();
        this.session_manager.removeEventListener(
          "session-change",
          this.session_listener
        );
        this.action_manager.removeEventListener("change", this.action_listener);
        this.prefs.removeEventListener("change", this.prefs_listener);
        this.root.remove();
        this.dispatchEvent(new Event("close"));
        for (const key of Object.keys(this)) {
          this[key] = null;
        }
        this.closed = true;
      }
    }
    _onSessionChange(event_) {
      const { alt_speed_check } = this.elements;
      const { session_properties } = event_;
      alt_speed_check.checked = session_properties[RPC._TurtleState];
    }
    _onPrefsChange(event_) {
      switch (event_.key) {
        case Prefs.SortDirection:
        case Prefs.SortMode:
          this.root.querySelector(`[data-pref="${event_.key}"]`).value = event_.value;
          break;
        default:
          break;
      }
    }
    _onActionChange(event_) {
      const element = this.actions[event_.action];
      if (element) {
        this._updateElement(element);
      }
    }
    _updateElement(element) {
      if (element.dataset.action) {
        const { action } = element.dataset;
        const shortcuts = this.action_manager.keyshortcuts(action);
        if (shortcuts) {
          element.setAttribute("aria-keyshortcuts", shortcuts);
        }
        setEnabled(element, this.action_manager.isEnabled(action));
      }
    }
    _onClick(event_) {
      const { action, pref } = event_.target.dataset;
      if (action) {
        this.action_manager.click(action);
        return;
      }
      if (pref) {
        this.prefs[pref] = event_.target.value;
        return;
      }
      console.log("unhandled");
      console.log(event_);
      console.trace();
    }
    _create(session_properties) {
      session_properties = session_properties || {};
      const actions = {};
      const elements = {};
      const on_click = this._onClick.bind(this);
      const root = document.createElement("div");
      root.classList.add("overflow-menu", "popup");
      let div = document.createElement("div");
      const add_checkbox = (text, listener2) => {
        const check = document.createElement("input");
        check.id = makeUUID();
        check.type = "checkbox";
        const label2 = document.createElement("label");
        label2.htmlFor = check.id;
        label2.textContent = text;
        div.append(check, label2);
        listener2(check);
      };
      let section = make_section("display", "Display");
      root.append(section);
      let options = document.createElement("div");
      options.id = "display-options";
      section.append(options);
      div.classList.add("table-row");
      options.append(div);
      let label = document.createElement("label");
      label.id = "display-sort-mode-label";
      label.textContent = "Sort by";
      div.append(label);
      let select = document.createElement("select");
      select.id = "display-sort-mode-select";
      select.dataset.pref = Prefs.SortMode;
      div.append(select);
      const sort_modes = [
        [Prefs.SortByActivity, "Activity"],
        [Prefs.SortByAge, "Age"],
        [Prefs.SortByName, "Name"],
        [Prefs.SortByProgress, "Progress"],
        [Prefs.SortByQueue, "Queue order"],
        [Prefs.SortByRatio, "Ratio"],
        [Prefs.SortBySize, "Size"],
        [Prefs.SortByState, "State"]
      ];
      for (const [value, text] of sort_modes) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = text;
        select.append(option);
      }
      label.htmlFor = select.id;
      select.value = this.prefs.sort_mode;
      select.addEventListener("change", (event_) => {
        this.prefs.sort_mode = event_.target.value;
      });
      div = document.createElement("div");
      div.classList.add("table-row");
      options.append(div);
      let listener = (e2) => {
        e2.dataset.pref = Prefs.SortDirection;
        e2.checked = this.prefs.sort_direction !== Prefs.SortAscending;
        e2.addEventListener("input", (event_) => {
          this.prefs.sort_direction = event_.target.checked ? Prefs.SortDescending : Prefs.SortAscending;
        });
      };
      add_checkbox("Reverse sort", listener);
      div = document.createElement("div");
      div.classList.add("table-row");
      options.append(div);
      listener = (e2) => {
        e2.checked = this.prefs.display_mode === Prefs.DisplayCompact;
        e2.addEventListener("change", (event_) => {
          const { checked } = event_.target;
          this.prefs.display_mode = checked ? Prefs.DisplayCompact : Prefs.DisplayFull;
        });
      };
      add_checkbox(this.action_manager.text("toggle-compact-rows"), listener);
      div = document.createElement("div");
      div.classList.add("table-row");
      options.append(div);
      listener = (e2) => {
        e2.checked = this.prefs.contrast_mode === Prefs.ContrastMore;
        e2.addEventListener("change", (event_) => {
          const { checked } = event_.target;
          this.prefs.contrast_mode = checked ? Prefs.ContrastMore : Prefs.ContrastLess;
        });
      };
      add_checkbox(this.action_manager.text("toggle-contrast"), listener);
      div = document.createElement("div");
      div.classList.add("table-row", "display-fullscreen-row");
      options.append(div);
      listener = (e2) => {
        const is_fullscreen = () => document.fullscreenElement !== null;
        e2.checked = is_fullscreen();
        document.addEventListener("fullscreenchange", () => {
          e2.checked = is_fullscreen();
        });
        e2.addEventListener("change", () => {
          if (is_fullscreen()) {
            document.exitFullscreen();
          } else {
            document.body.requestFullscreen();
          }
        });
      };
      add_checkbox("Fullscreen", listener);
      section = make_section("speed", "Speed Limit");
      root.append(section);
      options = document.createElement("div");
      options.id = "speed-options";
      section.append(options);
      div = document.createElement("div");
      div.classList.add("speed-up");
      options.append(div);
      label = document.createElement("label");
      label.id = "speed-up-label";
      label.textContent = "Upload:";
      div.append(label);
      const unlimited = "Unlimited";
      select = document.createElement("select");
      select.id = "speed-up-select";
      div.append(select);
      const speeds = [
        "50",
        "100",
        "250",
        "500",
        "1000",
        "2500",
        "5000",
        "10000",
        unlimited
      ];
      for (const speed of [
        ...new Set(speeds).add(`${session_properties[RPC._UpSpeedLimit]}`).values()
      ].toSorted((a, b) => a - b)) {
        const option = document.createElement("option");
        option.value = speed;
        option.textContent = speed === unlimited ? unlimited : Formatter.speed(speed);
        select.append(option);
      }
      label.htmlFor = select.id;
      select.value = session_properties[RPC._UpSpeedLimited] ? `${session_properties[RPC._UpSpeedLimit]}` : unlimited;
      select.addEventListener("change", (event_) => {
        const { value } = event_.target;
        console.log(event_);
        if (value === unlimited) {
          this.remote.savePrefs({ [RPC._UpSpeedLimited]: false });
        } else {
          this.remote.savePrefs({
            [RPC._UpSpeedLimited]: true,
            [RPC._UpSpeedLimit]: Number.parseInt(value, 10)
          });
        }
      });
      div = document.createElement("div");
      div.classList.add("speed-down");
      options.append(div);
      label = document.createElement("label");
      label.id = "speed-down-label";
      label.textContent = "Download:";
      div.append(label);
      select = document.createElement("select");
      select.id = "speed-down-select";
      div.append(select);
      for (const speed of [
        ...new Set(speeds).add(`${session_properties[RPC._DownSpeedLimit]}`).values()
      ].toSorted((a, b) => a - b)) {
        const option = document.createElement("option");
        option.value = speed;
        option.textContent = speed === unlimited ? unlimited : Formatter.speed(speed);
        select.append(option);
      }
      label.htmlFor = select.id;
      select.value = session_properties[RPC._DownSpeedLimited] ? `${session_properties[RPC._DownSpeedLimit]}` : unlimited;
      select.addEventListener("change", (event_) => {
        const { value } = event_.target;
        console.log(event_);
        if (value === unlimited) {
          this.remote.savePrefs({ [RPC._DownSpeedLimited]: false });
        } else {
          this.remote.savePrefs({
            [RPC._DownSpeedLimited]: true,
            [RPC._DownSpeedLimit]: Number.parseInt(value, 10)
          });
        }
      });
      div = document.createElement("div");
      div.classList.add("alt-speed");
      options.append(div);
      listener = (e2) => {
        e2.checked = session_properties[RPC._TurtleState];
        elements.alt_speed_check = e2;
        e2.addEventListener("change", (event_) => {
          this.remote.savePrefs({
            [RPC._TurtleState]: event_.target.checked
          });
        });
        const turtle = document.createElement("label");
        turtle.htmlFor = e2.id;
        turtle.id = "alt-speed-image";
        const parentheses = document.createElement("label");
        parentheses.htmlFor = e2.id;
        const up = Formatter.speed(session_properties[RPC._TurtleUpSpeedLimit]);
        const dn = Formatter.speed(session_properties[RPC._TurtleDownSpeedLimit]);
        parentheses.textContent = `(${up} up, ${dn} down)`;
        div.append(turtle, parentheses);
      };
      add_checkbox("Use Temp limits", listener);
      section = make_section("actions", "Actions");
      root.append(section);
      for (const action_name of [
        "show-preferences-dialog",
        "show-servers-dialog",
        "show-shortcuts-dialog",
        "pause-all-torrents",
        "start-all-torrents"
      ]) {
        const text = this.action_manager.text(action_name);
        actions[action_name] = make_button(section, text, action_name, on_click);
      }
      section = make_section("help", "Help");
      root.append(section);
      options = document.createElement("div");
      section.append(options);
      for (const action_name of ["show-statistics-dialog", "show-about-dialog"]) {
        const text = this.action_manager.text(action_name);
        actions[action_name] = make_button(options, text, action_name, on_click);
      }
      const e = document.createElement("a");
      e.href = "https://transmissionbt.com/donate.html";
      e.target = "_blank";
      e.textContent = "Donate";
      options.append(e);
      this._updateElement = this._updateElement.bind(this);
      return { actions, elements, root };
    }
  };

  // src/prefs-dialog.js
  var PrefsDialog = class _PrefsDialog extends EventTarget {
    static _initTimeDropDown(e) {
      for (let index = 0; index < 24 * 4; ++index) {
        const hour = index / 4;
        const mins = index % 4 * 15;
        const value = index * 15;
        const content = `${hour}:${mins || "00"}`;
        e.options[index] = new Option(content, value);
      }
    }
    static _initDayDropDown(e) {
      const options = [
        ["Everyday", "127"],
        ["Weekdays", "62"],
        ["Weekends", "65"],
        ["Sunday", "1"],
        ["Monday", "2"],
        ["Tuesday", "4"],
        ["Wednesday", "8"],
        ["Thursday", "16"],
        ["Friday", "32"],
        ["Saturday", "64"]
      ];
      for (let index = 0; options[index]; ++index) {
        const [text, value] = options[index];
        e.options[index] = new Option(text, value);
      }
    }
    _checkPort() {
      for (const [key, element] of Object.entries(
        this.elements.network.port_status_label
      )) {
        delete element.dataset.open;
        setTextContent(element, "Checking...");
        this.remote.checkPort(
          key,
          (response) => this._onPortChecked(key, response),
          this
        );
      }
    }
    _onPortChecked(ip_protocol, response) {
      if (this.closed) {
        return;
      }
      const args = response.result ?? response.error?.data ?? {};
      const element = this.elements.network.port_status_label[ip_protocol];
      const is_open = args.port_is_open ?? false;
      element.dataset.open = is_open;
      if ("port_is_open" in args) {
        setTextContent(element, is_open ? "Open" : "Closed");
      } else {
        setTextContent(element, "Error");
      }
    }
    _setBlocklistButtonEnabled(b) {
      const e = this.elements.peers.blocklist_update_button;
      setEnabled(e, b);
      e.value = b ? "Update" : "Updating...";
    }
    static _getValue(e) {
      if (e.tagName === "TEXTAREA") {
        return e.value;
      }
      switch (e.type) {
        case "checkbox":
        case "radio":
          return e.checked;
        case "number":
        case "select-one":
        case "text":
        case "url": {
          const string = e.value;
          if (Number.parseInt(string, 10).toString() === string) {
            return Number.parseInt(string, 10);
          }
          if (Number.parseFloat(string).toString() === string) {
            return Number.parseFloat(string);
          }
          return string;
        }
        default:
          return null;
      }
    }
    _onMaybePortChanged(key) {
      if (key === "peer_port" || key === "port_forwarding_enabled") {
        this._checkPort();
      }
    }
    // this callback is for controls whose changes can be applied
    // immediately, like checkboxs, radioboxes, and selects
    _onControlChanged(event_) {
      const { key } = event_.target.dataset;
      this.remote.savePrefs({
        [key]: _PrefsDialog._getValue(event_.target)
      });
      this._onMaybePortChanged(key);
    }
    _onDialogClosed() {
      this.dispatchEvent(new Event("closed"));
    }
    // update the dialog's controls
    _update() {
      this._setBlocklistButtonEnabled(true);
      for (const [key, value] of Object.entries(
        this.session_manager.session_properties
      )) {
        for (const element of this.elements.root.querySelectorAll(
          `[data-key="${key}"]`
        )) {
          if (key === "blocklist_size") {
            const n = Formatter.number(value);
            element.innerHTML = `Blocklist has <span class="blocklist-size-number">${n}</span> rules`;
            setTextContent(this.elements.peers.blocklist_update_button, "Update");
          } else {
            switch (element.type) {
              case "checkbox":
              case "radio":
                element.checked = value;
                break;
              case "text":
              case "textarea":
              case "url":
              case "email":
              case "number":
              case "search":
                if (element !== document.activeElement) {
                  if (element.value != value) {
                    this._onMaybePortChanged(key);
                  }
                  element.value = value;
                }
                break;
              case "select-one":
                element.value = value;
                break;
              default:
                console.log(element.type);
                break;
            }
          }
          element.dispatchEvent(new Event("session-change"));
        }
      }
    }
    static _createCheckAndLabel(id, text) {
      const root = document.createElement("div");
      root.id = id;
      const check = document.createElement("input");
      check.id = makeUUID();
      check.type = "checkbox";
      root.append(check);
      const label = document.createElement("label");
      label.textContent = text;
      label.setAttribute("for", check.id);
      root.append(label);
      return { check, label, root };
    }
    static _enableIfChecked(element, check) {
      const callback = () => {
        if (element.tagName === "INPUT") {
          setEnabled(element, check.checked);
        } else {
          element.classList.toggle("disabled", !check.checked);
        }
      };
      check.addEventListener("session-change", callback);
      callback();
    }
    static _getProtocolHandlerRegistered() {
      return localStorage.getItem("protocol-handler-registered") === "true";
    }
    static _updateProtocolHandlerButton(button) {
      button.removeAttribute("disabled");
      button.removeAttribute("title");
      if (_PrefsDialog._getProtocolHandlerRegistered()) {
        button.textContent = "Remove Browser Handler";
        if (!("unregisterProtocolHandler" in navigator)) {
          button.setAttribute(
            "title",
            "Your browser does not support removing protocol handlers. This button only allows you to re-register a handler."
          );
        }
      } else {
        button.textContent = "Add Browser Handler";
        button.removeAttribute("title");
        if (!("registerProtocolHandler" in navigator)) {
          button.setAttribute("disabled", true);
          button.setAttribute(
            "title",
            "Your browser does not support protocol handlers"
          );
        }
      }
    }
    static _toggleProtocolHandler(button) {
      const handlerUrl = new URL(globalThis.location.href);
      handlerUrl.search = "addtorrent=%s";
      if (this._getProtocolHandlerRegistered()) {
        navigator.unregisterProtocolHandler?.("magnet", handlerUrl.toString());
        localStorage.removeItem("protocol-handler-registered");
        _PrefsDialog._updateProtocolHandlerButton(button);
      } else {
        navigator.registerProtocolHandler(
          "magnet",
          handlerUrl.toString(),
          "Transmission Web"
        );
        localStorage.setItem("protocol-handler-registered", "true");
        _PrefsDialog._updateProtocolHandlerButton(button);
      }
    }
    static _createTorrentsPage() {
      const root = document.createElement("div");
      root.classList.add("prefs-torrents-page");
      let label = document.createElement("div");
      label.textContent = "Downloading";
      label.classList.add("section-label");
      root.append(label);
      label = document.createElement("label");
      label.textContent = "Download to:";
      root.append(label);
      let input = document.createElement("input");
      input.type = "text";
      input.id = makeUUID();
      input.dataset.key = "download_dir";
      label.setAttribute("for", input.id);
      root.append(input);
      const download_dir = input;
      let cal = _PrefsDialog._createCheckAndLabel(
        "incomplete-dir-div",
        "Use temporary folder:"
      );
      cal.check.title = "Separate folder to temporarily store downloads until they are complete.";
      cal.check.dataset.key = "incomplete_dir_enabled";
      cal.label.title = cal.check.title;
      root.append(cal.root);
      const incomplete_dir_check = cal.check;
      input = document.createElement("input");
      input.type = "text";
      input.dataset.key = "incomplete_dir";
      root.append(input);
      _PrefsDialog._enableIfChecked(input, cal.check);
      const incomplete_dir_input = input;
      cal = _PrefsDialog._createCheckAndLabel("autostart-div", "Start when added");
      cal.check.dataset.key = "start_added_torrents";
      root.append(cal.root);
      const autostart_check = cal.check;
      cal = _PrefsDialog._createCheckAndLabel(
        "suffix-div",
        `Append "part" to incomplete files' names`
      );
      cal.check.dataset.key = "rename_partial_files";
      root.append(cal.root);
      const suffix_check = cal.check;
      cal = _PrefsDialog._createCheckAndLabel(
        "download-queue-div",
        "Download queue size:"
      );
      cal.check.dataset.key = "download_queue_enabled";
      root.append(cal.root);
      const download_queue_check = cal.check;
      input = document.createElement("input");
      input.type = "number";
      input.dataset.key = "download_queue_size";
      root.append(input);
      _PrefsDialog._enableIfChecked(input, cal.check);
      const download_queue_input = input;
      label = document.createElement("div");
      label.textContent = "Seeding";
      label.classList.add("section-label");
      root.append(label);
      cal = _PrefsDialog._createCheckAndLabel(
        "stop-ratio-div",
        "Stop seeding at ratio:"
      );
      cal.check.dataset.key = "seed_ratio_limited";
      root.append(cal.root);
      const stop_ratio_check = cal.check;
      input = document.createElement("input");
      input.type = "number";
      input.min = "0.1";
      input.step = "any";
      input.dataset.key = "seed_ratio_limit";
      root.append(input);
      _PrefsDialog._enableIfChecked(input, cal.check);
      const stop_ratio_input = input;
      cal = _PrefsDialog._createCheckAndLabel(
        "stop-idle-div",
        "Stop seeding if idle for N mins:"
      );
      cal.check.dataset.key = "idle_seeding_limit_enabled";
      root.append(cal.root);
      const stop_idle_check = cal.check;
      input = document.createElement("input");
      input.type = "number";
      input.min = "0.1";
      input.step = "any";
      input.dataset.key = "idle_seeding_limit";
      root.append(input);
      _PrefsDialog._enableIfChecked(input, cal.check);
      const stop_idle_input = input;
      label = document.createElement("div");
      label.textContent = "Magnet Protocol Handler";
      label.classList.add("section-label");
      root.append(label);
      const button = document.createElement("button");
      button.classList.add("register-handler-button");
      _PrefsDialog._updateProtocolHandlerButton(button);
      root.append(button);
      const register_handler_button = button;
      return {
        autostart_check,
        download_dir,
        download_queue_check,
        download_queue_input,
        incomplete_dir_check,
        incomplete_dir_input,
        register_handler_button,
        root,
        stop_idle_check,
        stop_idle_input,
        stop_ratio_check,
        stop_ratio_input,
        suffix_check
      };
    }
    static _createSpeedPage() {
      const root = document.createElement("div");
      root.classList.add("prefs-speed-page");
      let label = document.createElement("div");
      label.textContent = "Speed Limits";
      label.classList.add("section-label");
      root.append(label);
      let cal = _PrefsDialog._createCheckAndLabel(
        "upload-speed-div",
        "Upload (kB/s):"
      );
      cal.check.dataset.key = "speed_limit_up_enabled";
      root.append(cal.root);
      const upload_speed_check = cal.check;
      let input = document.createElement("input");
      input.type = "number";
      input.dataset.key = "speed_limit_up";
      root.append(input);
      _PrefsDialog._enableIfChecked(input, cal.check);
      const upload_speed_input = input;
      cal = _PrefsDialog._createCheckAndLabel(
        "download-speed-div",
        "Download (kB/s):"
      );
      cal.check.dataset.key = "speed_limit_down_enabled";
      root.append(cal.root);
      const download_speed_check = cal.check;
      input = document.createElement("input");
      input.type = "number";
      input.dataset.key = "speed_limit_down";
      root.append(input);
      _PrefsDialog._enableIfChecked(input, cal.check);
      const download_speed_input = input;
      label = document.createElement("div");
      label.textContent = "Alternative Speed Limits";
      label.classList.add("section-label", "alt-speed-section-label");
      root.append(label);
      label = document.createElement("div");
      label.textContent = "Override normal speed limits manually or at scheduled times";
      label.classList.add("alt-speed-label");
      root.append(label);
      label = document.createElement("label");
      label.textContent = "Upload (kB/s):";
      root.append(label);
      input = document.createElement("input");
      input.type = "number";
      input.dataset.key = "alt_speed_up";
      input.id = makeUUID();
      label.setAttribute("for", input.id);
      root.append(input);
      const alt_upload_speed_input = input;
      label = document.createElement("label");
      label.textContent = "Download (kB/s):";
      root.append(label);
      input = document.createElement("input");
      input.type = "number";
      input.dataset.key = "alt_speed_down";
      input.id = makeUUID();
      label.setAttribute("for", input.id);
      root.append(input);
      const alt_download_speed_input = input;
      cal = _PrefsDialog._createCheckAndLabel("alt-times-div", "Scheduled times");
      cal.check.dataset.key = "alt_speed_time_enabled";
      root.append(cal.root);
      const alt_times_check = cal.check;
      label = document.createElement("label");
      label.textContent = "From:";
      _PrefsDialog._enableIfChecked(label, cal.check);
      root.append(label);
      let select = document.createElement("select");
      select.id = makeUUID();
      select.dataset.key = "alt_speed_time_begin";
      _PrefsDialog._initTimeDropDown(select);
      label.setAttribute("for", select.id);
      root.append(select);
      _PrefsDialog._enableIfChecked(select, cal.check);
      const alt_from_select = select;
      label = document.createElement("label");
      label.textContent = "To:";
      _PrefsDialog._enableIfChecked(label, cal.check);
      root.append(label);
      select = document.createElement("select");
      select.id = makeUUID();
      select.dataset.key = "alt_speed_time_end";
      _PrefsDialog._initTimeDropDown(select);
      label.setAttribute("for", select.id);
      root.append(select);
      _PrefsDialog._enableIfChecked(select, cal.check);
      const alt_to_select = select;
      label = document.createElement("label");
      label.textContent = "On days:";
      _PrefsDialog._enableIfChecked(label, cal.check);
      root.append(label);
      select = document.createElement("select");
      select.id = makeUUID();
      select.dataset.key = "alt_speed_time_day";
      _PrefsDialog._initDayDropDown(select);
      label.setAttribute("for", select.id);
      root.append(select);
      _PrefsDialog._enableIfChecked(select, cal.check);
      const alt_days_select = select;
      return {
        alt_days_select,
        alt_download_speed_input,
        alt_from_select,
        alt_times_check,
        alt_to_select,
        alt_upload_speed_input,
        download_speed_check,
        download_speed_input,
        root,
        upload_speed_check,
        upload_speed_input
      };
    }
    static _createPeersPage() {
      const root = document.createElement("div");
      root.classList.add("prefs-peers-page");
      let label = document.createElement("div");
      label.textContent = "Connections";
      label.classList.add("section-label");
      root.append(label);
      label = document.createElement("label");
      label.textContent = "Max peers per torrent:";
      root.append(label);
      let input = document.createElement("input");
      input.type = "number";
      input.dataset.key = "peer_limit_per_torrent";
      input.id = makeUUID();
      label.setAttribute("for", input.id);
      root.append(input);
      const max_peers_per_torrent_input = input;
      label = document.createElement("label");
      label.textContent = "Max peers overall:";
      root.append(label);
      input = document.createElement("input");
      input.type = "number";
      input.dataset.key = "peer_limit_global";
      input.id = makeUUID();
      label.setAttribute("for", input.id);
      root.append(input);
      const max_peers_overall_input = input;
      label = document.createElement("div");
      label.textContent = "Options";
      label.classList.add("section-label");
      root.append(label);
      label = document.createElement("label");
      label.textContent = "Encryption mode:";
      root.append(label);
      const select = document.createElement("select");
      select.id = makeUUID();
      select.dataset.key = "encryption";
      select.options[0] = new Option("Prefer encryption", "preferred");
      select.options[1] = new Option("Allow encryption", "tolerated");
      select.options[2] = new Option("Require encryption", "required");
      root.append(select);
      const encryption_select = select;
      let cal = _PrefsDialog._createCheckAndLabel(
        "use-pex-div",
        "Use PEX to find more peers"
      );
      cal.check.title = "PEX is a tool for exchanging peer lists with the peers you're connected to.";
      cal.check.dataset.key = "pex_enabled";
      cal.label.title = cal.check.title;
      root.append(cal.root);
      const pex_check = cal.check;
      cal = _PrefsDialog._createCheckAndLabel(
        "use-dht-div",
        "Use DHT to find more peers"
      );
      cal.check.title = "DHT is a tool for finding peers without a tracker.";
      cal.check.dataset.key = "dht_enabled";
      cal.label.title = cal.check.title;
      root.append(cal.root);
      const dht_check = cal.check;
      cal = _PrefsDialog._createCheckAndLabel(
        "use-lpd-div",
        "Use LPD to find more peers"
      );
      cal.check.title = "LPD is a tool for finding peers on your local network.";
      cal.check.dataset.key = "lpd_enabled";
      cal.label.title = cal.check.title;
      root.append(cal.root);
      const lpd_check = cal.check;
      label = document.createElement("div");
      label.textContent = "Blocklist";
      label.classList.add("section-label");
      root.append(label);
      cal = _PrefsDialog._createCheckAndLabel(
        "blocklist-enabled-div",
        "Enable blocklist:"
      );
      cal.check.dataset.key = "blocklist_enabled";
      root.append(cal.root);
      const blocklist_enabled_check = cal.check;
      input = document.createElement("input");
      input.type = "url";
      input.value = "http://www.example.com/blocklist";
      input.dataset.key = "blocklist_url";
      root.append(input);
      _PrefsDialog._enableIfChecked(input, cal.check);
      const blocklist_url_input = input;
      label = document.createElement("label");
      label.textContent = "Blocklist has {n} rules";
      label.dataset.key = "blocklist_size";
      label.classList.add("blocklist-size-label");
      _PrefsDialog._enableIfChecked(label, cal.check);
      root.append(label);
      const button = document.createElement("button");
      button.classList.add("blocklist-update-button");
      button.textContent = "Update";
      root.append(button);
      _PrefsDialog._enableIfChecked(button, cal.check);
      const blocklist_update_button = button;
      return {
        blocklist_enabled_check,
        blocklist_update_button,
        blocklist_url_input,
        dht_check,
        encryption_select,
        lpd_check,
        max_peers_overall_input,
        max_peers_per_torrent_input,
        pex_check,
        root
      };
    }
    static _createNetworkPage() {
      const root = document.createElement("div");
      root.classList.add("prefs-network-page");
      let label = document.createElement("div");
      label.textContent = "Listening Port";
      label.classList.add("section-label");
      root.append(label);
      label = document.createElement("label");
      label.textContent = "Peer listening port:";
      root.append(label);
      const input = document.createElement("input");
      input.type = "number";
      input.dataset.key = "peer_port";
      input.id = makeUUID();
      label.setAttribute("for", input.id);
      root.append(input);
      const port_input = input;
      const port_status_div = document.createElement("div");
      port_status_div.classList.add("port-status");
      label = document.createElement("label");
      label.textContent = "IPv4 port is";
      port_status_div.append(label);
      const port_status_label_ipv4 = document.createElement("label");
      port_status_label_ipv4.textContent = "?";
      port_status_label_ipv4.classList.add("port-status-label");
      port_status_div.append(port_status_label_ipv4);
      port_status_div.append(document.createElement("br"));
      label = document.createElement("label");
      label.textContent = "IPv6 port is";
      port_status_div.append(label);
      const port_status_label_ipv6 = document.createElement("label");
      port_status_label_ipv6.textContent = "?";
      port_status_label_ipv6.classList.add("port-status-label");
      port_status_div.append(port_status_label_ipv6);
      root.append(port_status_div);
      let cal = _PrefsDialog._createCheckAndLabel(
        "randomize-port",
        "Randomize port on launch"
      );
      cal.check.dataset.key = "peer_port_random_on_start";
      root.append(cal.root);
      const random_port_check = cal.check;
      cal = _PrefsDialog._createCheckAndLabel(
        "port-forwarding",
        "Use port forwarding from my router"
      );
      cal.check.dataset.key = "port_forwarding_enabled";
      root.append(cal.root);
      const port_forwarding_check = cal.check;
      label = document.createElement("div");
      label.textContent = "Options";
      label.classList.add("section-label");
      root.append(label);
      cal = _PrefsDialog._createCheckAndLabel(
        "utp-enabled",
        "Enable uTP for peer communication"
      );
      cal.check.dataset.key = "utp_enabled";
      root.append(cal.root);
      const utp_check = cal.check;
      label = document.createElement("div");
      label.textContent = "Default Public Trackers";
      label.classList.add("section-label");
      root.append(label);
      const tracker_labels = [
        "Trackers to use on all public torrents.",
        "To add a backup URL, add it on the next line after a primary URL.",
        "To add a new primary URL, add it after a blank line."
      ];
      for (const text of tracker_labels) {
        label = document.createElement("label");
        label.classList.add("default-trackers-label");
        label.textContent = text;
        label.setAttribute("for", "default-trackers");
        root.append(label);
      }
      const textarea = document.createElement("textarea");
      textarea.dataset.key = "default_trackers";
      textarea.id = "default-trackers";
      root.append(textarea);
      const default_trackers_textarea = textarea;
      return {
        default_trackers_textarea,
        port_forwarding_check,
        port_input,
        port_status_label: {
          ipv4: port_status_label_ipv4,
          ipv6: port_status_label_ipv6
        },
        random_port_check,
        root,
        utp_check
      };
    }
    static _create() {
      const pages = {
        network: _PrefsDialog._createNetworkPage(),
        peers: _PrefsDialog._createPeersPage(),
        speed: _PrefsDialog._createSpeedPage(),
        torrents: _PrefsDialog._createTorrentsPage()
      };
      const elements = createTextualTabsContainer("prefs-dialog", [
        ["prefs-tab-torrent", pages.torrents.root, "Torrents"],
        ["prefs-tab-speed", pages.speed.root, "Speed"],
        ["prefs-tab-peers", pages.peers.root, "Peers"],
        ["prefs-tab-network", pages.network.root, "Network"]
      ]);
      return { ...elements, ...pages };
    }
    constructor(session_manager, remote) {
      super();
      this.closed = false;
      this.session_manager = session_manager;
      this.remote = remote;
      this.update_from_session = () => this._update();
      this.elements = _PrefsDialog._create();
      this.elements.peers.blocklist_update_button.addEventListener(
        "click",
        (event_) => {
          setTextContent(event_.target, "Updating blocklist...");
          this.remote.updateBlocklist();
          this._setBlocklistButtonEnabled(false);
        }
      );
      this.elements.torrents.register_handler_button.addEventListener(
        "click",
        (event_) => {
          _PrefsDialog._toggleProtocolHandler(event_.currentTarget);
        }
      );
      this.elements.dismiss.addEventListener("click", () => this.close());
      this.outside = new OutsideClickListener(this.elements.root);
      this.outside.addEventListener("click", () => this.close());
      Object.seal(this);
      const on_change = this._onControlChanged.bind(this);
      const walk = (o) => {
        for (const element of Object.values(o)) {
          if (element.tagName === "INPUT") {
            switch (element.type) {
              case "checkbox":
              case "radio":
              case "number":
              case "text":
              case "url":
                element.addEventListener("change", on_change);
                break;
              default:
                console.trace(`unhandled input: ${element.type}`);
                break;
            }
          } else if (element.tagName === "TEXTAREA" || element.tagName === "SELECT") {
            element.addEventListener("change", on_change);
          }
        }
      };
      walk(this.elements.network);
      walk(this.elements.peers);
      walk(this.elements.speed);
      walk(this.elements.torrents);
      this.session_manager.addEventListener(
        "session-change",
        this.update_from_session
      );
      this.update_from_session();
      document.body.append(this.elements.root);
    }
    close() {
      if (!this.closed) {
        this.outside.stop();
        this.session_manager.removeEventListener(
          "session-change",
          this.update_from_session
        );
        this.elements.root.remove();
        this.dispatchEvent(new Event("close"));
        for (const key of Object.keys(this)) {
          this[key] = null;
        }
        this.closed = true;
      }
    }
  };

  // src/remove-dialog.js
  var RemoveDialog = class _RemoveDialog extends EventTarget {
    constructor(options) {
      super();
      this.options = options;
      this.options.trash = false;
      this.elements = _RemoveDialog._create(options);
      this.elements.dismiss.addEventListener("click", () => this._onDismiss());
      this.elements.confirm.addEventListener("click", () => this._onConfirm());
      document.body.append(this.elements.root);
      this.elements.dismiss.focus();
    }
    close() {
      if (!this.closed) {
        this.elements.root.remove();
        this.dispatchEvent(new Event("close"));
        for (const key of Object.keys(this)) {
          delete this[key];
        }
        this.closed = true;
      }
    }
    _onDismiss() {
      this.close();
    }
    _onConfirm() {
      const { remote, torrents, trash } = this.options;
      if (torrents.length > 0) {
        remote.removeTorrents(torrents, trash);
      }
      this.close();
    }
    static _create(options) {
      const { torrents } = options;
      const elements = createDialogContainer("remove-dialog");
      const { confirm: confirm2, heading, message, workarea } = elements;
      heading.textContent = torrents.length === 1 ? `Remove ${torrents[0].getName()}?` : `Remove ${torrents.length} transfers?`;
      const check = document.createElement("input");
      check.id = "delete-local-data-check";
      check.type = "checkbox";
      check.checked = false;
      message.append(check);
      const label = document.createElement("label");
      label.id = "delete-local-data-label";
      label.setAttribute("for", check.id);
      label.textContent = "Delete downloaded data";
      message.append(label);
      const body = document.createElement("div");
      const rewrite = (checked) => {
        if (checked && torrents.length === 1) {
          body.textContent = "All data downloaded for this torrent will be deleted. Are you sure you want to remove it?";
        } else if (checked) {
          body.textContent = "All data downloaded for these torrents will be deleted. Are you sure you want to remove them?";
        } else if (torrents.length === 1) {
          body.textContent = "Once removed, continuing the transfer will require the torrent file. Are you sure you want to remove it?";
        } else {
          body.textContent = "Once removed, continuing the transfers will require the torrent files. Are you sure you want to remove them?";
        }
        confirm2.textContent = checked ? "Delete" : "Remove";
      };
      rewrite(check.checked);
      check.addEventListener("click", () => {
        options.trash = check.checked;
        rewrite(check.checked);
      });
      workarea.append(body);
      return elements;
    }
  };

  // src/rename-dialog.js
  var RenameDialog = class _RenameDialog extends EventTarget {
    constructor(controller, remote) {
      super();
      this.controller = controller;
      this.remote = remote;
      this.elements = {};
      this.torrents = [];
      this.show();
    }
    show() {
      const torrents = this.controller.getSelectedTorrents();
      if (torrents.length !== 1) {
        console.trace();
        return;
      }
      const { handler } = this.controller;
      this.torrents = torrents;
      this.elements = _RenameDialog._create();
      this.elements.dismiss.addEventListener("click", () => this._onDismiss());
      this.elements.confirm.addEventListener("click", () => this._onConfirm());
      this.elements.entry.value = handler === null ? torrents[0].getName() : handler.subtree.name;
      document.body.append(this.elements.root);
      this.elements.entry.focus();
    }
    close() {
      const { handler } = this.controller;
      if (handler) {
        handler.classList.remove("selected");
      }
      this.elements.root.remove();
      this.dispatchEvent(new Event("close"));
      delete this.remote;
      delete this.elements;
      delete this.torrents;
    }
    _onDismiss() {
      this.close();
    }
    _onConfirm() {
      const { handler } = this.controller;
      const [tor] = this.torrents;
      const file_path = handler ? handler.file_path : tor.getName();
      const new_name = this.elements.entry.value;
      this.remote.renameTorrent(
        [tor.getId()],
        file_path,
        new_name,
        (response) => {
          if ("result" in response) {
            const args = response.result;
            if (handler) {
              handler.subtree.name = args.name;
              setTextContent(handler.name_container, args.name);
              if (handler.subdir) {
                const file = tor.getIndividualFile(file_path);
                if (file) {
                  const dir = file.name.slice(
                    0,
                    Math.max(0, file.name.lastIndexOf("/") + 1)
                  );
                  file.name = `${dir}${args.name}`;
                }
              } else {
                tor.refresh(args);
              }
            } else {
              tor.refresh(args);
            }
          } else {
            const error_obj = response.error;
            const err_msg = error_obj.data?.errorString ?? error_obj.message ?? "";
            const connection_alert = new AlertDialog({
              heading: `Error renaming "${file_path}"`,
              message: `${err_msg} (${error_obj.code}`
            });
            this.controller.setCurrentPopup(connection_alert);
          }
          delete this.controller;
        }
      );
      this.close();
    }
    static _create() {
      const elements = createDialogContainer("rename-dialog");
      elements.root.setAttribute("aria-label", "Rename Torrent");
      elements.heading.textContent = "Enter new name:";
      elements.confirm.textContent = "Rename";
      const label = document.createElement("label");
      label.setAttribute("for", "torrent-rename-name");
      label.textContent = "Enter new name:";
      elements.workarea.append(label);
      const entry = document.createElement("input");
      entry.setAttribute("type", "text");
      entry.id = "torrent-rename-name";
      elements.entry = entry;
      elements.workarea.append(entry);
      return elements;
    }
  };

  // src/labels-dialog.js
  var LabelsDialog = class _LabelsDialog extends EventTarget {
    constructor(controller, remote) {
      super();
      this.controller = controller;
      this.remote = remote;
      this.elements = {};
      this.torrents = [];
      this.show();
    }
    show() {
      const torrents = this.controller.getSelectedTorrents();
      if (torrents.length === 0) {
        console.error("At least one selected torrent expected.");
        return;
      }
      const [first] = torrents;
      this.torrents = torrents;
      this.elements = _LabelsDialog._create();
      this.elements.dismiss.addEventListener("click", () => this._onDismiss());
      this.elements.confirm.addEventListener("click", () => this._onConfirm());
      this.elements.entry.value = first.getLabels().join(", ");
      document.body.append(this.elements.root);
      this.elements.entry.focus();
    }
    close() {
      this.elements.root.remove();
      this.dispatchEvent(new Event("close"));
      delete this.elements;
      delete this.torrents;
    }
    _onDismiss() {
      this.close();
    }
    _onConfirm() {
      const { torrents } = this;
      const { remote } = this;
      const ids = torrents.map((t) => t.getId());
      const { elements } = this;
      const { entry } = elements;
      const { value } = entry;
      const labels = value.split(",").map((l) => l.trim()).filter((l) => l.length > 0);
      remote.setLabels(ids, labels, (response) => {
        if (response.result === "success") {
          for (const t of torrents) {
            t.refresh({ labels });
          }
        }
      });
      this.close();
    }
    static _create() {
      const elements = createDialogContainer("labels-dialog");
      elements.root.setAttribute("aria-label", "Edit Labels");
      elements.heading.textContent = "Edit Labels:";
      elements.confirm.textContent = "Save";
      const label = document.createElement("label");
      label.setAttribute("for", "torrent-labels");
      label.textContent = "Labels:";
      elements.workarea.append(label);
      const entry = document.createElement("input");
      entry.setAttribute("type", "text");
      entry.id = "torrent-labels";
      elements.entry = entry;
      elements.workarea.append(entry);
      return elements;
    }
  };

  // src/servers-dialog.js
  var ServersDialog = class _ServersDialog extends EventTarget {
    constructor(controller, remote, servers) {
      super();
      this.controller = controller;
      this.remote = remote;
      this.servers = servers;
      this.editingId = null;
      this.elements = _ServersDialog._create();
      this.elements.dismiss.addEventListener("click", () => this._onDismiss());
      this.elements.confirm.addEventListener("click", () => this._onConfirm());
      this.elements.addButton.addEventListener("click", () => this._onAdd());
      this.elements.cancelButton.addEventListener(
        "click",
        () => this._onCancel()
      );
      this.elements.form.addEventListener("submit", (e) => {
        e.preventDefault();
        this._onConfirm();
      });
      this._renderServers();
      this._updateFormVisibility();
      if (this.servers.length === 0) {
        this.elements.form.classList.remove("hidden");
        this.elements.addButton.classList.add("hidden");
      }
      document.body.append(this.elements.root);
      this.elements.nameInput.focus();
    }
    close() {
      if (!this.closed) {
        this.elements.root.remove();
        this.dispatchEvent(new Event("close"));
        for (const key of Object.keys(this)) {
          this[key] = null;
        }
        this.closed = true;
      }
    }
    _renderServers() {
      const servers = this.servers.getList();
      const list = this.elements.serversList;
      list.innerHTML = "";
      if (servers.length === 0) {
        const emptyMsg = document.createElement("div");
        emptyMsg.classList.add("servers-empty");
        emptyMsg.textContent = "No servers configured";
        list.append(emptyMsg);
        return;
      }
      const currentId = this.servers.getCurrent()?.id;
      for (const server of servers) {
        const item = document.createElement("div");
        item.classList.add("server-item");
        if (server.id === currentId) {
          item.classList.add("current");
        }
        const name = document.createElement("div");
        name.classList.add("server-name");
        name.textContent = server.name;
        item.append(name);
        const address = document.createElement("div");
        address.classList.add("server-address");
        address.textContent = server.address;
        item.append(address);
        const buttons = document.createElement("div");
        buttons.classList.add("server-buttons");
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("server-edit-btn");
        editBtn.addEventListener("click", () => this._onEdit(server.id));
        buttons.append(editBtn);
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("server-delete-btn");
        deleteBtn.addEventListener("click", () => this._onDelete(server.id));
        buttons.append(deleteBtn);
        const selectBtn = document.createElement("button");
        selectBtn.textContent = server.id === currentId ? "Current" : "Select";
        selectBtn.classList.add("server-select-btn");
        if (server.id === currentId) {
          selectBtn.disabled = true;
        }
        selectBtn.addEventListener("click", () => this._onSelect(server.id));
        buttons.append(selectBtn);
        item.append(buttons);
        list.append(item);
      }
    }
    _updateFormVisibility() {
      const isEditing = this.editingId !== null;
      const hasServers = this.servers.length > 0;
      this.elements.form.classList.toggle("hidden", !isEditing && hasServers);
      this.elements.addButton.classList.toggle("hidden", isEditing);
      this.elements.cancelButton.classList.toggle("hidden", !isEditing);
      this.elements.confirm.textContent = isEditing ? "Save" : "Add";
    }
    _onCancel() {
      this._clearForm();
    }
    _clearForm() {
      this.elements.nameInput.value = "";
      this.elements.addressInput.value = "";
      this.elements.loginInput.value = "";
      this.elements.passwordInput.value = "";
      this.editingId = null;
      this._updateFormVisibility();
    }
    _fillForm(server) {
      this.elements.nameInput.value = server.name || "";
      this.elements.addressInput.value = server.address || "";
      this.elements.loginInput.value = server.login || "";
      this.elements.passwordInput.value = server.password || "";
      this.editingId = server.id;
      this._updateFormVisibility();
    }
    _onAdd() {
      this._clearForm();
      this.elements.nameInput.focus();
    }
    _onEdit(id) {
      const server = this.servers.findById(id);
      if (server) {
        this._fillForm(server);
        this.elements.nameInput.focus();
      }
    }
    _onDelete(id) {
      if (confirm("Are you sure you want to delete this server?")) {
        const currentId = this.servers.getCurrent()?.id;
        this.servers.delete(id);
        if (id === currentId) {
          this.servers.setCurrent(null);
        }
        this._renderServers();
        this._updateFormVisibility();
        if (this.editingId === id) {
          this._clearForm();
        }
      }
    }
    _onSelect(id) {
      const server = this.servers.findById(id);
      if (server) {
        this.servers.setCurrent(server);
        this.remote.setServer(server);
        this._renderServers();
        globalThis.location.reload();
      }
    }
    _onDismiss() {
      this._clearForm();
      this.close();
    }
    _onConfirm() {
      const values = {
        address: this.elements.addressInput.value.trim(),
        login: this.elements.loginInput.value.trim(),
        name: this.elements.nameInput.value.trim(),
        password: this.elements.passwordInput.value
      };
      const result = this.editingId ? this.servers.update(this.editingId, values) : this.servers.add(values);
      if (!result.success) {
        alert(result.message);
        return;
      }
      if (this.editingId === this.servers.getCurrent()?.id) {
        this.remote.setServer(this.servers.getCurrent());
        globalThis.location.reload();
      }
      this._renderServers();
      this._clearForm();
    }
    static _create() {
      const elements = createDialogContainer("servers-dialog");
      elements.root.setAttribute("aria-label", "Manage Servers");
      elements.heading.textContent = "Manage Servers";
      elements.confirm.textContent = "Add";
      const serversList = document.createElement("div");
      serversList.classList.add("servers-list");
      elements.workarea.append(serversList);
      const addButton = document.createElement("button");
      addButton.textContent = "Add Server";
      addButton.classList.add("add-server-button");
      elements.workarea.append(addButton);
      const form = document.createElement("form");
      form.classList.add("server-form");
      const nameLabel = document.createElement("label");
      nameLabel.setAttribute("for", "server-name");
      nameLabel.textContent = "Name:";
      form.append(nameLabel);
      const nameInput = document.createElement("input");
      nameInput.setAttribute("type", "text");
      nameInput.id = "server-name";
      nameInput.required = true;
      form.append(nameInput);
      const addressLabel = document.createElement("label");
      addressLabel.setAttribute("for", "server-address");
      addressLabel.textContent = "Address (URL):";
      form.append(addressLabel);
      const addressInput = document.createElement("input");
      addressInput.setAttribute("type", "url");
      addressInput.id = "server-address";
      addressInput.required = true;
      form.append(addressInput);
      const loginLabel = document.createElement("label");
      loginLabel.setAttribute("for", "server-login");
      loginLabel.textContent = "Login (optional):";
      form.append(loginLabel);
      const loginInput = document.createElement("input");
      loginInput.setAttribute("type", "text");
      loginInput.id = "server-login";
      form.append(loginInput);
      const passwordLabel = document.createElement("label");
      passwordLabel.setAttribute("for", "server-password");
      passwordLabel.textContent = "Password (optional):";
      form.append(passwordLabel);
      const passwordInput = document.createElement("input");
      passwordInput.setAttribute("type", "password");
      passwordInput.id = "server-password";
      form.append(passwordInput);
      const cancelButton = document.createElement("button");
      cancelButton.textContent = "Cancel";
      cancelButton.type = "button";
      cancelButton.classList.add("cancel-server-button", "hidden");
      form.append(cancelButton);
      elements.workarea.append(form);
      elements.serversList = serversList;
      elements.addButton = addButton;
      elements.form = form;
      elements.nameInput = nameInput;
      elements.addressInput = addressInput;
      elements.loginInput = loginInput;
      elements.passwordInput = passwordInput;
      elements.cancelButton = cancelButton;
      return elements;
    }
  };

  // src/shortcuts-dialog.js
  var ShortcutsDialog = class _ShortcutsDialog extends EventTarget {
    constructor(action_manager) {
      super();
      this.elements = _ShortcutsDialog._create(action_manager);
      this.elements.dismiss.addEventListener("click", () => this._onDismiss());
      document.body.append(this.elements.root);
      this.elements.dismiss.focus();
    }
    close() {
      this.elements.root.remove();
      this.dispatchEvent(new Event("close"));
      delete this.elements;
    }
    _onDismiss() {
      this.close();
    }
    static _create(action_manager) {
      const elements = createDialogContainer("shortcuts-dialog");
      elements.root.setAttribute("aria-label", "Keyboard Shortcuts");
      const table = document.createElement("table");
      const thead = document.createElement("thead");
      table.append(thead);
      let tr = document.createElement("tr");
      thead.append(tr);
      let th = document.createElement("th");
      th.textContent = "Key";
      tr.append(th);
      th = document.createElement("th");
      th.textContent = "Action";
      tr.append(th);
      const tbody = document.createElement("tbody");
      table.append(tbody);
      const o = {};
      for (const [shortcut, name] of action_manager.allShortcuts().entries()) {
        const tokens = shortcut.split("+");
        const sortKey = [tokens.pop(), ...tokens].join("+");
        o[sortKey] = { name, shortcut };
      }
      for (const [, values] of Object.entries(o).toSorted()) {
        const { name, shortcut } = values;
        tr = document.createElement("tr");
        tbody.append(tr);
        let td = document.createElement("td");
        td.textContent = shortcut.replaceAll("+", " + ");
        tr.append(td);
        td = document.createElement("td");
        td.textContent = action_manager.text(name);
        tr.append(td);
      }
      elements.heading.textContent = "Transmission";
      elements.dismiss.textContent = "Close";
      elements.heading.textContent = "Keyboard shortcuts";
      elements.message.append(table);
      elements.confirm.remove();
      delete elements.confirm;
      return elements;
    }
  };

  // src/statistics-dialog.js
  var StatisticsDialog = class _StatisticsDialog extends EventTarget {
    constructor(remote) {
      super();
      this.remote = remote;
      const updateDaemon = () => this.remote.loadDaemonStats((data) => this._update(data.result));
      const delay_msec = 5e3;
      this.interval = setInterval(updateDaemon, delay_msec);
      updateDaemon();
      this.elements = _StatisticsDialog._create();
      this.elements.dismiss.addEventListener("click", () => this._onDismiss());
      document.body.append(this.elements.root);
      this.elements.dismiss.focus();
    }
    close() {
      if (!this.closed) {
        clearInterval(this.interval);
        this.elements.root.remove();
        this.dispatchEvent(new Event("close"));
        for (const key of Object.keys(this)) {
          delete this[key];
        }
        this.closed = true;
      }
    }
    _onDismiss() {
      this.close();
    }
    _update(stats) {
      console.log(stats);
      const fmt = Formatter;
      let s = stats.current_stats;
      let ratio = Utils.ratio(s.uploaded_bytes, s.downloaded_bytes);
      setTextContent(this.elements.session.up, fmt.size(s.uploaded_bytes));
      setTextContent(this.elements.session.down, fmt.size(s.downloaded_bytes));
      this.elements.session.ratio.innerHTML = fmt.ratioString(ratio);
      setTextContent(
        this.elements.session.time,
        fmt.timeInterval(s.seconds_active)
      );
      s = stats.cumulative_stats;
      ratio = Utils.ratio(s.uploaded_bytes, s.downloaded_bytes);
      setTextContent(this.elements.total.up, fmt.size(s.uploaded_bytes));
      setTextContent(this.elements.total.down, fmt.size(s.downloaded_bytes));
      this.elements.total.ratio.innerHTML = fmt.ratioString(ratio);
      setTextContent(
        this.elements.total.time,
        fmt.timeInterval(s.seconds_active)
      );
    }
    static _create() {
      const elements = createDialogContainer("statistics-dialog");
      const { confirm: confirm2, dismiss, heading, root, workarea } = elements;
      confirm2.remove();
      dismiss.textContent = "Close";
      delete elements.confirm;
      const heading_text = "Statistics";
      root.setAttribute("aria-label", heading_text);
      heading.textContent = heading_text;
      const labels = ["Uploaded:", "Downloaded:", "Ratio:", "Running time:"];
      let section = createInfoSection("Current session", labels);
      const [sup, sdown, sratio, stime] = section.children;
      const session = elements.session = {};
      session.up = sup;
      session.down = sdown;
      session.ratio = sratio;
      session.time = stime;
      workarea.append(section.root);
      section = createInfoSection("Total", labels);
      const [tup, tdown, tratio, ttime] = section.children;
      const total = elements.total = {};
      total.up = tup;
      total.down = tdown;
      total.ratio = tratio;
      total.time = ttime;
      workarea.append(section.root);
      return elements;
    }
  };

  // src/torrent-row.js
  var TorrentRendererHelper = {
    formatETA: (t) => {
      const eta = t.getETA();
      if (eta < 0 || eta >= 999 * 60 * 60) {
        return "";
      }
      return `ETA: ${Formatter.timeInterval(eta, 1)}`;
    },
    formatLabels: (t, label) => {
      const labels = t.getLabels();
      label.innerHTML = "";
      for (const label_ of labels) {
        const s = document.createElement("span");
        s.classList.add("torrent-label");
        s.textContent = label_;
        label.append(s);
      }
    },
    getProgressInfo: (controller, t) => {
      const status = t.getStatus();
      const classList = ["torrent-progress-bar"];
      let percent = 100;
      let ratio = null;
      if (status === Torrent._StatusStopped) {
        classList.push("paused");
      }
      if (t.needsMetaData()) {
        classList.push("magnet");
        percent = t.getMetadataPercentComplete() * 100;
      } else if (status === Torrent._StatusCheck) {
        classList.push("verify");
        percent = t.getRecheckProgress() * 100;
      } else if (t.getLeftUntilDone() > 0) {
        classList.push("leech");
        percent = t.getPercentDone() * 100;
      } else {
        classList.push("seed");
        if (status !== Torrent._StatusStopped) {
          const seed_ratio_limit = t.seedRatioLimit(controller);
          ratio = seed_ratio_limit > 0 ? t.getUploadRatio() * 100 / seed_ratio_limit : 100;
        }
      }
      if (t.isQueued()) {
        classList.push("queued");
      }
      return {
        classList,
        percent,
        ratio
      };
    },
    renderProgressbar: (controller, t, progressbar) => {
      const info = TorrentRendererHelper.getProgressInfo(controller, t);
      const percent = Math.min(info.ratio || info.percent, 100);
      const pct_str = `${Formatter.percentString(percent, 2)}%`;
      progressbar.className = info.classList.join(" ");
      progressbar.style.setProperty("--progress", pct_str);
      progressbar.dataset.progress = info.ratio ? "100%" : pct_str;
    },
    symbol: { down: "\u25BC", up: "\u25B2" },
    updateIcon: (e, torrent) => {
      e.dataset.iconMimeType = torrent.getPrimaryMimeType().split("/", 1).pop();
      e.dataset.iconMultifile = torrent.getFileCount() > 1 ? "true" : "false";
    }
  };
  var TorrentRendererFull = class _TorrentRendererFull {
    static renderPeerDetails(t, peer_details) {
      const fmt = Formatter;
      const has_error = t.getError() !== Torrent._ErrNone;
      peer_details.classList.toggle("error", has_error);
      const error = t.getErrorMessage();
      if (error) {
        setTextContent(peer_details, error);
      } else if (t.isDownloading()) {
        const peer_count = t.getPeersConnected();
        const webseed_count = t.getWebseedsSendingToUs();
        const s = ["Downloading from"];
        if (peer_count) {
          s.push(
            t.getPeersSendingToUs(),
            "of",
            fmt.countString("peer", "peers", peer_count)
          );
          if (webseed_count) {
            s.push("and");
          }
        }
        if (webseed_count) {
          s.push(fmt.countString("web seed", "web seeds", webseed_count));
        }
        s.push(
          "-",
          TorrentRendererHelper.symbol.down,
          fmt.speedBps(t.getDownloadSpeed()),
          TorrentRendererHelper.symbol.up,
          fmt.speedBps(t.getUploadSpeed())
        );
        setTextContent(peer_details, s.join(" "));
      } else if (t.isSeeding()) {
        const str = [
          "Seeding to",
          t.getPeersGettingFromUs(),
          "of",
          fmt.countString("peer", "peers", t.getPeersConnected()),
          "-",
          TorrentRendererHelper.symbol.up,
          fmt.speedBps(t.getUploadSpeed())
        ].join(" ");
        setTextContent(peer_details, str);
      } else if (t.isChecking()) {
        const str = [
          "Verifying local data (",
          fmt.percentString(100 * t.getRecheckProgress(), 1),
          "% tested)"
        ].join("");
        setTextContent(peer_details, str);
      } else {
        setTextContent(peer_details, t.getStateString());
      }
    }
    static renderProgressDetails(controller, t, progress_details) {
      const fmt = Formatter;
      if (t.needsMetaData()) {
        let MetaDataStatus = "retrieving";
        if (t.isStopped()) {
          MetaDataStatus = "needs";
        }
        const percent = 100 * t.getMetadataPercentComplete();
        const str = [
          "Magnetized transfer - ",
          MetaDataStatus,
          " metadata (",
          fmt.percentString(percent, 1),
          "%)"
        ].join("");
        setTextContent(progress_details, str);
        return;
      }
      const sizeWhenDone = t.getSizeWhenDone();
      const totalSize = t.getTotalSize();
      const is_done = t.isDone() || t.isSeeding();
      const s = [];
      if (is_done) {
        if (totalSize === sizeWhenDone) {
          s.push(fmt.size(totalSize));
        } else {
          s.push(
            fmt.size(sizeWhenDone),
            " of ",
            fmt.size(t.getTotalSize()),
            " (",
            t.getPercentDoneStr(),
            "%)"
          );
        }
        s.push(
          ", uploaded ",
          fmt.size(t.getUploadedEver()),
          " (Ratio: ",
          fmt.ratioString(t.getUploadRatio()),
          ")"
        );
      } else {
        s.push(
          fmt.size(sizeWhenDone - t.getLeftUntilDone()),
          " of ",
          fmt.size(sizeWhenDone),
          " (",
          t.getPercentDoneStr(),
          "%)"
        );
      }
      if (!t.isStopped() && (!is_done || t.seedRatioLimit(controller) > 0)) {
        s.push(" - ");
        const eta = t.getETA();
        if (eta < 0 || eta >= 999 * 60 * 60) {
          s.push("remaining time unknown");
        } else {
          s.push(fmt.timeInterval(t.getETA(), 1), " remaining");
        }
      }
      setTextContent(progress_details, s.join(""));
    }
    // eslint-disable-next-line class-methods-use-this
    render(controller, torrent, root) {
      const is_stopped = torrent.isStopped();
      root.classList.toggle("paused", is_stopped);
      const { labels, name, peer_details, progressbar, progress_details } = root;
      setTextContent(name, torrent.getName());
      TorrentRendererHelper.formatLabels(torrent, labels);
      _TorrentRendererFull.renderProgressDetails(
        controller,
        torrent,
        progress_details
      );
      TorrentRendererHelper.renderProgressbar(controller, torrent, progressbar);
      _TorrentRendererFull.renderPeerDetails(torrent, peer_details);
    }
    // eslint-disable-next-line class-methods-use-this
    createRow(torrent) {
      const root = document.createElement("li");
      root.className = "torrent";
      const elements = [
        ["icon", "icon"],
        ["name", "torrent-name"],
        ["labels", "torrent-labels"],
        ["progress_details", "torrent-progress-details"],
        ["progressbar", "torrent-progress-bar"],
        ["peer_details", "torrent-peer-details"]
      ];
      for (const [name, className] of elements) {
        const e = document.createElement("div");
        e.className = className;
        root.append(e);
        root[name] = e;
      }
      TorrentRendererHelper.updateIcon(root.icon, torrent);
      return root;
    }
  };
  var TorrentRendererCompact = class _TorrentRendererCompact {
    static renderPeerDetails(t, peer_details) {
      const fmt = Formatter;
      const has_error = t.getError() !== Torrent._ErrNone;
      peer_details.classList.toggle("error", has_error);
      const error = t.getErrorMessage();
      if (error) {
        setTextContent(peer_details, error);
      } else if (t.isDownloading()) {
        const have_dn = t.getDownloadSpeed() > 0;
        const have_up = t.getUploadSpeed() > 0;
        if (!have_up && !have_dn) {
          setTextContent(peer_details, "Idle");
        } else {
          const s = [TorrentRendererHelper.formatETA(t)];
          if (have_dn) {
            s.push(
              TorrentRendererHelper.symbol.down,
              fmt.speedBps(t.getDownloadSpeed())
            );
          }
          if (have_up) {
            s.push(
              TorrentRendererHelper.symbol.up,
              fmt.speedBps(t.getUploadSpeed())
            );
          }
          setTextContent(peer_details, s.join(" "));
        }
      } else if (t.isSeeding()) {
        const str = [
          "Ratio:",
          fmt.ratioString(t.getUploadRatio()),
          "-",
          TorrentRendererHelper.symbol.up,
          fmt.speedBps(t.getUploadSpeed())
        ].join(" ");
        setTextContent(peer_details, str);
      } else {
        setTextContent(peer_details, t.getStateString());
      }
    }
    // eslint-disable-next-line class-methods-use-this
    render(controller, torrent, root) {
      root.classList.toggle("paused", torrent.isStopped());
      const { labels, name, peer_details, progressbar } = root;
      setTextContent(name, torrent.getName());
      TorrentRendererHelper.formatLabels(torrent, labels);
      _TorrentRendererCompact.renderPeerDetails(torrent, peer_details);
      TorrentRendererHelper.renderProgressbar(controller, torrent, progressbar);
      progressbar.classList.add("compact");
    }
    // eslint-disable-next-line class-methods-use-this
    createRow(torrent) {
      const root = document.createElement("li");
      root.className = "torrent compact";
      const elements = [
        ["icon", "icon"],
        ["name", "torrent-name compact"],
        ["labels", "torrent-labels compact"],
        ["peer_details", "torrent-peer-details compact"],
        ["progressbar", "torrent-progress-bar compact"]
      ];
      for (const [name, className] of elements) {
        const e = document.createElement("div");
        e.className = className;
        root.append(e);
        root[name] = e;
      }
      TorrentRendererHelper.updateIcon(root.icon, torrent);
      return root;
    }
  };
  var TorrentRow = class {
    constructor(view, controller, torrent) {
      this._view = view;
      this._torrent = torrent;
      this._element = view.createRow(torrent);
      const update = () => this.render(controller);
      this._torrent.addEventListener("dataChanged", update);
      update();
    }
    getElement() {
      return this._element;
    }
    render(controller) {
      const tor = this.getTorrent();
      if (tor) {
        this._view.render(controller, tor, this.getElement());
      }
    }
    isSelected() {
      return this.getElement().classList.contains("selected");
    }
    getTorrent() {
      return this._torrent;
    }
    getTorrentId() {
      return this.getTorrent().getId();
    }
  };

  // src/transmission.js
  var Transmission = class _Transmission extends EventTarget {
    constructor(action_manager, notifications, prefs, servers) {
      super();
      this.servers = servers;
      this.action_manager = action_manager;
      this.handler = null;
      this.notifications = notifications;
      this.prefs = prefs;
      this.remote = new Remote(this, this.servers.getCurrent());
      this.speed = {
        down: document.querySelector("#speed-down"),
        up: document.querySelector("#speed-up")
      };
      for (const [selector, name] of [
        ["#toolbar-open", "open"],
        ["#toolbar-delete", "delete"],
        ["#toolbar-start", "start"],
        ["#toolbar-pause", "pause"],
        ["#toolbar-inspector", "inspector"],
        ["#toolbar-overflow", "overflow"]
      ]) {
        document.querySelector(selector).prepend(icon[name](), document.createElement("BR"));
      }
      document.querySelector(".speed-container").append(icon.speedDown());
      document.querySelector(".speed-container + .speed-container").append(icon.speedUp());
      this.addEventListener(
        "torrent-selection-changed",
        (event_) => this.action_manager.update(event_)
      );
      this.filterText = "";
      this._torrents = {};
      this._rows = [];
      this.oldTrackers = [];
      this.dirtyTorrents = /* @__PURE__ */ new Set();
      this.changeStatus = false;
      this.refilterSoon = debounce(() => this._refilter(false));
      this.refilterAllSoon = debounce(() => this._refilter(true));
      this.pointer_device = Object.seal({
        is_touch_device: "ontouchstart" in globalThis,
        long_press_callback: null,
        x: 0,
        y: 0
      });
      this.popup = Array.from({ length: _Transmission.max_popups }).fill(null);
      this.busytyping = false;
      for (const element of document.querySelectorAll(`button[data-action]`)) {
        const { action } = element.dataset;
        setEnabled(element, this.action_manager.isEnabled(action));
        element.addEventListener("click", () => {
          this.action_manager.click(action);
        });
      }
      document.querySelector("#filter-tracker").addEventListener("change", (event_) => {
        this.setFilterTracker(event_.target.value);
      });
      this.action_manager.addEventListener("change", (event_) => {
        for (const element of document.querySelectorAll(
          `[data-action="${event_.action}"]`
        )) {
          setEnabled(element, event_.enabled);
        }
      });
      this.action_manager.addEventListener("click", (event_) => {
        switch (event_.action) {
          case "copy-name":
            if (navigator.clipboard) {
              navigator.clipboard.writeText(this.handler.subtree.name);
            } else {
              prompt("Select all then copy", this.handler.subtree.name);
            }
            this.handler.classList.remove("selected");
            break;
          case "deselect-all":
            this._deselectAll();
            break;
          case "move-bottom":
            this._moveBottom();
            break;
          case "move-down":
            this._moveDown();
            break;
          case "move-top":
            this._moveTop();
            break;
          case "move-up":
            this._moveUp();
            break;
          case "open-torrent":
            this.setCurrentPopup(new OpenDialog(this, this.remote));
            break;
          case "pause-all-torrents":
            this._stopTorrents(this._getAllTorrents());
            break;
          case "pause-selected-torrents":
            this._stopTorrents(this.getSelectedTorrents());
            break;
          case "reannounce-selected-torrents":
            this._reannounceTorrents(this.getSelectedTorrents());
            break;
          case "remove-selected-torrents":
            this._removeSelectedTorrents();
            break;
          case "resume-selected-torrents":
            this._startSelectedTorrents(false);
            break;
          case "resume-selected-torrents-now":
            this._startSelectedTorrents(true);
            break;
          case "select-all":
            this._selectAll();
            break;
          case "show-about-dialog":
            this.setCurrentPopup(new AboutDialog(this.version_info));
            break;
          case "show-inspector":
            if (this.popup[0] instanceof Inspector) {
              this.popup[0].close();
            } else {
              this.setCurrentPopup(new Inspector(this), 0);
            }
            break;
          case "show-move-dialog":
            this.setCurrentPopup(new MoveDialog(this, this.remote));
            break;
          case "show-overflow-menu":
            if (this.popup[_Transmission.default_popup_level] instanceof OverflowMenu) {
              this.popup[_Transmission.default_popup_level].close();
            } else {
              this.setCurrentPopup(
                new OverflowMenu(
                  this,
                  this.prefs,
                  this.remote,
                  this.action_manager
                )
              );
            }
            break;
          case "show-preferences-dialog":
            this.setCurrentPopup(new PrefsDialog(this, this.remote), 0);
            break;
          case "show-shortcuts-dialog":
            this.setCurrentPopup(new ShortcutsDialog(this.action_manager));
            break;
          case "show-statistics-dialog":
            this.setCurrentPopup(new StatisticsDialog(this.remote));
            break;
          case "show-rename-dialog":
            this.setCurrentPopup(new RenameDialog(this, this.remote));
            break;
          case "show-labels-dialog":
            this.setCurrentPopup(new LabelsDialog(this, this.remote));
            break;
          case "show-servers-dialog":
            this.setCurrentPopup(
              new ServersDialog(this, this.remote, this.servers),
              0
            );
            break;
          case "start-all-torrents":
            this._startTorrents(this._getAllTorrents());
            break;
          case "toggle-compact-rows":
            this.prefs.display_mode = this.prefs.display_mode === Prefs.DisplayCompact ? Prefs.DisplayFull : Prefs.DisplayCompact;
            break;
          case "verify-selected-torrents":
            this._verifyTorrents(this.getSelectedTorrents());
            break;
          default:
            console.warn(`unhandled action: ${event_.action}`);
        }
      });
      let e = document.querySelector("#filter-mode");
      newOpts(e, null, [["All", Prefs.FilterAll]]);
      newOpts(e, "status", [
        ["Active", Prefs.FilterActive],
        ["Downloading", Prefs.FilterDownloading],
        ["Seeding", Prefs.FilterSeeding],
        ["Paused", Prefs.FilterPaused],
        ["Finished", Prefs.FilterFinished],
        ["Error", Prefs.FilterError]
      ]);
      newOpts(e, "list", [
        ["Private torrents", Prefs.FilterPrivate],
        ["Public torrents", Prefs.FilterPublic]
      ]);
      e.value = this.prefs.filter_mode;
      e.addEventListener("change", (event_) => {
        this.prefs.filter_mode = event_.target.value;
        this.refilterAllSoon();
      });
      e = document.querySelector("#filter-tracker");
      newOpts(e, null, [["All", Prefs.FilterAll]]);
      const s = document.querySelector("#torrent-search");
      e = document.querySelector("#reset");
      e.addEventListener("click", () => {
        s.value = "";
        this._setFilterText(s.value);
        this.refilterAllSoon();
      });
      if (s.value.trim()) {
        this.filterText = s.value;
        e.style.display = "block";
        this.refilterAllSoon();
      }
      e = document.querySelector("#turtle");
      e.addEventListener("click", (event_) => {
        this.remote.savePrefs({
          [RPC._TurtleState]: !event_.target.classList.contains("alt-speed-enabled")
        });
      });
      document.addEventListener("keydown", this._keyDown.bind(this));
      document.addEventListener("keyup", this._keyUp.bind(this));
      e = document.querySelector("#torrent-container");
      e.addEventListener("click", (e_) => {
        if (this.popup[_Transmission.default_popup_level]) {
          this.setCurrentPopup(null);
        }
        if (e_.target === e_.currentTarget) {
          this._deselectAll();
        }
      });
      e.addEventListener("dblclick", () => {
        if (!this.popup[0] || this.popup[0].name !== "inspector") {
          this.action_manager.click("show-inspector");
        }
      });
      e.addEventListener("dragenter", _Transmission._dragenter);
      e.addEventListener("dragover", _Transmission._dragenter);
      e.addEventListener("drop", this._drop.bind(this));
      this._setupSearchBox();
      this.elements = {
        torrent_list: document.querySelector("#torrent-list")
      };
      const right_click = (event_) => {
        let row_element = event_.target;
        while (row_element && !row_element.classList.contains("torrent")) {
          row_element = row_element.parentNode;
        }
        const row = this._rows.find((r) => r.getElement() === row_element);
        if (row && !row.isSelected()) {
          this._setSelectedRow(row);
        }
        if (this.handler) {
          this.handler.classList.remove("selected");
          this.handler = null;
        }
        this.context_menu("#torrent-container");
        event_.preventDefault();
      };
      this.pointer_event(this.elements.torrent_list, right_click);
      this.loadDaemonPrefs();
      this._initializeTorrents();
      this.refreshTorrents();
      this.togglePeriodicSessionRefresh(true);
      this.prefs.addEventListener(
        "change",
        ({ key, value }) => this._onPrefChanged(key, value)
      );
      for (const [key, value] of this.prefs.entries()) {
        this._onPrefChanged(key, value);
      }
    }
    _openTorrentFromUrl() {
      setTimeout(() => {
        const addTorrent = new URLSearchParams(globalThis.location.search).get(
          "addtorrent"
        );
        if (addTorrent) {
          this.setCurrentPopup(new OpenDialog(this, this.remote, addTorrent));
          const newUrl = new URL(globalThis.location);
          newUrl.search = "";
          globalThis.history.pushState("", "", newUrl.toString());
        }
      }, 0);
    }
    loadDaemonPrefs() {
      this.remote.loadDaemonPrefs((data) => {
        this.session_properties = data.result;
        this._openTorrentFromUrl();
      });
    }
    get session_properties() {
      return this._session_properties;
    }
    set session_properties(o) {
      if (deepEqual(this._session_properties, o)) {
        return;
      }
      this._session_properties = Object.seal(o);
      const event = new Event("session-change");
      event.session_properties = o;
      this.dispatchEvent(event);
      this._updateGuiFromSession(o);
    }
    _setupSearchBox() {
      const e = document.querySelector("#torrent-search");
      const blur_token = "blur";
      e.classList.add(blur_token);
      e.addEventListener("blur", () => e.classList.add(blur_token));
      e.addEventListener("focus", () => e.classList.remove(blur_token));
      e.addEventListener("input", () => {
        if (e.value.trim() !== this.filterText) {
          this._setFilterText(e.value);
        }
      });
    }
    _onPrefChanged(key, value) {
      switch (key) {
        case Prefs.DisplayMode: {
          this.torrentRenderer = value === "compact" ? new TorrentRendererCompact() : new TorrentRendererFull();
          this.refilterAllSoon();
          break;
        }
        case Prefs.ContrastMode: {
          document.body.classList.remove("contrast-more", "contrast-less");
          document.body.classList.add(`contrast-${value}`);
          break;
        }
        case Prefs.FilterMode:
        case Prefs.SortDirection:
        case Prefs.SortMode:
          this.refilterAllSoon();
          break;
        case Prefs.RefreshRate: {
          clearInterval(this.refreshTorrentsInterval);
          const callback = this.refreshTorrents.bind(this);
          const pref = this.prefs.refresh_rate_sec;
          const msec = pref > 0 ? pref * 1e3 : 1e3;
          this.refreshTorrentsInterval = setInterval(callback, msec);
          break;
        }
        default:
          break;
      }
    }
    context_menu(container_id, menu_items) {
      const popup = new ContextMenu(this, menu_items);
      this.setCurrentPopup(popup);
      const bounds = document.querySelector(container_id).getBoundingClientRect();
      const x = Math.min(
        this.pointer_device.x,
        bounds.right + globalThis.scrollX - popup.root.clientWidth
      );
      const y = Math.min(
        this.pointer_device.y,
        bounds.bottom + globalThis.scrollY - popup.root.clientHeight
      );
      popup.root.style.left = `${Math.max(x, 0)}px`;
      popup.root.style.top = `${Math.max(y, 0)}px`;
    }
    pointer_event(e_, right_click) {
      if (this.pointer_device.is_touch_device) {
        const touch = this.pointer_device;
        e_.addEventListener("touchstart", (event_) => {
          touch.x = event_.touches[0].pageX;
          touch.y = event_.touches[0].pageY;
          if (touch.long_press_callback) {
            clearTimeout(touch.long_press_callback);
            touch.long_press_callback = null;
          } else {
            touch.long_press_callback = setTimeout(() => {
              if (event_.touches.length === 1) {
                right_click(event_);
              }
            }, 500);
          }
        });
        e_.addEventListener("touchend", () => {
          clearTimeout(touch.long_press_callback);
          touch.long_press_callback = null;
          setTimeout(() => {
            const popup = this.popup[_Transmission.default_popup_level];
            if (popup) {
              popup.root.style.pointerEvents = "auto";
            }
          }, 1);
        });
        e_.addEventListener("touchmove", (event_) => {
          touch.x = event_.touches[0].pageX;
          touch.y = event_.touches[0].pageY;
          clearTimeout(touch.long_press_callback);
          touch.long_press_callback = null;
        });
        e_.addEventListener("contextmenu", (event_) => {
          event_.preventDefault();
        });
      } else {
        e_.addEventListener("mousemove", (event_) => {
          this.pointer_device.x = event_.pageX;
          this.pointer_device.y = event_.pageY;
        });
        e_.addEventListener("contextmenu", (event_) => {
          right_click(event_);
          const popup = this.popup[_Transmission.default_popup_level];
          if (popup) {
            popup.root.style.pointerEvents = "auto";
          }
        });
      }
    }
    /// UTILITIES
    static get max_popups() {
      return 2;
    }
    static get default_popup_level() {
      return _Transmission.max_popups - 1;
    }
    _getAllTorrents() {
      return Object.values(this._torrents);
    }
    static _getTorrentIds(torrents) {
      return torrents.map((t) => t.getId());
    }
    seedRatioLimit() {
      const p = this.session_properties;
      if (p && p.seed_ratio_limited) {
        return p.seed_ratio_limit;
      }
      return -1;
    }
    /// SELECTION
    _getSelectedRows() {
      return this._rows.filter((r) => r.isSelected());
    }
    getSelectedTorrents() {
      return this._getSelectedRows().map((r) => r.getTorrent());
    }
    _getSelectedTorrentIds() {
      return _Transmission._getTorrentIds(this.getSelectedTorrents());
    }
    _setSelectedRow(row) {
      const e_sel = row ? row.getElement() : null;
      for (const e of this.elements.torrent_list.children) {
        e.classList.toggle("selected", e === e_sel);
      }
      this._dispatchSelectionChanged();
    }
    _selectRow(row) {
      row.getElement().classList.add("selected");
      this._dispatchSelectionChanged();
    }
    _deselectRow(row) {
      row.getElement().classList.remove("selected");
      this._dispatchSelectionChanged();
    }
    _selectAll() {
      for (const e of this.elements.torrent_list.children) {
        e.classList.add("selected");
      }
      this._dispatchSelectionChanged();
    }
    _deselectAll() {
      for (const e of this.elements.torrent_list.children) {
        e.classList.remove("selected");
      }
      this._dispatchSelectionChanged();
      delete this._last_torrent_clicked;
    }
    _indexOfLastTorrent() {
      return this._rows.findIndex(
        (row) => row.getTorrentId() === this._last_torrent_clicked
      );
    }
    // Select a range from this row to the last clicked torrent
    _selectRange(row) {
      const last = this._indexOfLastTorrent();
      if (last === -1) {
        this._selectRow(row);
      } else {
        const next = this._rows.indexOf(row);
        const min = Math.min(last, next);
        const max = Math.max(last, next);
        for (let index = min; index <= max; ++index) {
          this._selectRow(this._rows[index]);
        }
      }
      this._dispatchSelectionChanged();
    }
    _dispatchSelectionChanged() {
      const nonselected = [];
      const selected = [];
      for (const r of this._rows) {
        (r.isSelected() ? selected : nonselected).push(r.getTorrent());
      }
      const event = new Event("torrent-selection-changed");
      event.nonselected = nonselected;
      event.selected = selected;
      this.dispatchEvent(event);
    }
    /*--------------------------------------------
     *
     *  E V E N T   F U N C T I O N S
     *
     *--------------------------------------------*/
    static _createKeyShortcutFromKeyboardEvent(event_) {
      const a = [];
      if (event_.ctrlKey) {
        a.push("Control");
      }
      if (event_.altKey) {
        a.push("Alt");
      }
      if (event_.metaKey) {
        a.push("Meta");
      }
      if (event_.shiftKey) {
        a.push("Shift");
      }
      a.push(event_.key.length === 1 ? event_.key.toUpperCase() : event_.key);
      return a.join("+");
    }
    // Process key events
    _keyDown(event_) {
      const { ctrlKey, keyCode, metaKey, shiftKey, target } = event_;
      const is_input_focused = ["INPUT", "TEXTAREA"].includes(target.tagName);
      if (!is_input_focused) {
        const shortcut = _Transmission._createKeyShortcutFromKeyboardEvent(event_);
        const action = this.action_manager.getActionForShortcut(shortcut);
        if (action) {
          event_.preventDefault();
          this.action_manager.click(action);
          return;
        }
      }
      const esc_key = keyCode === 27;
      if (esc_key && this.popup.some(Boolean)) {
        this.setCurrentPopup(null, 0);
        event_.preventDefault();
        return;
      }
      const any_popup_active = document.querySelector(".popup:not(.hidden)");
      const rows = this._rows;
      if (!is_input_focused && !any_popup_active && !metaKey && !ctrlKey) {
        const shift_key = keyCode === 16;
        const up_key = keyCode === 38;
        const dn_key = keyCode === 40;
        if ((up_key || dn_key) && rows.length > 0) {
          const last = this._indexOfLastTorrent();
          const anchor = this._shift_index;
          const min = 0;
          const max = rows.length - 1;
          let index = last;
          if (dn_key && index + 1 <= max) {
            ++index;
          } else if (up_key && index - 1 >= min) {
            --index;
          }
          const r = rows[index];
          if (anchor >= 0) {
            if (anchor <= last && last < index || anchor >= last && last > index) {
              this._selectRow(r);
            } else if (anchor >= last && index > last || anchor <= last && last > index) {
              this._deselectRow(rows[last]);
            }
          } else {
            if (shiftKey) {
              this._selectRange(r);
            } else {
              this._setSelectedRow(r);
            }
          }
          if (r) {
            this._last_torrent_clicked = r.getTorrentId();
            r.getElement().scrollIntoView();
            event_.preventDefault();
          }
        } else if (shift_key) {
          this._shift_index = this._indexOfLastTorrent();
        }
      }
    }
    _keyUp(event_) {
      if (event_.keyCode === 16) {
        delete this._shift_index;
      }
    }
    static _dragenter(event_) {
      if (event_.dataTransfer && event_.dataTransfer.types) {
        const copy_types = /* @__PURE__ */ new Set(["text/uri-list", "text/plain"]);
        if (event_.dataTransfer.types.some((type) => copy_types.has(type)) || event_.dataTransfer.types.includes("Files")) {
          event_.stopPropagation();
          event_.preventDefault();
          event_.dataTransfer.dropEffect = "copy";
          return false;
        }
      } else if (event_.dataTransfer) {
        event_.dataTransfer.dropEffect = "none";
      }
      return true;
    }
    static _isValidURL(string) {
      try {
        const url = new URL(string);
        return Boolean(url);
      } catch {
        return false;
      }
    }
    shouldAddedTorrentsStart() {
      return this.session_properties.start_added_torrents;
    }
    _drop(event_) {
      const paused = !this.shouldAddedTorrentsStart();
      if (!event_.dataTransfer || !event_.dataTransfer.types) {
        return true;
      }
      const type = event_.dataTransfer.types.findLast(
        (t) => ["text/uri-list", "text/plain"].includes(t)
      );
      for (const uri of event_.dataTransfer.getData(type).split("\n").map((string) => string.trim()).filter((string) => _Transmission._isValidURL(string))) {
        this.remote.addTorrentByUrl(uri, paused);
      }
      const { files } = event_.dataTransfer;
      if (files.length > 0) {
        this.setCurrentPopup(new OpenDialog(this, this.remote, "", files));
      }
      event_.preventDefault();
      return false;
    }
    // turn the periodic ajax session refresh on & off
    togglePeriodicSessionRefresh(enabled) {
      if (!enabled && this.sessionInterval) {
        clearInterval(this.sessionInterval);
        delete this.sessionInterval;
      }
      if (enabled) {
        this.loadDaemonPrefs();
        if (!this.sessionInterval) {
          const msec = 8e3;
          this.sessionInterval = setInterval(
            this.loadDaemonPrefs.bind(this),
            msec
          );
        }
      }
    }
    _setFilterText(search) {
      clearTimeout(this.busytyping);
      this.busytyping = setTimeout(
        () => {
          this.busytyping = false;
          this.filterText = search.trim();
          this.refilterAllSoon();
        },
        search ? 250 : 0
      );
    }
    _onTorrentChanged(event_) {
      if (this.changeStatus) {
        this._dispatchSelectionChanged();
        this.changeStatus = false;
      }
      const tor = event_.currentTarget;
      this.dirtyTorrents.add(tor.getId());
      this.refilterSoon();
    }
    updateTorrents(ids, fields) {
      this.remote.updateTorrents(ids, fields, (table, removed_ids) => {
        const needinfo = [];
        const keys = table.shift();
        const o = {};
        for (const row of table) {
          for (const [index, key] of keys.entries()) {
            o[key] = row[index];
          }
          const { id } = o;
          let t = this._torrents[id];
          if (t) {
            const needed = t.needsMetaData();
            t.refresh(o);
            if (needed && !t.needsMetaData()) {
              needinfo.push(id);
            }
          } else {
            t = this._torrents[id] = new Torrent(o);
            t.addEventListener("dataChanged", this._onTorrentChanged.bind(this));
            this.dirtyTorrents.add(id);
            if (!("name" in t.fields) || !("status" in t.fields)) {
              needinfo.push(id);
            }
          }
        }
        if (needinfo.length > 0) {
          const more_fields = [
            "id",
            ...Torrent.Fields.Metadata,
            ...Torrent.Fields.Stats
          ];
          this.updateTorrents(needinfo, more_fields);
          this.refilterSoon();
        }
        if (removed_ids) {
          this._deleteTorrents(removed_ids);
          this.refilterSoon();
        }
      });
    }
    /*
    TODO: fix this when notifications get fixed
            t.notifyOnFieldChange('status', (newValue, oldValue) => {
              if (
                oldValue === Torrent._StatusDownload &&
                (newValue === Torrent._StatusSeed || newValue === Torrent._StatusSeedWait)
              ) {
                $(this).trigger('downloadComplete', [t]);
              } else if (
                oldValue === Torrent._StatusSeed &&
                newValue === Torrent._StatusStopped &&
                t.isFinished()
              ) {
                $(this).trigger('seedingComplete', [t]);
              } else {
                $(this).trigger('statusChange', [t]);
              }
            });
    */
    refreshTorrents() {
      const fields = ["id", ...Torrent.Fields.Stats];
      this.updateTorrents("recently_active", fields);
    }
    _initializeTorrents() {
      const fields = ["id", ...Torrent.Fields.Metadata, ...Torrent.Fields.Stats];
      this.updateTorrents(null, fields);
    }
    _onRowClicked(event_) {
      const meta_key = event_.metaKey || event_.ctrlKey, { row } = event_.currentTarget;
      if (this.popup[_Transmission.default_popup_level]) {
        this.setCurrentPopup(null);
      }
      event_.stopPropagation();
      if (event_.shiftKey) {
        this._selectRange(row);
        globalThis.focus();
      } else if (!row.isSelected() && meta_key) {
        this._selectRow(row);
      } else if (!row.isSelected()) {
        this._setSelectedRow(row);
      } else if (row.isSelected() && meta_key) {
        this._deselectRow(row);
      } else if (row.isSelected()) {
        this._setSelectedRow(row);
      }
      this._last_torrent_clicked = row.getTorrentId();
    }
    _deleteTorrents(ids) {
      if (ids && ids.length > 0) {
        for (const id of ids) {
          this.dirtyTorrents.add(id);
          delete this._torrents[id];
        }
        this.refilterSoon();
      }
    }
    _removeSelectedTorrents() {
      const torrents = this.getSelectedTorrents();
      if (torrents.length > 0) {
        this.setCurrentPopup(new RemoveDialog({ remote: this.remote, torrents }));
      }
    }
    _startSelectedTorrents(force) {
      this._startTorrents(this.getSelectedTorrents(), force);
    }
    _startTorrents(torrents, force) {
      this.changeStatus = true;
      this.remote.startTorrents(
        _Transmission._getTorrentIds(torrents),
        force,
        this.refreshTorrents,
        this
      );
    }
    _verifyTorrents(torrents) {
      this.remote.verifyTorrents(
        _Transmission._getTorrentIds(torrents),
        this.refreshTorrents,
        this
      );
    }
    _reannounceTorrents(torrents) {
      this.remote.reannounceTorrents(
        _Transmission._getTorrentIds(torrents),
        this.refreshTorrents,
        this
      );
    }
    _stopTorrents(torrents) {
      this.changeStatus = true;
      this.remote.stopTorrents(
        _Transmission._getTorrentIds(torrents),
        () => {
          setTimeout(() => {
            this.refreshTorrents();
          }, 500);
        },
        this
      );
    }
    changeFileCommand(torrentId, rowIndices, command) {
      this.remote.changeFileCommand(torrentId, rowIndices, command);
    }
    // Queue
    _moveTop() {
      this.remote.moveTorrentsToTop(
        this._getSelectedTorrentIds(),
        this.refreshTorrents,
        this
      );
    }
    _moveUp() {
      this.remote.moveTorrentsUp(
        this._getSelectedTorrentIds(),
        this.refreshTorrents,
        this
      );
    }
    _moveDown() {
      this.remote.moveTorrentsDown(
        this._getSelectedTorrentIds(),
        this.refreshTorrents,
        this
      );
    }
    _moveBottom() {
      this.remote.moveTorrentsToBottom(
        this._getSelectedTorrentIds(),
        this.refreshTorrents,
        this
      );
    }
    ///
    _updateGuiFromSession(o) {
      const [, version, checksum] = o.version.match(/^(.*)\s\(([\da-f]+)\)/);
      this.version_info = {
        checksum,
        version
      };
      const element = document.querySelector("#turtle");
      element.classList.toggle("alt-speed-enabled", o[RPC._TurtleState]);
    }
    _updateStatusbar() {
      const fmt = Formatter;
      const torrents = this._getAllTorrents();
      const u = torrents.reduce(
        (accumulator, tor) => accumulator + tor.getUploadSpeed(),
        0
      );
      const d = torrents.reduce(
        (accumulator, tor) => accumulator + tor.getDownloadSpeed(),
        0
      );
      const string = fmt.countString("Transfer", "Transfers", this._rows.length);
      setTextContent(this.speed.down, fmt.speedBps(d));
      setTextContent(this.speed.up, fmt.speedBps(u));
      setTextContent(document.querySelector("#filter-count"), string);
    }
    static _displayName(hostname) {
      let name = hostname;
      if (name.length > 0) {
        name = name.charAt(0).toUpperCase() + name.slice(1);
      }
      return name;
    }
    _updateFilterSelect() {
      const trackers = this._getTrackerCounts();
      const sitenames = Object.keys(trackers).toSorted();
      if (sitenames.length !== this.oldTrackers.length || sitenames.some((ele, idx) => ele !== this.oldTrackers[idx])) {
        this.oldTrackers = sitenames;
        const a = [
          ["All", Prefs.FilterAll, !this.filterTracker],
          ...sitenames.map((sitename) => [
            _Transmission._displayName(sitename),
            sitename,
            sitename === this.filterTracker
          ])
        ];
        const e = document.querySelector("#filter-tracker");
        while (e.firstChild) {
          e.lastChild.remove();
        }
        newOpts(e, null, a);
      }
    }
    /// FILTER
    sortRows(rows) {
      const torrents = rows.map((row) => row.getTorrent());
      const id2row = rows.reduce((accumulator, row) => {
        accumulator[row.getTorrent().getId()] = row;
        return accumulator;
      }, {});
      Torrent.sortTorrents(
        torrents,
        this.prefs.sort_mode,
        this.prefs.sort_direction
      );
      for (const [index, tor] of torrents.entries()) {
        rows[index] = id2row[tor.getId()];
      }
    }
    _refilter(rebuildEverything) {
      const { sort_mode, sort_direction, filter_mode } = this.prefs;
      const filter_tracker = this.filterTracker;
      const renderer = this.torrentRenderer;
      const list = this.elements.torrent_list;
      let filter_text = null;
      let labels = null;
      const m = /^labels:([\w,-\s]*)(.*)$/.exec(this.filterText);
      if (m) {
        filter_text = m[2].trim();
        labels = m[1].split(",");
      } else {
        filter_text = this.filterText;
        labels = [];
      }
      const countRows = () => [...list.children].length;
      const countSelectedRows = () => [...list.children].reduce(
        (n, e) => n + e.classList.contains("selected") ? 1 : 0,
        0
      );
      const old_row_count = countRows();
      const old_sel_count = countSelectedRows();
      this._updateFilterSelect();
      if (rebuildEverything) {
        while (list.firstChild) {
          list.firstChild.remove();
        }
        this._rows = [];
        this.dirtyTorrents = new Set(Object.keys(this._torrents));
        document.querySelector("#reset").style.display = this.filterText.length > 0 ? "block" : "none";
      }
      const clean_rows = [];
      let dirty_rows = [];
      for (const row of this._rows) {
        if (this.dirtyTorrents.has(row.getTorrentId())) {
          dirty_rows.push(row);
        } else {
          clean_rows.push(row);
        }
      }
      for (const row of dirty_rows) {
        row.getElement().remove();
      }
      const temporary = [];
      for (const row of dirty_rows) {
        const id = row.getTorrentId();
        const t = this._torrents[id];
        if (t && t.test(filter_mode, filter_tracker, filter_text, labels)) {
          temporary.push(row);
        }
        this.dirtyTorrents.delete(id);
      }
      dirty_rows = temporary;
      for (const id of this.dirtyTorrents.values()) {
        const t = this._torrents[id];
        if (t && t.test(filter_mode, filter_tracker, filter_text, labels)) {
          const row = new TorrentRow(renderer, this, t);
          const e = row.getElement();
          e.row = row;
          dirty_rows.push(row);
          e.addEventListener("click", this._onRowClicked.bind(this));
        }
      }
      this.sortRows(dirty_rows);
      const rows = [];
      const cmax = clean_rows.length;
      const dmax = dirty_rows.length;
      const frag = document.createDocumentFragment();
      let ci = 0;
      let di = 0;
      while (ci !== cmax || di !== dmax) {
        let push_clean = null;
        if (ci === cmax) {
          push_clean = false;
        } else if (di === dmax) {
          push_clean = true;
        } else {
          const c = Torrent.compareTorrents(
            clean_rows[ci].getTorrent(),
            dirty_rows[di].getTorrent(),
            sort_mode,
            sort_direction
          );
          push_clean = c < 0;
        }
        if (push_clean) {
          rows.push(clean_rows[ci++]);
        } else {
          const row = dirty_rows[di++];
          const e = row.getElement();
          if (ci === cmax) {
            frag.append(e);
          } else {
            list.insertBefore(e, clean_rows[ci].getElement());
          }
          rows.push(row);
        }
      }
      list.append(frag);
      this._rows = rows;
      this.dirtyTorrents.clear();
      this._updateStatusbar();
      if (old_sel_count !== countSelectedRows() || old_row_count !== countRows()) {
        this._dispatchSelectionChanged();
      }
    }
    setFilterTracker(sitename) {
      const e = document.querySelector("#filter-tracker");
      e.value = sitename;
      this.filterTracker = sitename === Prefs.FilterAll ? "" : sitename;
      this.refilterAllSoon();
    }
    _getTrackerCounts() {
      const counts = {};
      for (const torrent of this._getAllTorrents()) {
        for (const tracker of torrent.getTrackers()) {
          const { sitename } = tracker;
          counts[sitename] = (counts[sitename] || 0) + 1;
        }
      }
      return counts;
    }
    ///
    setCurrentPopup(popup, level = _Transmission.default_popup_level) {
      for (let index = level; index < _Transmission.max_popups; index++) {
        if (this.popup[index]) {
          this.popup[index].close();
        }
      }
      this.popup[level] = popup;
      if (this.popup[level]) {
        const listener = () => {
          if (this.popup[level]) {
            this.popup[level].removeEventListener("close", listener);
            this.popup[level] = null;
          }
        };
        this.popup[level].addEventListener("close", listener);
      } else if (this.handler) {
        this.handler.classList.remove("selected");
      }
    }
  };

  // src/servers.js
  var Result = class {
    constructor(success, message = null) {
      this.success = success;
      this.message = message;
    }
  };
  function _validate(values) {
    if (!values.name) {
      return new Result(false, "Server name is required");
    }
    if (!values.address) {
      return new Result(false, "Server address is required");
    }
    try {
      new URL(values.address);
    } catch {
      return new Result(false, "Invalid URL format");
    }
    return new Result(true);
  }
  function _populate(server, values) {
    server.name = values.name;
    server.address = values.address.trim();
    server.login = values.login || null;
    server.password = values.password || null;
    return server;
  }
  var Servers = class {
    _STORAGE_KEY = "transmission-servers";
    _CURRENT_SERVER_KEY = "transmission-current-server";
    _list = [];
    constructor() {
      this._load();
    }
    getList() {
      return this._list;
    }
    findById(id) {
      return this._list.find((s) => s.id === id) || null;
    }
    add(values) {
      const validateResult = _validate(values);
      if (!validateResult.success) {
        return validateResult;
      }
      this._list.push(_populate({ id: makeUUID() }, values));
      this._save();
      return new Result(true);
    }
    update(id, values) {
      const server = this.findById(id);
      if (!server) {
        return new Result(false, "Server not found");
      }
      const validateResult = _validate(values);
      if (!validateResult.success) {
        return validateResult;
      }
      _populate(server, values);
      this._save();
      return new Result(true);
    }
    delete(id) {
      this._list = this._list.filter((s) => s.id !== id);
      this._save();
      return new Result(true);
    }
    getCurrent() {
      const currentId = localStorage.getItem(this._CURRENT_SERVER_KEY);
      if (!currentId) {
        return null;
      }
      return this.findById(currentId);
    }
    setCurrent(server) {
      if (server) {
        localStorage.setItem(this._CURRENT_SERVER_KEY, server.id);
      } else {
        localStorage.removeItem(this._CURRENT_SERVER_KEY);
      }
    }
    _load() {
      try {
        const stored = localStorage.getItem(this._STORAGE_KEY);
        this._list = stored ? JSON.parse(stored) : [];
        return;
      } catch (error) {
        console.error("Failed to load servers:", error);
      }
      this._list = [];
    }
    _save() {
      try {
        localStorage.setItem(this._STORAGE_KEY, JSON.stringify(this._list));
      } catch (error) {
        console.error("Failed to save servers:", error);
      }
    }
  };

  // src/main.js
  function main() {
    const action_manager = new ActionManager();
    const prefs = new Prefs();
    const notifications = new Notifications(prefs);
    const servers = new Servers();
    const transmission = new Transmission(
      action_manager,
      notifications,
      prefs,
      servers
    );
    const scroll_soon = debounce(
      () => transmission.elements.torrent_list.scrollTo(0, 1)
    );
    globalThis.addEventListener("load", scroll_soon);
    globalThis.addEventListener("orientationchange", scroll_soon);
  }
  document.addEventListener("DOMContentLoaded", main);
  if ("serviceWorker" in navigator) {
    const askUserToUpdate = (registration) => {
      if (!registration || !registration.waiting) {
        return;
      }
      if (!globalThis.confirm("A new version is available. Update?")) {
        return;
      }
      registration.waiting.postMessage({ type: "SKIP_WAITING" });
    };
    navigator.serviceWorker.addEventListener(
      "controllerchange",
      () => globalThis.location.reload()
    );
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").then((registration) => {
        if (registration.waiting) {
          askUserToUpdate(registration);
        }
      });
    });
  }
})();
//# sourceMappingURL=transmission-app.js.map
