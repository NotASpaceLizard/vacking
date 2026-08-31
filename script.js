// Packing List - vanilla JS, no build step, no framework.
// Intentionally uses a plain (non-module) script so this keeps working when
// index.html is opened directly via a file:// URL (module scripts can hit
// CORS restrictions under file://).
(function () {
  'use strict';

  var STORAGE_KEY = 'packing-state-v1';
  var VISIBLE_STORAGE_KEY = 'packing-visible-lists-v1';
  var PERMANENT_ITEMS_KEY = 'packing-permanent-items-v1';
  var IGNORED_STORAGE_KEY = 'packing-ignored-items-v1';
  var DELETED_STORAGE_KEY = 'packing-deleted-items-v1';
  var DESTINATION_STORAGE_KEY = 'packing-destination-v1';
  var CUSTOM_LISTS_KEY = 'packing-custom-lists-v1';

  // Raw PO-supplied item names, in the PO's original order (BACKLOG.md).
  // Item ids are derived from these names below rather than hand-typed, to
  // avoid typos/duplicate-id risk. Fixed lists only for MVP (S1); dynamic
  // list creation is out of scope.
  // S1 CR (2026-08-26): content replaced verbatim per PO's updated lists -
  // old ids (e.g. "shoes") no longer exist; any packing-state-v1/ignored/
  // deleted/permanent entries keyed by a now-gone id become orphaned
  // residue - PO-waived explicitly, not a regression, no cleanup needed
  // (distinct from TC8.5's unbounded-growth defect - this is a one-time,
  // bounded byte of dead-key residue from a single content edit).
  var LISTS = [
    {
      id: 'clothes',
      name: 'Clothes',
      items: [
        'underwear', 'socks', 'shirts', 'workout shirts', 'pants',
        'regular shorts', 'workout shorts', 'hoodie', 'sunglasses',
        'normal shoes', 'workout shoes'
      ]
    },
    {
      id: 'toiletries',
      name: 'Toiletries',
      items: [
        'soap', 'face wash', 'wash cloth', 'shampoo', 'conditioner',
        'hand sanitizer', 'face sunscreen', 'body sunscreen', 'bug spray',
        'hustle butter', 'razor', 'nose trimmer', 'toothbrush', 'toothpaste',
        'flossers', 'canker sore patches', 'chap stick', 'deoderant', 'comb', 'water pick',
        'CPAP', 'CPAP water', 'CPAP soap', 'CPAP extra nose pad',
        'sleep mask', 'CBD', 'meds', 'emergency laundry detergent',
        'nail clippers', 'laundry bag'
      ]
    },
    {
      id: 'electronics',
      name: 'Electronics',
      items: [
        'phone charger', 'steam deck', 'steam deck charger', 'head phones',
        'head phones charger', 'backup headphones', '3.5mm dongle', 'book',
        'reading light', 'reading light charger', 'power bank'
      ]
    },
    // ---- S21: new static/activity lists, architecturally identical to
    // the three above - more LISTS entries, zero new code paths. Skiing's
    // content is Snow's (S16) 11 flattened items + Skiing's own 11,
    // hardcoded literally per PO's explicit no-composition-engine
    // instruction (same content-authoring approach S16 uses for Snow
    // itself against Cold) - "boots" (ski boots) and "snow boots" (general
    // winter footwear) are confirmed genuinely distinct items, not a
    // dedup miss (verified independently during the sprint-8 sanity
    // check).
    {
      id: 'hiking',
      name: 'Hiking',
      items: [
        '10 essentials bag', 'hiking backpack', 'water bottles', 'binoculars',
        'binocular phone adapter', 'maps', 'guide book', 'body glide',
        'hiking shoes'
      ]
    },
    {
      id: 'beach',
      name: 'Beach',
      items: [
        'bathing suits', 'beach blanket', 'beach umbrella', 'beach chair',
        'beach towel', 'sun hoodie', 'crocs', 'hat', 'ziplock bags',
        'beach backpack'
      ]
    },
    {
      // PO's dog - "Milly" is a proper name, not a category, rendered
      // verbatim as this list's title exactly like every other list name.
      id: 'milly',
      name: 'Milly',
      items: [
        'harness', 'leash', 'long leash', 'walking stuff', 'extra poop bags',
        'bed', 'sheet', 'dry food', 'wet food', 'can lid', 'food bowl',
        'water bowl', 'hiking water bowl', 'fluoxetine', 'gabapentin',
        'trazodone', 'CBD', 'pill pockets', 'jerky treats', 'hot dog',
        'cheese', 'bully sticks', 'bones', 'vaccination recs', 'towel',
        'wipes', 'rain jacket', 'sweater', 'boots'
      ]
    },
    {
      id: 'running',
      name: 'Running',
      items: [
        'running shoes', 'running socks', 'running shorts', 'running tanks',
        'sunglasses', 'hat', 'water bottles', 'running sleeves', 'body glide'
      ]
    },
    {
      // Not weatherTriggered - an ordinary, always-manually-toggleable
      // activity list like Hiking/Beach/etc., despite sharing authored
      // content with Snow/Cold (S16) - that's a content-authoring fact
      // only, no shared state or live link between the two definitions.
      id: 'skiing',
      name: 'Skiing',
      items: [
        'coat', 'gloves', 'balaclava', 'beanie', 'extra thick socks',
        'bottom base layer', 'top base layer', 'coat shell', 'bottom shell',
        'ski pants', 'snow boots', 'ski socks', 'skis', 'boots', 'poles',
        'goggles', 'pass holders', 'skiing backpack', 'moleskin',
        'hand warmers', 'water bottles', 'ski carry strap'
      ]
    },
    // ---- S16: weather-triggered lists. `weatherTriggered: true` is a new
    // list-level field (parallel in spirit to S15's item-level
    // scalesWithTripLength) - excluded from loadVisibleListIds()'s default-
    // visibility fallback below, otherwise an ordinary list in every other
    // respect (checkable, collapsible, bulk-actionable, always manually
    // toggleable regardless of fetch/trigger state). Content is hardcoded
    // literally per PO's no-composition-engine instruction; Snow's 11 =
    // Cold's 7 + Snow's own 5 (deduped by name - "extra thick socks"
    // counted once). Trigger-evaluation logic (fetch, classification,
    // auto-show) is separate, still to be built - this is content/data-
    // model only for now.
    {
      id: 'rain',
      name: 'Rain',
      weatherTriggered: true,
      items: [
        'rain jacket', 'umbrella', 'rain pants', 'rain boots', 'extra shoes',
        'extra socks'
      ]
    },
    {
      id: 'cold',
      name: 'Cold',
      weatherTriggered: true,
      items: [
        'coat', 'gloves', 'balaclava', 'beanie', 'extra thick socks',
        'bottom base layer', 'top base layer'
      ]
    },
    {
      id: 'snow',
      name: 'Snow',
      weatherTriggered: true,
      items: [
        'coat', 'gloves', 'balaclava', 'beanie', 'extra thick socks',
        'bottom base layer', 'top base layer', 'coat shell', 'bottom shell',
        'ski pants', 'snow boots'
      ]
    }
  ];

  function slugify(name) {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  // Expand raw name strings into the agreed {id, name, source} item shape.
  // source:'po' for every hardcoded PO item. `ignored` is deliberately NOT a
  // field on the item object itself - see the S10 section below, it's
  // tracked as its own persisted state store, parallel to checked-state.
  LISTS.forEach(function (list) {
    list.items = list.items.map(function (name) {
      return { id: slugify(name), name: name, source: 'po' };
    });
  });

  // ---- S24: reload user-created custom lists, merge into LISTS ----------
  // Must run here - AFTER the PO-item slugify pass above, BEFORE S9's
  // permanent-item merge below (developer sanity check, 2026-08-26: this
  // exact ordering is load-bearing, not cosmetic). `loadPermanentItems`'s
  // merge below has a silent `if (list)` guard - a permanent item
  // belonging to a custom list that isn't in `LISTS` yet when that runs
  // would be dropped forever, every reload, with zero error. Each stored
  // entry becomes a whole new `{id, name, items: [], custom: true}` list
  // entry (not merged into an existing list's items, unlike permanent
  // items) - `custom: true` is a new list-level field, parallel in spirit
  // to `weatherTriggered: true`; nothing besides Factory Reset below needs
  // to check it, since a custom list is shape-identical to a PO list in
  // every other respect (every downstream mechanism just reads from
  // `LISTS` generically).
  function loadCustomLists() {
    try {
      var raw = window.localStorage.getItem(CUSTOM_LISTS_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomLists(lists) {
    try {
      window.localStorage.setItem(CUSTOM_LISTS_KEY, JSON.stringify(lists));
    } catch (e) {
      // Same fallback as other storage writes - works for this session only.
    }
  }

  var customLists = loadCustomLists();

  customLists.forEach(function (entry) {
    LISTS.push({ id: entry.id, name: entry.name, items: [], custom: true });
  });

  // ---- S9: reload permanent (promoted) items into their lists -----------
  // Runs once at startup, before any rendering. A permanent item becomes an
  // ordinary entry in list.items with source:'permanent' - every other
  // function (checked-state, S6/S7 bulk actions, S10 ignore) treats it
  // identically to a PO item, with zero extra code paths.

  function loadPermanentItems() {
    try {
      var raw = window.localStorage.getItem(PERMANENT_ITEMS_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function savePermanentItems(items) {
    try {
      window.localStorage.setItem(PERMANENT_ITEMS_KEY, JSON.stringify(items));
    } catch (e) {
      // Same fallback as other storage writes - works for this session only.
    }
  }

  var permanentItems = loadPermanentItems();

  permanentItems.forEach(function (entry) {
    var list = LISTS.filter(function (l) { return l.id === entry.listId; })[0];
    if (list) {
      list.items.push({ id: entry.id, name: entry.name, source: 'permanent' });
    }
  });

  // ---- S8: temp item id generation ---------------------------------------
  // Never derived from slugify(name) (that scheme is reserved for hardcoded
  // PO items) - guarantees a temp item's id can never collide with an
  // existing item's id even if the user types a duplicate name. Duplicate
  // names are allowed with no validation - a legitimate case (e.g. a
  // genuine second "phone charger").

  var tempIdCounter = 0;
  function generateTempId() {
    tempIdCounter += 1;
    return 'temp-' + Date.now() + '-' + tempIdCounter;
  }

  // ---- Checked-state persistence (S4) ------------------------------------
  // TC8.5 fix (2026-08-26): temp items (source:'temp') are deliberately kept
  // OUT of the shared `state` object entirely, never even transiently -
  // rather than writing them in and pruning the entry later. Their checked
  // value instead lives directly on the in-memory item object (`item.checked`),
  // which S8 already guarantees never gets persisted or reconstructed on
  // reload. This means a temp item's checked value can never reach
  // `packing-state-v1` in the first place, so there's nothing to leak and
  // nothing that needs cleanup - simpler and more robust than filtering temp
  // ids out at save-time, and matches S8's AC literally ("never written to
  // any storage key"). isChecked/setChecked now take the item object (not
  // just its id) so they can branch on `source`.

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // localStorage unavailable (e.g. private browsing) - checkbox still
      // works for this session, it just won't survive a reload.
    }
  }

  var state = loadState();

  function isChecked(listId, item) {
    if (item.source === 'temp') {
      return !!item.checked;
    }
    return !!(state[listId] && state[listId][item.id]);
  }

  function setChecked(listId, item, checked) {
    if (item.source === 'temp') {
      item.checked = checked;
      return;
    }
    if (!state[listId]) {
      state[listId] = {};
    }
    state[listId][item.id] = checked;
    saveState(state);
  }

  // ---- Visible-lists persistence (S5) ------------------------------------
  // Deliberately a separate storage key from checked-state above: "what's
  // shown" and "what's checked" are independent concerns, so hiding a list
  // can never touch its checked state, and there's no schema migration risk
  // to the existing S4 data.

  // S16: the synthesized default (used by all three fallback branches
  // below - missing key, JSON parse failure, parsed-but-not-an-array)
  // excludes weatherTriggered lists specifically - a first-time user with
  // no destination set must not see Rain/Cold/Snow force-visible with no
  // rhyme or reason. Every other (static/activity) list still defaults to
  // visible, unchanged. Applied to all three branches consistently, not
  // just the literal missing-key case - the same "no rhyme or reason to
  // force-show" logic applies equally to a corrupted/malformed stored
  // value as to a genuinely-missing one.
  function defaultVisibleListIds() {
    return LISTS.filter(function (list) { return !list.weatherTriggered; })
      .map(function (list) { return list.id; });
  }

  function loadVisibleListIds() {
    try {
      var raw = window.localStorage.getItem(VISIBLE_STORAGE_KEY);
      if (!raw) {
        return defaultVisibleListIds();
      }
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : defaultVisibleListIds();
    } catch (e) {
      return defaultVisibleListIds();
    }
  }

  function saveVisibleListIds(ids) {
    try {
      window.localStorage.setItem(VISIBLE_STORAGE_KEY, JSON.stringify(ids));
    } catch (e) {
      // Same fallback as saveState: works for this session, won't persist.
    }
  }

  var visibleListIds = loadVisibleListIds();

  function isVisible(listId) {
    return visibleListIds.indexOf(listId) !== -1;
  }

  function updateEmptyState() {
    if (emptyStateEl) {
      emptyStateEl.hidden = visibleListIds.length > 0;
    }
  }

  // S16/S23 refactor (2026-08-26, developer sanity check - required, not
  // optional): promoted out of a private closure that used to live inside
  // init(), wired only to the picker's own checkboxes. There was no
  // existing shared, callable path for anything else to change a list's
  // visibility - S16's weather auto-show (and S23's future picker-grouping
  // work) both need one. Single source of truth for "make a list visible
  // or not," used identically whether the change came from the picker
  // checkbox's own change handler or from code that never touched that
  // checkbox at all (e.g. a forecast fetch completing): mutates
  // `visibleListIds`, persists, flips the section's `hidden` attribute,
  // ticks the picker's own checkbox (via the new `visibilityCheckboxesByListId`
  // map - nothing retained a DOM reference to those checkboxes before this),
  // and updates the empty-state/global-label derived UI. No persistence-
  // timing race with the checkbox's own change handler - JS is single-
  // threaded, and both paths now funnel through this exact function
  // mutating/saving the same live `visibleListIds` array.
  function setListVisible(listId, visible) {
    var idx = visibleListIds.indexOf(listId);
    if (visible && idx === -1) {
      visibleListIds.push(listId);
    } else if (!visible && idx !== -1) {
      visibleListIds.splice(idx, 1);
    }
    saveVisibleListIds(visibleListIds);

    var section = sectionsByListId[listId];
    if (section) {
      section.hidden = !visible;
    }

    var checkbox = visibilityCheckboxesByListId[listId];
    if (checkbox) {
      checkbox.checked = visible;
    }

    updateEmptyState();
    // S7 (2026-08-26 CR): global control's scope is "currently displayed
    // lists" - showing/hiding a list can flip its label even though no
    // item's checked state changed. Per-list labels are unaffected by
    // visibility, so only the global one needs recomputing here.
    updateGlobalControlButton();
  }

  // ---- Ignored-state persistence (S10) -----------------------------------
  // Its own storage key/object, parallel to and independent from
  // checked-state - ignoring an item must never touch its checked value,
  // the same guarantee S5 already provides for visibility vs. checked state.
  // TC8.5 fix (2026-08-26): same "keep temp items out of the shared object
  // entirely" treatment as checked-state above - a temp item's ignored flag
  // lives on the in-memory item object (`item.ignored`), never in
  // `ignoredState`/`packing-ignored-items-v1`. isIgnored/setIgnored now take
  // the item object so they can branch on `source`.

  function loadIgnoredState() {
    try {
      var raw = window.localStorage.getItem(IGNORED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveIgnoredState(ignoredState) {
    try {
      window.localStorage.setItem(IGNORED_STORAGE_KEY, JSON.stringify(ignoredState));
    } catch (e) {
      // Same fallback as other storage writes.
    }
  }

  var ignoredState = loadIgnoredState();

  function isIgnored(listId, item) {
    if (item.source === 'temp') {
      return !!item.ignored;
    }
    return !!(ignoredState[listId] && ignoredState[listId][item.id]);
  }

  function setIgnored(listId, item, ignored) {
    if (item.source === 'temp') {
      item.ignored = ignored;
      return;
    }
    if (!ignoredState[listId]) {
      ignoredState[listId] = {};
    }
    ignoredState[listId][item.id] = ignored;
    saveIgnoredState(ignoredState);
  }

  // ---- Deleted-state persistence (S18) -----------------------------------
  // Its own storage key/object, parallel to and independent from both
  // checked-state and ignored-state - deleting an item must never touch
  // either. Same "keep temp items out of the shared object entirely"
  // treatment as checked/ignored-state above, for consistency - though in
  // practice a temp item's `deleted` flag here is never actually read after
  // being set true, since deleting a temp item removes it from `list.items`
  // outright (see deleteItem below), not via setDeleted. isDeleted/
  // setDeleted still take the item object and branch on `source`, matching
  // isChecked/isIgnored's shape exactly, so every shared call site
  // (isListFullyChecked, isScopeFullyChecked, setAllChecked,
  // refreshIgnoredPanel's filter) can treat all three the same way.

  function loadDeletedState() {
    try {
      var raw = window.localStorage.getItem(DELETED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveDeletedState(deletedState) {
    try {
      window.localStorage.setItem(DELETED_STORAGE_KEY, JSON.stringify(deletedState));
    } catch (e) {
      // Same fallback as other storage writes.
    }
  }

  var deletedState = loadDeletedState();

  function isDeleted(listId, item) {
    if (item.source === 'temp') {
      return !!item.deleted;
    }
    return !!(deletedState[listId] && deletedState[listId][item.id]);
  }

  function setDeleted(listId, item, deleted) {
    if (item.source === 'temp') {
      item.deleted = deleted;
      return;
    }
    if (!deletedState[listId]) {
      deletedState[listId] = {};
    }
    deletedState[listId][item.id] = deleted;
    saveDeletedState(deletedState);
  }

  // ---- DOM ----------------------------------------------------------------
  // Everything below is built ONCE at startup, not re-rendered from scratch
  // on every interaction. Bulk actions (S6/S7) flip existing checkboxes'
  // `.checked` in place, visibility toggles (S5) flip a `hidden` attribute
  // on the relevant list section, and ignoring/unignoring (S10/S12) flips a
  // `hidden` attribute on the relevant item row. This is deliberate: an
  // earlier version rebuilt the whole tree on every change, which forced
  // every <details> back open and would have undone a user's S2 collapse
  // choice the moment any bulk-action button was clicked. Building once and
  // mutating in place means collapsing a list, and every panel's own
  // open/closed state, are never disturbed by unrelated actions. S8's "add
  // item" is the one deliberate exception - it appends a genuinely new row,
  // since there's no existing node to mutate for something that didn't
  // exist before.

  var sectionsByListId = {}; // listId -> that list's <details> element
  var itemRowsByListId = {}; // listId -> { itemId -> <li> element }
  var visibilityCheckboxesByListId = {}; // listId -> the picker's <input type=checkbox> for it
  // S26 (2026-08-26, developer sanity check - design simplification):
  // replaces S16's original `dismissedWeatherLists` - that map and a
  // separately-proposed `autoShownWeatherLists` would be mutually exclusive
  // by construction (the auto-trigger logic already refuses to fire on
  // anything currently dismissed), so one map with one of three states is
  // the correct shape, not two independent booleans that could otherwise
  // represent an incoherent "both true" state nothing would prevent. Values:
  // `'dismissed'` (user explicitly turned this list off - a future
  // auto-trigger must not re-force it back on, stronger than "never
  // removes further"), `'auto'` (currently visible because a fetch
  // auto-showed it, not because the user checked it themselves - this is
  // the fact S26's removal-prompt needs to know before it can ask "remove
  // this?" without also second-guessing a list the user turned on for
  // their own reasons), or the key absent entirely (neutral - never
  // touched, or the user's own manual check/uncheck fully owns it now).
  // Session-only, in-memory, not persisted - keyed by listId. The
  // 'dismissed'/neutral transitions are populated only from the picker
  // checkbox's own real `change` event (setListVisible()'s programmatic
  // `.checked` assignment does not dispatch one, so an auto-trigger's own
  // checkbox update can never be mistaken for a manual one here); the
  // 'auto' transition is written only at the trigger-evaluation decision
  // point (applyWeatherTriggers), never inside setListVisible() itself -
  // that function stays a pure mechanical setter with no opinion on why
  // it's being called, same principle it already followed before S26.
  var weatherListProvenance = {};
  // S26: session-only, keyed by `listId + '::' + destination` - records
  // "already asked and declined removal for this exact list at this exact
  // destination," so a routine re-evaluation within one session doesn't
  // nag repeatedly. Not persisted (modeled on weatherListProvenance's own
  // session-only shape) - a fresh page load naturally starts a new
  // session/tracker, so it can ask again then; keying by destination too
  // (not just listId) means changing the destination and changing it back
  // doesn't inappropriately carry over a stale decline.
  var removalPromptDeclined = {};
  var emptyStateEl = null; // the "No lists selected" <p>, set once in init()
  var toastEl = null; // S26: the transient toast element, set once in init()
  var toastDismissTimer = null; // S26: replace-not-queue - restarts on every new toast
  var lastGeocodedCoords = null; // S27: most recent successful geocode this session, or null
  var forecastLinkEl = null; // S27: retained <a> reference, set once in buildWeatherControls()

  // S18/S19 fix (developer sanity check, 2026-08-26, folded into BACKLOG.md
  // as a binding requirement): a row can now be hidden for two independent
  // reasons at once (ignored, deleted). Every mutating handler (ignore,
  // unignore, delete, restore, both S20 reset actions) must derive
  // `hidden` from BOTH rather than hardcoding true/false, or restoring one
  // reason would incorrectly reveal a row still hidden by the other -
  // e.g. restoring a deleted-but-still-ignored item must NOT unhide it in
  // the main list (S19's AC: it should reappear in the Ignored panel, not
  // the main list). Single shared helper so every call site stays correct
  // by construction instead of each one re-deriving the same logic.
  function updateRowHidden(list, item) {
    var row = (itemRowsByListId[list.id] || {})[item.id];
    if (row) {
      row.hidden = isIgnored(list.id, item) || isDeleted(list.id, item);
    }
  }

  // ---- S6/S7 (2026-08-26 CR): single dynamic select-all/deselect-all control
  // ------------------------------------------------------------------------
  // Replaces the original two-button ("Check all"/"Uncheck all") design.
  // Each control's label is derived state - it must be recomputed whenever
  // the set of checked items in its scope could have changed, from any of:
  // an individual item checkbox click, the control's own bulk-action click,
  // S5's visibility picker (global control's scope is "currently displayed
  // lists" only), and (S10) ignoring/unignoring an item. Nothing new is
  // persisted for any of this - every label is derived fresh from existing
  // state.

  var listControlButtons = {}; // listId -> that list's single toggle <button>
  var globalControlButton = null;

  // S10/S18: ignored OR deleted items are excluded from "is this list/scope
  // fully checked" - they don't count either way, so neither can block a
  // control from reaching "Deselect all", and neither can itself get
  // force-toggled by a bulk action (see setAllChecked below). Deleting is a
  // strictly stronger removal than ignoring, so it gets the same exclusion.
  function isListFullyChecked(listId) {
    var list = LISTS.filter(function (l) { return l.id === listId; })[0];
    if (!list) {
      return false;
    }
    var anyItems = false;
    for (var i = 0; i < list.items.length; i++) {
      var item = list.items[i];
      if (isIgnored(listId, item) || isDeleted(listId, item)) {
        continue;
      }
      anyItems = true;
      if (!isChecked(listId, item)) {
        return false;
      }
    }
    return anyItems;
  }

  // Empty scope (S7 with zero lists displayed, or a list whose every item is
  // ignored/deleted) intentionally returns false, i.e. defaults to a
  // "Select all" label - approved resolution for the vacuous-true edge case.
  function isScopeFullyChecked(listIds) {
    var anyItems = false;
    for (var i = 0; i < listIds.length; i++) {
      var list = LISTS.filter(function (l) { return l.id === listIds[i]; })[0];
      if (!list) {
        continue;
      }
      for (var j = 0; j < list.items.length; j++) {
        var item = list.items[j];
        if (isIgnored(listIds[i], item) || isDeleted(listIds[i], item)) {
          continue;
        }
        anyItems = true;
        if (!isChecked(listIds[i], item)) {
          return false;
        }
      }
    }
    return anyItems;
  }

  function labelFor(fullyChecked) {
    return fullyChecked ? 'Deselect all' : 'Select all';
  }

  function updateListControlButton(listId) {
    var btn = listControlButtons[listId];
    if (btn) {
      btn.textContent = labelFor(isListFullyChecked(listId));
    }
  }

  function updateGlobalControlButton() {
    if (globalControlButton) {
      globalControlButton.textContent = labelFor(isScopeFullyChecked(visibleListIds));
    }
  }

  // S10/S18: bulk actions skip ignored OR deleted items entirely - neither
  // can be forced to a state by "Select all"/"Deselect all".
  function setAllChecked(listIds, checked) {
    listIds.forEach(function (listId) {
      var list = LISTS.filter(function (l) { return l.id === listId; })[0];
      if (!list) {
        return;
      }
      if (!state[listId]) {
        state[listId] = {};
      }
      var rows = itemRowsByListId[listId] || {};
      list.items.forEach(function (item) {
        if (isIgnored(listId, item) || isDeleted(listId, item)) {
          return;
        }
        // TC8.5 fix: temp items' checked value stays on the item object
        // itself, never in `state` (see setChecked above) - branch the same
        // way here rather than routing through setChecked per-item, so this
        // still only calls saveState() once for the whole bulk action.
        if (item.source === 'temp') {
          item.checked = checked;
        } else {
          state[listId][item.id] = checked;
        }
        var row = rows[item.id];
        if (row) {
          var box = row.querySelector('input[type="checkbox"]');
          if (box) {
            box.checked = checked;
          }
        }
      });
      updateListControlButton(listId);
    });
    saveState(state);
    updateGlobalControlButton();
  }

  // ---- S11/S12: ignored-items panel ---------------------------------------
  // The panel's own <details> node is created once and never rebuilt (so its
  // open/closed state is never disturbed); only its inner content container
  // is cleared and repopulated on refresh.

  var ignoredPanelContent = null;
  var ignoredPanelDetails = null; // S17: needed so refreshIgnoredPanel can auto-expand it

  function refreshIgnoredPanel() {
    if (!ignoredPanelContent) {
      return;
    }
    ignoredPanelContent.textContent = '';

    var anyIgnored = false;

    LISTS.forEach(function (list) {
      // S18: an item that's both ignored AND deleted appears only in S19's
      // Deleted-items panel, not here - excluded the moment it's deleted
      // (its ignored flag stays true underneath, unaffected; it just isn't
      // the panel currently surfacing it).
      var ignoredItems = list.items.filter(function (item) {
        return isIgnored(list.id, item) && !isDeleted(list.id, item);
      });
      if (ignoredItems.length === 0) {
        return;
      }
      anyIgnored = true;

      var group = document.createElement('div');
      group.className = 'ignored-group';

      var heading = document.createElement('h3');
      heading.textContent = list.name;
      group.appendChild(heading);

      var ul = document.createElement('ul');
      ul.className = 'ignored-items';

      ignoredItems.forEach(function (item) {
        var li = document.createElement('li');

        var span = document.createElement('span');
        span.textContent = item.name;
        li.appendChild(span);

        var unignoreBtn = document.createElement('button');
        unignoreBtn.type = 'button';
        unignoreBtn.className = 'item-action';
        unignoreBtn.textContent = 'Unignore';
        unignoreBtn.addEventListener('click', function () {
          setIgnored(list.id, item, false);
          updateRowHidden(list, item);
          updateListControlButton(list.id);
          updateGlobalControlButton();
          refreshIgnoredPanel();
          refreshDeletedPanel();
        });
        li.appendChild(unignoreBtn);

        // S18: Delete also reachable from here (decided directly: a user
        // shouldn't have to unignore something first just to delete it) -
        // shared deleteItem() handles both po/permanent (soft-delete, stays
        // recoverable via S19) and temp (hard-remove) uniformly.
        var deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'item-action';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', function () {
          deleteItem(list, item);
        });
        li.appendChild(deleteBtn);

        ul.appendChild(li);
      });

      group.appendChild(ul);
      ignoredPanelContent.appendChild(group);
    });

    if (!anyIgnored) {
      // Deliberately a distinct class from S5's `.empty-state` (styled the
      // same, via a shared CSS rule) - keeps `.empty-state` unique on the
      // page for any selector that assumes so, e.g. existing test plans.
      var empty = document.createElement('p');
      empty.className = 'ignored-empty-state';
      empty.textContent = 'No ignored items.';
      ignoredPanelContent.appendChild(empty);
    }

    // S17: auto-expand this panel whenever it currently holds at least one
    // ignored item, so opening Tools for any reason surfaces ignored items
    // automatically rather than requiring a second click to notice they
    // exist (the original PO discoverability report this story resolves).
    // Deliberately one-directional - only ever forces `.open = true`, never
    // forces it back to `false` once the list empties out again (e.g. the
    // user unignores the last item while the panel is open); that would
    // fight a state the user set intentionally. "Stays collapsed by default"
    // (S11's original AC) still holds: nothing here runs before the first
    // refresh, and a genuinely-empty panel is simply left alone.
    if (anyIgnored && ignoredPanelDetails) {
      ignoredPanelDetails.open = true;
    }
  }

  // S11: dedicated "Ignored items" sub-section, lives inside S17's Tools
  // panel (see buildToolsPanel below), default collapsed (unlike S2's main
  // lists, which default expanded - this is a secondary/review-later
  // feature) except for the auto-expand-when-non-empty behavior above.
  // Lists every ignored item across every list regardless of that list's
  // current S5 visibility. Keeps its own <details>/<summary> - unlike the
  // "Show/hide lists" sub-section below, whose disclosure wrapper was
  // stripped, this one's `<summary>Ignored items</summary>` still needs to
  // exist as the thing the auto-expand behavior above actually toggles, and
  // it doubles as this sub-section's heading (no separate <h3> added, to
  // avoid an "Ignored items"/"Ignored items" label sitting directly on top
  // of itself).
  function buildIgnoredPanel() {
    var details = document.createElement('details');
    details.className = 'ignored-panel';
    ignoredPanelDetails = details;
    // No `.open = true` here - stays collapsed by default, intentionally.

    var summary = document.createElement('summary');
    summary.textContent = 'Ignored items';
    details.appendChild(summary);

    ignoredPanelContent = document.createElement('div');
    ignoredPanelContent.className = 'ignored-content';
    details.appendChild(ignoredPanelContent);

    return details;
  }

  // ---- S19: deleted-items panel -------------------------------------------
  // Mirrors buildIgnoredPanel()/refreshIgnoredPanel() as closely as
  // possible - own <details>, own content container, own auto-expand via a
  // mirrored `anyDeleted` flag (decided directly, main explicitly delegated
  // this "for consistency" with the Ignored panel). Distinct class names
  // throughout (`.deleted-panel`/`.deleted-content`/`.deleted-group`/
  // `.deleted-items`/`.deleted-empty-state`) rather than reusing the
  // ignored-panel's classes, even though the visual treatment is identical
  // via shared CSS rules - same "own class + shared rule" precedent as
  // `.empty-state`/`.ignored-empty-state`, to keep each panel's selector
  // unambiguous for anything (including tests) that assumes uniqueness.

  var deletedPanelContent = null;
  var deletedPanelDetails = null; // needed so refreshDeletedPanel can auto-expand it

  function refreshDeletedPanel() {
    if (!deletedPanelContent) {
      return;
    }
    deletedPanelContent.textContent = '';

    var anyDeleted = false;

    LISTS.forEach(function (list) {
      // Never includes temp items - S18 guarantees none are ever marked
      // deleted (they're removed outright instead, see deleteItem below).
      var deletedItems = list.items.filter(function (item) {
        return isDeleted(list.id, item);
      });
      if (deletedItems.length === 0) {
        return;
      }
      anyDeleted = true;

      var group = document.createElement('div');
      group.className = 'deleted-group';

      var heading = document.createElement('h3');
      heading.textContent = list.name;
      group.appendChild(heading);

      var ul = document.createElement('ul');
      ul.className = 'deleted-items';

      deletedItems.forEach(function (item) {
        var li = document.createElement('li');

        var span = document.createElement('span');
        span.textContent = item.name;
        li.appendChild(span);

        var restoreBtn = document.createElement('button');
        restoreBtn.type = 'button';
        restoreBtn.className = 'item-action';
        restoreBtn.textContent = 'Restore';
        restoreBtn.addEventListener('click', function () {
          setDeleted(list.id, item, false);
          // Derived, not hardcoded: if this item is still ignored
          // underneath, it must reappear in the Ignored panel, not the main
          // list - updateRowHidden computes isIgnored || isDeleted fresh
          // rather than assuming "restore" always means "reveal."
          updateRowHidden(list, item);
          updateListControlButton(list.id);
          updateGlobalControlButton();
          refreshIgnoredPanel();
          refreshDeletedPanel();
        });
        li.appendChild(restoreBtn);

        ul.appendChild(li);
      });

      group.appendChild(ul);
      deletedPanelContent.appendChild(group);
    });

    if (!anyDeleted) {
      var empty = document.createElement('p');
      empty.className = 'deleted-empty-state';
      empty.textContent = 'No deleted items.';
      deletedPanelContent.appendChild(empty);
    }

    // Auto-expand when non-empty - identical one-directional behavior to
    // the Ignored panel's (S17): only ever forces `.open = true`, never
    // forces it back closed once emptied out again.
    if (anyDeleted && deletedPanelDetails) {
      deletedPanelDetails.open = true;
    }
  }

  // S19: dedicated "Deleted items" sub-section, lives inside S17's Tools
  // panel (see buildToolsPanel below), positioned after "Ignored items."
  // Keeps its own <details>/<summary> for the same reason "Ignored items"
  // does - it has live per-entry content to disclose, so it needs its own
  // toggle state (and something for auto-expand to act on), unlike the flat
  // <h2>-only "Show/hide lists"/"Reset options" sub-sections.
  function buildDeletedPanel() {
    var details = document.createElement('details');
    details.className = 'deleted-panel';
    deletedPanelDetails = details;
    // No `.open = true` here - stays collapsed by default, intentionally.

    var summary = document.createElement('summary');
    summary.textContent = 'Deleted items';
    details.appendChild(summary);

    deletedPanelContent = document.createElement('div');
    deletedPanelContent.className = 'deleted-content';
    details.appendChild(deletedPanelContent);

    return details;
  }

  // S18: shared delete logic, used identically whether "Delete" is clicked
  // on an item's main-list row or on its entry inside the Ignored-items
  // panel (same underlying item object either way - only where the button
  // happens to be, not a different code path per source of the click).
  // Temp items are removed outright: spliced out of `list.items`, their
  // <li> removed from the DOM, their entry dropped from `itemRowsByListId` -
  // no `packing-deleted-items-v1` entry is ever written, mirroring S8's
  // "never written to any storage key" and the TC8.5 fix's same precedent
  // (no recovery entry exists or is needed, consistent with temp items'
  // existing all-in-memory, vanishes-on-reload lifecycle). PO/permanent
  // items get a `packing-deleted-items-v1` entry and stay in the DOM,
  // hidden in place - S10's same mutate-in-place guarantee, checked/
  // ignored state underneath completely untouched. Refreshes both panels
  // unconditionally rather than reasoning per-case about which one needs
  // it (cheap, and avoids an entire class of "forgot to refresh panel X"
  // bugs - same "cheap and foolproof over clever" precedent as always
  // updating both the per-list and global control labels together).
  function deleteItem(list, item) {
    if (item.source === 'temp') {
      var idx = list.items.indexOf(item);
      if (idx !== -1) {
        list.items.splice(idx, 1);
      }
      var rows = itemRowsByListId[list.id];
      var row = rows ? rows[item.id] : null;
      if (row && row.parentNode) {
        row.parentNode.removeChild(row);
      }
      if (rows) {
        delete rows[item.id];
      }
    } else {
      setDeleted(list.id, item, true);
      updateRowHidden(list, item);
    }
    updateListControlButton(list.id);
    updateGlobalControlButton();
    refreshIgnoredPanel();
    refreshDeletedPanel();
  }

  // ---- Item row + list section building -----------------------------------

  function createItemRow(list, item) {
    var li = document.createElement('li');
    li.dataset.itemId = item.id;
    // S10/S18: starts hidden if ignored OR deleted (e.g. a reloaded
    // po/permanent item that was already deleted last session). Computed
    // directly here rather than via updateRowHidden(), since this row isn't
    // registered in itemRowsByListId yet at this point in construction.
    li.hidden = isIgnored(list.id, item) || isDeleted(list.id, item);

    var label = document.createElement('label');

    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.dataset.listId = list.id;
    checkbox.dataset.itemId = item.id;
    checkbox.checked = isChecked(list.id, item);
    checkbox.addEventListener('change', function () {
      setChecked(list.id, item, checkbox.checked);
      // An individual toggle can flip whether this list, and/or the
      // currently-displayed scope, is "fully checked" - recompute both.
      updateListControlButton(list.id);
      updateGlobalControlButton();
    });

    var span = document.createElement('span');
    span.className = 'item-name';
    span.textContent = item.name;

    label.appendChild(checkbox);
    label.appendChild(span);
    li.appendChild(label);

    // S8/S9: temp items get a muted "(temp)" badge and a "Save" button.
    // Neither element is ever created for po/permanent items, so promoting
    // a temp item can remove them outright with no leftover hidden cruft -
    // they simply never existed for anything else.
    if (item.source === 'temp') {
      var badge = document.createElement('span');
      badge.className = 'item-badge';
      badge.textContent = '(temp)';
      li.appendChild(badge);

      var saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'item-action';
      saveBtn.textContent = 'Save';
      saveBtn.addEventListener('click', function () {
        // TC8.5 fix: while source:'temp', this item's checked/ignored value
        // lived only on the item object itself (never in the persisted
        // stores - see isChecked/isIgnored above). Flip `source` to
        // 'permanent' FIRST, then re-run it through setChecked/setIgnored so
        // that current value gets migrated into packing-state-v1/
        // packing-ignored-items-v1 now that this item is no longer temp -
        // otherwise a just-saved, already-checked item would silently look
        // unchecked again the next reload, which would be a worse
        // regression than the one being fixed here.
        var wasChecked = !!item.checked;
        var wasIgnored = !!item.ignored;
        item.source = 'permanent';
        if (wasChecked) {
          setChecked(list.id, item, true);
        }
        if (wasIgnored) {
          setIgnored(list.id, item, true);
        }
        permanentItems.push({ listId: list.id, id: item.id, name: item.name });
        savePermanentItems(permanentItems);
        li.removeChild(badge);
        li.removeChild(saveBtn);
      });
      li.appendChild(saveBtn);
    }

    // S10: every item (po/temp/permanent) gets an "Ignore" button.
    var ignoreBtn = document.createElement('button');
    ignoreBtn.type = 'button';
    ignoreBtn.className = 'item-action';
    ignoreBtn.textContent = 'Ignore';
    ignoreBtn.addEventListener('click', function () {
      setIgnored(list.id, item, true);
      li.hidden = true;
      updateListControlButton(list.id);
      updateGlobalControlButton();
      refreshIgnoredPanel();
      refreshDeletedPanel();
    });
    li.appendChild(ignoreBtn);

    // S18: every item (po/temp/permanent) also gets a "Delete" button -
    // stronger than Ignore, no confirmation needed (PO explicitly scoped
    // confirmation to S20's two reset actions only). Shared deleteItem()
    // branches on source internally.
    var deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'item-action';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', function () {
      deleteItem(list, item);
    });
    li.appendChild(deleteBtn);

    if (!itemRowsByListId[list.id]) {
      itemRowsByListId[list.id] = {};
    }
    itemRowsByListId[list.id][item.id] = li;

    return li;
  }

  // S8: per-list inline "add item" form. Enter or the Add button both
  // submit; empty/whitespace-only names are a silent no-op (trimmed,
  // nothing added, no error UI, input keeps whatever was typed). A
  // successfully-added name clears the input so another item can be typed
  // right away.
  function buildAddItemForm(list, ul) {
    var form = document.createElement('form');
    form.className = 'add-item-form';

    var input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Add an item…';

    var button = document.createElement('button');
    button.type = 'submit';
    button.textContent = 'Add';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = input.value.trim();
      if (!name) {
        return;
      }
      var item = { id: generateTempId(), name: name, source: 'temp' };
      list.items.push(item);
      ul.appendChild(createItemRow(list, item));
      updateListControlButton(list.id);
      updateGlobalControlButton();
      input.value = '';
    });

    form.appendChild(input);
    form.appendChild(button);
    return form;
  }

  function buildListSection(list) {
    var details = document.createElement('details');
    details.className = 'packing-list';
    details.dataset.listId = list.id;
    details.open = true; // S2: default state on first load is expanded
    details.hidden = !isVisible(list.id); // S5: display filter only

    var summary = document.createElement('summary');
    summary.textContent = list.name;
    details.appendChild(summary);

    // S6 (2026-08-26 CR): single dynamic select-all/deselect-all control for
    // this list. Label reflects what will happen next.
    var controls = document.createElement('div');
    controls.className = 'list-controls';

    var toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.textContent = labelFor(isListFullyChecked(list.id));
    toggleBtn.addEventListener('click', function () {
      setAllChecked([list.id], !isListFullyChecked(list.id));
    });
    listControlButtons[list.id] = toggleBtn;

    controls.appendChild(toggleBtn);
    details.appendChild(controls);

    var ul = document.createElement('ul');
    ul.className = 'items';

    list.items.forEach(function (item) {
      ul.appendChild(createItemRow(list, item));
    });

    details.appendChild(ul);

    // S8: add-item form lives inside this list's <details>, so S2's native
    // collapse behavior hides it along with everything else, for free.
    details.appendChild(buildAddItemForm(list, ul));

    return details;
  }

  // S5/S17: "Show/hide lists" checkbox list. A native <select multiple>
  // requires ctrl/cmd+click to pick more than one option, which most users
  // (especially on mobile, which this app needs to support) won't discover.
  // A checkbox-per-list list satisfies the same AC (independently
  // selectable/deselectable) without that usability trap.
  // S17 (2026-08-26): returns just the `<ul>` now, no `<details>/<summary>`
  // wrapper of its own (that wrapper - originally `.list-picker` - is
  // deliberately removed per S17's AC: Tools' own open/close state is now
  // the only collapse layer for this content, so a redundant nested
  // "Show lists" trigger directly under Tools' "Show/hide lists" heading
  // doesn't exist). Same `.list-picker-options` class on the `<ul>` as
  // before, since nothing about the checkboxes themselves changed.
  // S24 (developer sanity check, 2026-08-26): extracted out of
  // buildListPickerOptions()'s forEach body - the one real gap that sanity
  // check found (every other per-list builder, e.g. buildListSection, was
  // already a clean reusable single-item function). Builds one `<li>` and
  // registers `visibilityCheckboxesByListId[list.id]`, called both by the
  // existing init-time loop below and by the new create-list handler
  // afterward (appending directly to the already-built `<ul>`, same
  // "append new content into an already-built container" pattern S8's
  // temp-item-add already established one level down).
  function buildListPickerOption(list) {
    var li = document.createElement('li');
    var label = document.createElement('label');

    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = isVisible(list.id);
    checkbox.addEventListener('change', function () {
      // S16/S26: a real user interaction with a weatherTriggered list's
      // own checkbox - track dismissal/re-acceptance so a future
      // auto-trigger (and S26's removal-prompt) respects it (see
      // weatherListProvenance above). Clearing fires on either direction,
      // check or uncheck, not just re-check - a list the user manually
      // touches at all is fully user-owned from that point, not left in
      // an ambiguous state that could still trigger a future removal
      // prompt or a suppressed auto-trigger.
      if (list.weatherTriggered) {
        if (checkbox.checked) {
          delete weatherListProvenance[list.id];
        } else {
          weatherListProvenance[list.id] = 'dismissed';
        }
      }
      setListVisible(list.id, checkbox.checked);
    });
    // S16/S23/S24: retained so setListVisible() can tick this checkbox from
    // outside its own change event (e.g. a weather auto-show, or the new
    // list a create-list action just auto-shows) - nothing kept a
    // reference to these before the S16 refactor.
    visibilityCheckboxesByListId[list.id] = checkbox;

    var span = document.createElement('span');
    span.textContent = list.name;

    label.appendChild(checkbox);
    label.appendChild(span);
    li.appendChild(label);
    return li;
  }

  function buildListPickerOptions() {
    var ul = document.createElement('ul');
    ul.className = 'list-picker-options';

    LISTS.forEach(function (list) {
      ul.appendChild(buildListPickerOption(list));
    });

    return ul;
  }

  // S24: inline "Create list" form, living directly below the checkbox
  // picker inside the same "Show/hide lists" Tools sub-section (decided
  // directly - tightly coupled to list-visibility management, not a new
  // 6th sub-section). Mirrors buildAddItemForm(list, ul)'s exact pattern
  // one level up: a real <form> (Enter or the button both submit), closes
  // over the picker's own <ul> directly (no re-query, no new module-level
  // DOM variable) so the new checkbox can be appended into the exact same
  // list the init-time loop built.
  function buildCreateListForm(ul) {
    var form = document.createElement('form');
    form.className = 'create-list-form';

    var input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'New list name…';

    var button = document.createElement('button');
    button.type = 'submit';
    button.textContent = 'Create list';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = input.value.trim();
      // Empty/whitespace-only name is a silent no-op, same trigger and
      // tone as S8's existing add-item precedent (resolved directly,
      // 2026-08-26 - the AC's "applies identically" clause imports the
      // whole rule, not just the no-error tone): trimmed, nothing created,
      // no error UI, input keeps whatever was typed.
      if (!name) {
        return;
      }
      var id = slugify(name);
      // A name whose slugified id collides with any existing list's id
      // (PO, custom, or weather-triggered) is also a silent no-op -
      // unique list ids/names is the desired UX here, unlike items within
      // a list (S8), where duplicate names are an accepted, legitimate
      // case. Deliberately uses the SAME slugify() scheme as PO lists,
      // not S8's independently-generated temp-id scheme.
      if (LISTS.some(function (l) { return l.id === id; })) {
        return;
      }

      // Exact call order confirmed load-bearing by the developer sanity
      // check: registration (picker option, list section) must happen
      // BEFORE setListVisible() is called, or it silently no-ops on both
      // (the `if (checkbox)`/`if (section)` guards inside it swallow a
      // missing registration rather than erroring).
      var newList = { id: id, name: name, items: [], custom: true };
      LISTS.push(newList);
      customLists.push({ id: id, name: name });
      saveCustomLists(customLists);

      ul.appendChild(buildListPickerOption(newList));

      var container = document.getElementById('lists');
      var section = buildListSection(newList);
      sectionsByListId[newList.id] = section;
      container.appendChild(section);

      setListVisible(newList.id, true); // auto-show the new list immediately, per the AC

      input.value = '';
    });

    form.appendChild(input);
    form.appendChild(button);
    return form;
  }

  // ---- S16: weather-based recommendations ---------------------------------
  // Destination persistence - own storage key, same pattern as every prior
  // decision (separate concerns, separate keys).

  function loadDestination() {
    try {
      return window.localStorage.getItem(DESTINATION_STORAGE_KEY) || '';
    } catch (e) {
      return '';
    }
  }

  function saveDestination(destination) {
    try {
      window.localStorage.setItem(DESTINATION_STORAGE_KEY, destination);
    } catch (e) {
      // Same fallback as other storage writes.
    }
  }

  // Single small abstraction (PO-mandated design constraint): this is the
  // ONLY function anything else in the app calls to get forecast data for a
  // destination. A future worldwide-provider swap (e.g. open-meteo.com), if
  // international support ever becomes relevant, stays localized to this
  // one function's internals - callers never see Nominatim/NWS specifically,
  // only "give me this destination's forecast periods, or null if it can't
  // be found." Reuses veather's proven pattern (OpenStreetMap Nominatim
  // geocoding + api.weather.gov forecast), both free/keyless.
  // S27 (developer sanity check, 2026-08-26): also captures the most recent
  // successful geocode's lat/lon into `lastGeocodedCoords` right here, at
  // the exact point this specific call resolves/rejects - deliberately NOT
  // one layer up in getForecastPeriodsForDestination()/runWeatherFetch(),
  // which preserves this function's own single-abstraction boundary (no
  // signature change, still the only thing anything else calls) and gets a
  // real scope question right: a downstream NWS forecast-fetch failure
  // (after a successful geocode) must NOT clear the link - the destination
  // itself was found fine, so there's still a valid page to cross-check
  // against, arguably more useful in that exact moment, not less. Only a
  // geocode-level "not found" or a geocode-level network/HTTP failure
  // clears it, matching S27's own literal "nothing geocoded yet... or the
  // last attempt failed" reading.
  function geocodeDestination(destination) {
    var url = 'https://nominatim.openstreetmap.org/search?q='
      + encodeURIComponent(destination) + '&countrycodes=us&format=json&limit=1';
    return fetch(url).then(function (response) {
      if (!response.ok) {
        throw new Error('geocoding request failed: ' + response.status);
      }
      return response.json();
    }).then(function (results) {
      if (!Array.isArray(results) || results.length === 0) {
        lastGeocodedCoords = null; // destination not found - not a network error
        updateForecastLink();
        return null;
      }
      lastGeocodedCoords = { lat: results[0].lat, lon: results[0].lon };
      updateForecastLink();
      return lastGeocodedCoords;
    }).catch(function (err) {
      lastGeocodedCoords = null;
      updateForecastLink();
      throw err; // preserve existing rejection propagation to runWeatherFetch's own .catch
    });
  }

  function fetchNwsForecastPeriods(lat, lon) {
    return fetch('https://api.weather.gov/points/' + lat + ',' + lon).then(function (response) {
      if (!response.ok) {
        throw new Error('NWS point lookup failed: ' + response.status);
      }
      return response.json();
    }).then(function (pointData) {
      var forecastUrl = pointData.properties && pointData.properties.forecast;
      if (!forecastUrl) {
        throw new Error('NWS point response missing a forecast URL');
      }
      return fetch(forecastUrl);
    }).then(function (response) {
      if (!response.ok) {
        throw new Error('NWS forecast request failed: ' + response.status);
      }
      return response.json();
    }).then(function (forecastData) {
      var periods = forecastData.properties && forecastData.properties.periods;
      return Array.isArray(periods) ? periods : [];
    });
  }

  function getForecastPeriodsForDestination(destination) {
    return geocodeDestination(destination).then(function (coords) {
      if (!coords) {
        return null;
      }
      return fetchNwsForecastPeriods(coords.lat, coords.lon);
    });
  }

  // Trigger classification - confirmed against real live api.weather.gov
  // payloads during the developer sanity check (not guessed): NWS forecast
  // periods have `shortForecast`/`detailedForecast` (text),
  // `probabilityOfPrecipitation.value` (numeric %, explicitly NOT the
  // trigger signal - verified it doesn't cleanly separate rain from
  // non-rain days), `temperature` (number), and `isDaytime` (boolean).

  function periodText(period) {
    return ((period.shortForecast || '') + ' ' + (period.detailedForecast || '')).toLowerCase();
  }

  // Rain/snow check every period regardless of `isDaytime` (developer's own
  // call, adopted non-blocking) - day and night precipitation both
  // reasonably answer "should I pack rain/snow gear."
  function hasRainyDay(periods) {
    return periods.some(function (period) { return /rain|shower/i.test(periodText(period)); });
  }

  function hasSnowDay(periods) {
    return periods.some(function (period) { return /snow|flurr|blizzard/i.test(periodText(period)); });
  }

  // Critical, required-not-optional detail (genuine load-bearing catch from
  // the developer sanity check): NWS periods alternate day/night, and a
  // night period's `temperature` is that night's LOW, not a day's high -
  // MUST filter to `isDaytime === true` specifically, or a mild day with a
  // cold overnight low could incorrectly trigger Cold (or vice versa).
  function hasColdDay(periods) {
    return periods.some(function (period) {
      return period.isDaytime === true && typeof period.temperature === 'number' && period.temperature <= 32;
    });
  }

  var WEATHER_LIST_NAMES = { rain: 'Rain', cold: 'Cold', snow: 'Snow' };

  // S26: new small reusable component - this app had no toast/snackbar
  // pattern before this story. Anchored in <header> (built once in init(),
  // NOT inside the Tools dropdown - see that call site's own comment),
  // so it stays visible regardless of Tools' open/closed state, same
  // visibility guarantee already established for the Tools button itself.
  // `position: fixed` (style.css) is the standard, expected implementation
  // for a transient, non-blocking, auto-dismissing affordance like this -
  // S17's "no position: fixed" rule was scoped specifically to the Tools
  // panel's own not-a-modal structural check, not a blanket app-wide ban.
  // Replace-not-queue on a second toast (simplest option, nothing asked for
  // multiple simultaneous toasts): restarts the dismiss timer and swaps the
  // message rather than appending a second element or a queue.
  function showToast(message) {
    if (!toastEl) {
      return;
    }
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastDismissTimer) {
      clearTimeout(toastDismissTimer);
    }
    toastDismissTimer = window.setTimeout(function () {
      toastEl.hidden = true;
      toastDismissTimer = null;
    }, 5000);
  }

  // Auto-show side of S26 (one list at a time - see applyWeatherTriggers
  // below for how results get combined into a single toast per fetch).
  // Auto-show mechanism itself is exactly S16's existing one-directional
  // nudge, unchanged: only ever calls setListVisible(..., true), never
  // `false`. **Real correctness bug caught and fixed here (developer
  // sanity check, before any code existed):** the AC's own "wasn't
  // visible, now is" check MUST happen before calling setListVisible, not
  // after - setListVisible is idempotent/unconditional exactly as before,
  // so gating the toast on it directly (rather than on the visibility
  // state *prior* to the call) would fire on every routine re-fetch that
  // reconfirms an already-auto-shown list, not just the first genuine
  // auto-show. Returns the list's display name if it was newly shown this
  // call, or null otherwise, so the caller can combine multiple names into
  // one toast rather than firing one per list.
  function maybeAutoShow(listId, relevant) {
    if (!relevant || weatherListProvenance[listId] === 'dismissed') {
      return null;
    }
    var wasVisible = isVisible(listId);
    setListVisible(listId, true);
    if (wasVisible) {
      // Routine re-fetch reconfirming an already-shown list - never a
      // toast (TC26.19's toast-spam fix). Provenance itself, though, is
      // NOT necessarily already known this session: `weatherListProvenance`
      // is session-only/in-memory (never persisted, same as S16's original
      // `dismissedWeatherLists`) while `visibleListIds` IS persisted - so
      // the single most common real case this matters for is a saved
      // destination re-fetching on a later page load (a fresh reload wipes
      // provenance but not visibility) - without re-establishing 'auto'
      // here, a previously-auto-shown list would silently become
      // permanently un-promptable the moment a session ends, defeating the
      // removal-prompt feature for its single most ordinary case. Only
      // writes when provenance is genuinely unknown (absent) - never
      // overwrites an existing 'auto'/'dismissed' value, so this is a
      // no-op on every *other* routine re-fetch within the same session.
      if (weatherListProvenance[listId] !== 'auto') {
        weatherListProvenance[listId] = 'auto';
      }
      return null;
    }
    weatherListProvenance[listId] = 'auto';
    return WEATHER_LIST_NAMES[listId];
  }

  // Removal-prompt side of S26: only ever considers a list this app itself
  // auto-showed (`weatherListProvenance[listId] === 'auto'`) - a list the
  // user checked themselves for their own reasons is never second-guessed,
  // regardless of what the current forecast says. Uses each list's raw
  // relevance (not the auto-show-eligible version - e.g. Cold/Snow
  // suppression only ever affects whether Cold gets auto-*shown*, never
  // whether an already-shown Cold still counts as weather-relevant for
  // removal purposes; a real cold day existing is still real, even where
  // Snow's list already covers it too).
  function maybeAskToRemove(listId, relevant, destination) {
    if (relevant || weatherListProvenance[listId] !== 'auto' || !isVisible(listId)) {
      return;
    }
    var key = listId + '::' + destination;
    if (removalPromptDeclined[key]) {
      return; // already asked and declined for this exact list+destination this session
    }
    var name = WEATHER_LIST_NAMES[listId];
    var accepted = window.confirm(
      'No ' + name.toLowerCase() + ' in the forecast for ' + destination + '. Remove ' + name + ' list?'
    );
    if (accepted) {
      setListVisible(listId, false);
      weatherListProvenance[listId] = 'dismissed'; // same effect a manual uncheck already gets - prevents an immediate re-show loop
    } else {
      removalPromptDeclined[key] = true;
    }
  }

  // Evaluates all three triggers, applies the auto-show nudge (with S26's
  // combined toast), and runs the removal-prompt check for anything this
  // app previously auto-showed whose trigger is no longer true. Order:
  // toast (if any) fires first, then any removal confirm(s) - `window.
  // confirm()` blocks synchronously, but nothing here depends on a
  // specific relative ordering beyond both eventually resolving correctly.
  function applyWeatherTriggers(periods, destination) {
    var rainRelevant = hasRainyDay(periods);
    var snowRelevant = hasSnowDay(periods);
    var coldRelevant = hasColdDay(periods);
    // Cold/Snow suppression (PO's own suggestion, S16): applies only to
    // Cold's own auto-*show* eligibility, never to its raw relevance used
    // by the removal check below.
    var coldAutoShowEligible = coldRelevant && !snowRelevant;

    var shownNames = [];
    [
      maybeAutoShow('rain', rainRelevant),
      maybeAutoShow('cold', coldAutoShowEligible),
      maybeAutoShow('snow', snowRelevant)
    ].forEach(function (name) {
      if (name) {
        shownNames.push(name);
      }
    });

    if (shownNames.length > 0) {
      var joined = shownNames.join(' and ');
      var plural = shownNames.length > 1 ? 'lists' : 'list';
      showToast(joined + ' in the forecast for ' + destination + ' — added ' + joined + ' ' + plural + '.');
    }

    maybeAskToRemove('rain', rainRelevant, destination);
    maybeAskToRemove('cold', coldRelevant, destination);
    maybeAskToRemove('snow', snowRelevant, destination);
  }

  // Runs the fetch + trigger evaluation for a destination. On failure
  // (network down, geocoding finds nothing, malformed response, etc.): no
  // auto-show fires, logged via `console.warn` (kept, not replaced) AND
  // now also a toast (S26) - the whole point of this story is fixing
  // "doesn't seem to do anything," and a silently-failing bad destination
  // would leave that exact complaint alive for a different trigger.
  // Deliberately NOT a toast for the ordinary "fetch succeeded, nothing
  // triggered" case (S26) - expected to be the most frequent outcome, and
  // a toast on every no-op fetch would become noise.
  function runWeatherFetch(destination) {
    if (!destination) {
      return;
    }
    getForecastPeriodsForDestination(destination).then(function (periods) {
      if (!periods) {
        console.warn('Weather fetch: no forecast data found for "' + destination + '".');
        showToast('Couldn’t find weather for "' + destination + '" — check the spelling?');
        return;
      }
      applyWeatherTriggers(periods, destination);
    }).catch(function (err) {
      console.warn('Weather fetch failed for "' + destination + '":', err);
      showToast('Couldn’t fetch weather for "' + destination + '" right now — try again later.');
    });
  }

  // S27: derives the retained <a>'s href/hidden from `lastGeocodedCoords`.
  // Called from geocodeDestination() itself (the one place that variable
  // ever changes) - absent whenever there's no current valid lat/lon
  // (nothing geocoded yet this session, or the last geocode attempt
  // failed), same "only show what you actually have" principle already
  // applied elsewhere in this app.
  function updateForecastLink() {
    if (!forecastLinkEl) {
      return;
    }
    if (lastGeocodedCoords) {
      forecastLinkEl.href = 'https://forecast.weather.gov/MapClick.php?lat='
        + lastGeocodedCoords.lat + '&lon=' + lastGeocodedCoords.lon;
      forecastLinkEl.hidden = false;
    } else {
      forecastLinkEl.hidden = true;
    }
  }

  // New "Location & weather" sub-section (S16) - builds out the slot S17
  // reserved for this story. Flat `<h2>`-only pattern, same as "Show/hide
  // lists"/"Reset options," since there's no per-item list to hide here,
  // just a text input. Fetch fires on the input's `change` event (blur/
  // Enter-commit semantics, resolved 2026-08-26: not per-keystroke, matches
  // every other control in the app and avoids hammering a rate-limited
  // keyless API on every character typed) - the value is trimmed before
  // persisting/fetching, mirroring S8's existing trim-on-commit precedent.
  function buildWeatherControls() {
    var div = document.createElement('div');
    div.className = 'weather-controls';

    var input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Destination (US city, state)…';
    input.value = loadDestination();
    input.addEventListener('change', function () {
      var destination = input.value.trim();
      input.value = destination;
      saveDestination(destination);
      runWeatherFetch(destination);
    });
    // Bug fix (2026-08-26, PO usability report): Enter did nothing - only
    // the native `change` event (fires on blur) was wired up. The
    // blur-triggered design itself is correct/intentional (matches the
    // locked AC, avoids a fetch-per-keystroke storm) - this just gives
    // Enter a second way to reach the exact same commit path, reusing the
    // `change` handler verbatim rather than duplicating its logic here.
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        input.blur();
      }
    });
    div.appendChild(input);

    // S27: link to the real NWS forecast page, so the destination can be
    // cross-checked against the original source. In-memory only, no new
    // persisted key (reflects only the current session's most recent
    // successful lookup - matches how everything else in this sub-section
    // already depends on a live fetch, not stored history). Starts hidden
    // - nothing geocoded yet on a fresh load.
    var link = document.createElement('a');
    link.className = 'forecast-link';
    link.textContent = 'View NWS forecast for this destination';
    link.target = '_blank';
    link.rel = 'noopener';
    link.hidden = true;
    forecastLinkEl = link;
    div.appendChild(link);

    return div;
  }

  // ---- S20: reset actions --------------------------------------------------

  // "Restore original items": clears `packing-deleted-items-v1` entries
  // only for items whose CURRENT source === 'po' (checked live against
  // `LISTS`, not a stored tag on the deleted-state entry itself - this
  // project's established "separate concerns, minimal special-casing"
  // pattern). Leaves checked-state, ignored-state, `packing-permanent-
  // items-v1`, and `packing-visible-lists-v1` completely untouched. Live-
  // updates in place immediately, no reload - the app's default "always
  // mutate live" precedent applies here same as everywhere else (ratified
  // directly: Factory Reset's reload approach below is a carve-out
  // specific to that action's own risk profile, not a pattern this one
  // follows too).
  function restoreOriginalItems() {
    LISTS.forEach(function (list) {
      list.items.forEach(function (item) {
        if (item.source === 'po' && isDeleted(list.id, item)) {
          setDeleted(list.id, item, false);
          updateRowHidden(list, item);
        }
      });
      updateListControlButton(list.id);
    });
    updateGlobalControlButton();
    refreshIgnoredPanel();
    refreshDeletedPanel();
  }

  // "Factory reset": wipes every piece of user customization back to the
  // pristine first-load state - clears `packing-state-v1`, `packing-
  // ignored-items-v1`, `packing-deleted-items-v1`, and `packing-permanent-
  // items-v1` entirely, and (decided directly, PO explicitly left this
  // open) also clears `packing-visible-lists-v1`, since "back to exactly
  // the pristine 3-list first-load state" read literally means all 3
  // lists visible (a missing key already defaults to all-visible per S5;
  // leaving a previously-hidden list still hidden would contradict this
  // action's own "exactly pristine" framing). Any current temp items are
  // discarded too, implicitly - see below.
  //
  // Deliberately reloads the page rather than rebuilding the DOM in place.
  // Developer sanity check (2026-08-26): `init()` only ever runs once today
  // and assumes an empty `#lists`/`<header>` - calling it again as-is would
  // duplicate every list section and the Tools panel, and even a careful
  // rebuild would need to explicitly reset every module-level DOM cache
  // (`sectionsByListId`, `itemRowsByListId`, `listControlButtons`,
  // `globalControlButton`, `ignoredPanelContent`/`ignoredPanelDetails`,
  // `deletedPanelContent`/`deletedPanelDetails`) first, or they'd keep
  // pointing at now-detached nodes - a quiet bug, not a visible one. A real
  // reload re-runs the exact same, already-proven load-time init path from
  // a clean JS context, so none of that new teardown code needs to exist
  // or be gotten right: `permanentItems`/`state`/`ignoredState`/
  // `deletedState`/`visibleListIds` all re-load from the now-cleared
  // storage keys (empty/default), `LISTS` is rebuilt from scratch with po
  // items only (permanent items never get re-pushed into `list.items` since
  // their storage key is empty), and any temp items simply never existed in
  // the new page load - no explicit in-memory splice needed. S2's list
  // collapse and S17's Tools open state aren't persisted today either way,
  // so resetting them to their defaults on reload is expected, not a
  // regression - a manual reload already produces the exact same effect.
  function factoryReset() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(IGNORED_STORAGE_KEY);
      window.localStorage.removeItem(DELETED_STORAGE_KEY);
      window.localStorage.removeItem(PERMANENT_ITEMS_KEY);
      window.localStorage.removeItem(VISIBLE_STORAGE_KEY);
      window.localStorage.removeItem(DESTINATION_STORAGE_KEY); // S16 amendment
      window.localStorage.removeItem(CUSTOM_LISTS_KEY); // S24 amendment - custom lists vanish from LISTS for free on the resulting reload
    } catch (e) {
      // localStorage unavailable - nothing was persisted in the first
      // place, but still reload below so this session's in-memory temp/
      // permanent items and checked/ignored/deleted state get cleared too.
    }
    window.location.reload();
  }

  // New "Reset options" sub-section (S20) inside S17's Tools panel - a
  // plain `<h2>Reset options</h2>` heading (no inner disclosure needed,
  // same flat pattern as "Show/hide lists": no per-item list to hide here)
  // plus two buttons. Both stay visible/enabled at all times regardless of
  // whether there's currently anything to reset - decided directly,
  // consistent with S7's existing zero-lists-displayed precedent (clicking
  // either in a no-op state just... does nothing, unchanged from today).
  // Both require a window.confirm() before executing (explicit PO ask);
  // cancelling leaves every relevant storage key byte-for-byte unchanged.
  function buildResetControls() {
    var div = document.createElement('div');
    div.className = 'reset-controls';

    var restoreBtn = document.createElement('button');
    restoreBtn.type = 'button';
    restoreBtn.textContent = 'Restore original items';
    restoreBtn.addEventListener('click', function () {
      if (!window.confirm('Restore all deleted original items? This won’t affect anything else.')) {
        return;
      }
      restoreOriginalItems();
    });
    div.appendChild(restoreBtn);

    var factoryBtn = document.createElement('button');
    factoryBtn.type = 'button';
    factoryBtn.textContent = 'Factory reset';
    factoryBtn.addEventListener('click', function () {
      if (!window.confirm('Factory reset: this will erase all checked, ignored, and deleted state and remove every item you’ve added or saved permanently. This cannot be undone. Continue?')) {
        return;
      }
      factoryReset();
    });
    div.appendChild(factoryBtn);

    return div;
  }

  // S17 (2026-08-26): "Tools" menu - a header-level dropdown, lives near
  // <h1> (see init() below, appended into <header>), gathering secondary/
  // settings-style features so the main packing-list UI stays clean. Reuses
  // the exact same <details>/<summary> open/close interaction already
  // established by S5's old standalone picker - not a new modal/overlay
  // pattern: no backdrop element is created, nothing traps focus or blocks
  // interaction with the rest of the page, and a native <details> is always
  // in normal document flow (never `position: fixed`), so the "not a
  // modal" structural check in the AC is satisfied by construction, not by
  // extra code. Structured as labeled sub-sections so S15/S16 have a
  // container to slot into later without re-architecting this one.
  function buildToolsPanel() {
    var details = document.createElement('details');
    details.className = 'tools-panel';
    // No `.open = true` - collapsed by default, same precedent as S5's old
    // picker and S11's ignored panel before this story.

    var summary = document.createElement('summary');
    summary.textContent = 'Tools';
    details.appendChild(summary);

    var content = document.createElement('div');
    content.className = 'tools-content';

    // Final sub-section order, decided directly by PO (relayed by main,
    // 2026-08-26): Show/hide lists, Location & weather, Ignored items,
    // Deleted items, Reset options.

    // Sub-section 1: "Show/hide lists" - needs an explicit heading since
    // its own <details>/<summary> wrapper was stripped above. `<h2>`, not
    // `<h3>` (tester's testability-review open item, resolved directly):
    // the only other heading level in the document is `<h1>Packing List
    // </h1>`, and S11's ignored-content already uses `<h3>` one level down
    // for its own internal per-list groupings (Clothes/Toiletries/
    // Electronics) - using `<h3>` here too would skip straight from `<h1>`
    // to `<h3>` with nothing at `<h2>`, and would sit at the same level as
    // content that's actually nested a layer deeper. `<h2>` keeps the
    // heading hierarchy consistent: h1 (page) > h2 (Tools sub-section) > h3
    // (per-list group inside "Ignored items"). "Ignored items" itself has
    // no plain heading element at its own h2-equivalent level - only a
    // `<summary>`, which isn't a heading - an accepted asymmetry from
    // relocating that sub-section's existing widget verbatim rather than
    // adding a redundant heading on top of it (see buildIgnoredPanel above).
    var listsSection = document.createElement('div');
    listsSection.className = 'tools-subsection';
    var listsHeading = document.createElement('h2');
    listsHeading.textContent = 'Show/hide lists';
    listsSection.appendChild(listsHeading);
    var listPickerUl = buildListPickerOptions();
    listsSection.appendChild(listPickerUl);
    // S24: "Create list" form lives directly below the checkbox picker, in
    // this same sub-section (not a new 6th one) - closes over the picker's
    // own <ul> so a newly-created list's checkbox appends into it directly.
    listsSection.appendChild(buildCreateListForm(listPickerUl));
    content.appendChild(listsSection);

    // Sub-section 2 (S16): "Location & weather" - builds out the slot S17
    // reserved for this story. Flat <h2>-only pattern, same as "Show/hide
    // lists"/"Reset options" - just a text input, no per-item list to hide.
    var weatherSection = document.createElement('div');
    weatherSection.className = 'tools-subsection';
    var weatherHeading = document.createElement('h2');
    weatherHeading.textContent = 'Location & weather';
    weatherSection.appendChild(weatherHeading);
    weatherSection.appendChild(buildWeatherControls());
    content.appendChild(weatherSection);

    // Sub-section 3: "Ignored items" - relocated verbatim (see
    // buildIgnoredPanel); its own <summary>Ignored items</summary> already
    // reads as this sub-section's label, so no separate <h3> is added on
    // top of it.
    var ignoredSection = document.createElement('div');
    ignoredSection.className = 'tools-subsection';
    ignoredSection.appendChild(buildIgnoredPanel());
    content.appendChild(ignoredSection);

    // Sub-section 4 (S19): "Deleted items" - same treatment as "Ignored
    // items" above, own <summary>/<details> intact, no separate heading.
    var deletedSection = document.createElement('div');
    deletedSection.className = 'tools-subsection';
    deletedSection.appendChild(buildDeletedPanel());
    content.appendChild(deletedSection);

    // Sub-section 5 (S20): "Reset options" - flat <h2>-only pattern, same
    // as "Show/hide lists," since there's no per-item list to hide here.
    var resetSection = document.createElement('div');
    resetSection.className = 'tools-subsection';
    var resetHeading = document.createElement('h2');
    resetHeading.textContent = 'Reset options';
    resetSection.appendChild(resetHeading);
    resetSection.appendChild(buildResetControls());
    content.appendChild(resetSection);

    details.appendChild(content);
    return details;
  }

  // S7 (2026-08-26 CR): single dynamic select-all/deselect-all control,
  // scoped to currently displayed lists only. Empty scope defaults to
  // "Select all" (see isScopeFullyChecked above).
  function buildGlobalControls() {
    var div = document.createElement('div');
    div.className = 'global-controls';

    var toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.textContent = labelFor(isScopeFullyChecked(visibleListIds));
    toggleBtn.addEventListener('click', function () {
      setAllChecked(visibleListIds.slice(), !isScopeFullyChecked(visibleListIds));
    });
    globalControlButton = toggleBtn;

    div.appendChild(toggleBtn);
    return div;
  }

  function init() {
    var container = document.getElementById('lists');
    var header = document.querySelector('header');

    var emptyState = document.createElement('p');
    emptyState.className = 'empty-state';
    emptyState.textContent = 'No lists selected — use the dropdown above to show a list.';
    emptyState.hidden = visibleListIds.length > 0;
    emptyStateEl = emptyState; // S16/S23 refactor: module-level setListVisible()/updateEmptyState() need this reference

    // S17: Tools lives in the header, near <h1>, not inside #lists - always
    // visible regardless of list collapse/visibility state, and structurally
    // independent of everything #lists holds. S16/S23 refactor: the picker's
    // checkboxes now call the shared, module-level setListVisible() directly
    // (see that function's own comment) instead of an inline closure here -
    // buildToolsPanel() needs no callback argument anymore.
    var toolsPanel = buildToolsPanel();
    if (header) {
      header.appendChild(toolsPanel);
    }

    // S26: toast lives in <header>, deliberately NOT inside the Tools
    // dropdown/toolsPanel above - a toast rendered inside a closed <details>
    // would be invisible whenever Tools is closed, defeating the point of
    // "visible confirmation." Built once here, hidden until showToast()
    // fires; module-level reference retained the same way emptyStateEl is.
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.hidden = true;
    toastEl = toast;
    if (header) {
      header.appendChild(toast);
    }

    container.appendChild(buildGlobalControls());
    container.appendChild(emptyState);

    LISTS.forEach(function (list) {
      var section = buildListSection(list);
      sectionsByListId[list.id] = section;
      container.appendChild(section);
    });

    // S11/S17/S19: ignored- and deleted-items panels now live inside the
    // Tools panel above (built by buildToolsPanel -> buildIgnoredPanel/
    // buildDeletedPanel); each still needs one initial refresh here to
    // populate its content and apply its auto-expand check against
    // whatever state was already loaded from storage.
    refreshIgnoredPanel();
    refreshDeletedPanel();

    // S16: fetch runs once on page load if a destination is already saved,
    // so a returning user gets auto-show without re-typing - no manual
    // "refresh" button required for MVP.
    var savedDestination = loadDestination();
    if (savedDestination) {
      runWeatherFetch(savedDestination);
    }
  }

  init();
})();
