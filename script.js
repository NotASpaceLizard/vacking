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
  function buildListPickerOptions(onVisibilityChange) {
    var ul = document.createElement('ul');
    ul.className = 'list-picker-options';

    LISTS.forEach(function (list) {
      var li = document.createElement('li');
      var label = document.createElement('label');

      var checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = isVisible(list.id);
      checkbox.addEventListener('change', function () {
        onVisibilityChange(list.id, checkbox.checked);
      });

      var span = document.createElement('span');
      span.textContent = list.name;

      label.appendChild(checkbox);
      label.appendChild(span);
      li.appendChild(label);
      ul.appendChild(li);
    });

    return ul;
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
  function buildToolsPanel(onVisibilityChange) {
    var details = document.createElement('details');
    details.className = 'tools-panel';
    // No `.open = true` - collapsed by default, same precedent as S5's old
    // picker and S11's ignored panel before this story.

    var summary = document.createElement('summary');
    summary.textContent = 'Tools';
    details.appendChild(summary);

    var content = document.createElement('div');
    content.className = 'tools-content';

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
    listsSection.appendChild(buildListPickerOptions(onVisibilityChange));
    content.appendChild(listsSection);

    // Sub-section 2: "Ignored items" - relocated verbatim (see
    // buildIgnoredPanel); its own <summary>Ignored items</summary> already
    // reads as this sub-section's label, so no separate <h3> is added on
    // top of it.
    var ignoredSection = document.createElement('div');
    ignoredSection.className = 'tools-subsection';
    ignoredSection.appendChild(buildIgnoredPanel());
    content.appendChild(ignoredSection);

    // Sub-section 3 (S19): "Deleted items" - same treatment as "Ignored
    // items" above, own <summary>/<details> intact, no separate heading.
    var deletedSection = document.createElement('div');
    deletedSection.className = 'tools-subsection';
    deletedSection.appendChild(buildDeletedPanel());
    content.appendChild(deletedSection);

    // Sub-section 4 (S20): "Reset options" - flat <h2>-only pattern, same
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

    function updateEmptyState() {
      emptyState.hidden = visibleListIds.length > 0;
    }

    // S17: Tools lives in the header, near <h1>, not inside #lists - always
    // visible regardless of list collapse/visibility state, and structurally
    // independent of everything #lists holds.
    var toolsPanel = buildToolsPanel(function (listId, visible) {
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
      updateEmptyState();
      // S7 (2026-08-26 CR): global control's scope is "currently displayed
      // lists" - showing/hiding a list can flip its label even though no
      // item's checked state changed. Per-list labels are unaffected by
      // visibility, so only the global one needs recomputing here.
      updateGlobalControlButton();
    });
    if (header) {
      header.appendChild(toolsPanel);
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
  }

  init();
})();
