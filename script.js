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
  var DELETED_LISTS_KEY = 'packing-deleted-lists-v1';
  var LIST_DELETE_SWEPT_KEY = 'packing-list-delete-swept-items-v1';
  var PURGED_ITEMS_KEY = 'packing-purged-items-v1';
  var TRIP_LENGTH_KEY = 'packing-trip-length-v1';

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
      // S22: `category` is a new list-level field, hardcoded only on
      // these 8 static/activity lists (parallel in spirit to
      // `weatherTriggered`/`custom`) - weather-triggered and custom lists
      // deliberately do NOT get a redundant field, their category is
      // derived from their existing flags instead (see `listCategory()`).
      category: 'essentials',
      // S15: 'underwear'/'socks' deliberately removed from this raw
      // literal - they're the two items flagged scalesWithTripLength:true,
      // generated as exactly ONE row each (not N), with a "(count)" label
      // recomputed on trip-length change, right after the slugify pass
      // below, not part of it. Every other item here stays fixed-quantity,
      // unaffected by trip length.
      items: [
        'shirts', 'workout shirts', 'pants',
        'regular shorts', 'workout shorts', 'hoodie', 'sunglasses',
        'normal shoes', 'workout shoes'
      ]
    },
    {
      id: 'toiletries',
      name: 'Toiletries',
      category: 'essentials',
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
      category: 'essentials',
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
      category: 'activity',
      items: [
        '10 essentials bag', 'hiking backpack', 'water bottles', 'binoculars',
        'binocular phone adapter', 'maps', 'guide book', 'body glide',
        'hiking shoes'
      ]
    },
    {
      id: 'beach',
      name: 'Beach',
      category: 'activity',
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
      category: 'activity',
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
      category: 'activity',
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
      category: 'activity',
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

  // ---- S15: trip-length-scaling items (CLOTHES' underwear/socks only) ---
  // Exclusively these two hardcoded PO items on this one list -
  // `scalesWithTripLength:true` is never settable through any add-item/
  // promote/custom-list-creation path (S8/S9/S24), regardless of an added
  // item's name; a temp/permanent item literally named "socks" on any list
  // never scales.
  //
  // REDRAFT, 2026-09-02 (stop-the-line PO change request, supersedes the
  // original N-individual-checkable-rows model): exactly ONE row per base
  // name at all times, regardless of trip length - id reverts to the plain
  // `slugify(baseName)` scheme every ordinary PO item already uses (no more
  // `-N` suffix), rendered label becomes `baseName + ' (' + tripLength +
  // ')'` (e.g. "underwear (7)"), recomputed via `updateScalingLabels()`
  // whenever `tripLength` changes - no DOM insertion/removal, no
  // `list.items` splice, no regenerated row ever. Every existing per-item
  // mechanism (ignore, delete, restore, purge, bulk controls) still applies
  // for free, by construction, exactly as it already does for any other
  // single-instance item - one row now just means the existing boolean
  // checked-flag covers the whole quantity, same all-or-nothing semantics
  // every other item already has (PO-resolved: no partial-pack counter).
  var SCALING_BASE_NAMES = ['underwear', 'socks'];

  function scalingItemId(baseName) {
    return slugify(baseName);
  }

  function scalingLabel(baseName) {
    return baseName + ' (' + tripLength + ')';
  }

  function buildScalingItem(baseName) {
    return {
      id: scalingItemId(baseName),
      name: scalingLabel(baseName),
      source: 'po',
      scalesWithTripLength: true,
      scalingBase: baseName
    };
  }

  function loadTripLength() {
    try {
      var raw = window.localStorage.getItem(TRIP_LENGTH_KEY);
      if (!raw) {
        return 7;
      }
      var parsed = parseInt(raw, 10);
      // Falls back to the default (7) for every invalid case - missing
      // key, non-numeric, non-positive/corrupted - same generalized-
      // across-every-branch treatment S16's own defaultVisibleListIds()
      // already applies, rather than only handling the literal missing-
      // key case.
      return (isFinite(parsed) && parsed >= 1) ? parsed : 7;
    } catch (e) {
      return 7;
    }
  }

  function saveTripLength(days) {
    try {
      window.localStorage.setItem(TRIP_LENGTH_KEY, String(days));
    } catch (e) {
      // Same fallback as other storage writes - works for this session
      // only.
    }
  }

  var tripLength = loadTripLength();

  // Inserted at the front of CLOTHES' items array (underwear row, then
  // socks row, then the fixed items) - mirrors the PO's original relative
  // order (underwear before socks before shirts). Exactly one row per base
  // name, created once here and never removed/regenerated - a trip-length
  // change only ever calls `updateScalingLabels()` below to relabel these
  // same two rows in place.
  (function () {
    var clothesList = LISTS.filter(function (l) { return l.id === 'clothes'; })[0];
    if (!clothesList) {
      return;
    }
    var scalingRows = SCALING_BASE_NAMES.map(function (baseName) {
      return buildScalingItem(baseName);
    });
    clothesList.items = scalingRows.concat(clothesList.items);
  })();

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

  // S34: `buildCreateListForm`'s own create-time handler already guards
  // against an id collision (`LISTS.some(l => l.id === id)`) before ever
  // pushing - this reload-time merge had no equivalent check, so a stored
  // entry whose id collides with a built-in list (or, seeded directly,
  // with an earlier entry in this same stored array) would silently
  // duplicate that id in LISTS, leaving both entries' sectionsByListId/
  // itemRowsByListId pointers pointing at whichever was built last.
  // Required shape: check-then-push PER ENTRY, inside this same loop (not
  // check-all-then-push-all) - each entry is checked against LISTS
  // including every entry already pushed earlier in this same pass, so
  // two custom entries that collide with each other (not a built-in) also
  // catch each other for free, with no separate logic. A skipped entry's
  // own stored data is left completely untouched (per main's ruling,
  // 2026-09-03) - only the in-memory LISTS.push is skipped, nothing is
  // migrated or dropped from packing-custom-lists-v1 itself.
  customLists.forEach(function (entry) {
    if (LISTS.some(function (l) { return l.id === entry.id; })) {
      return;
    }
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

  // ---- S30/S31: shared corrupted-object-shape guard -----------------------
  // `raw ? JSON.parse(raw) : {}` alone only guards a *missing* key - a
  // present-but-wrong-shaped value (JSON.parse("null") === null, or an
  // array, a number, a string) sails through untouched and crashes the
  // first read site downstream. Falls back to `{}` for anything that isn't
  // a real plain object, same generalized-defaulting principle S16's
  // `defaultVisibleListIds()`/S15's trip-length load already established
  // elsewhere in this codebase. One shared helper, not four independent
  // copies - used by loadState/loadIgnoredState/loadDeletedState (S30) and
  // loadPurgedState (S31), the only 4 loaders confirmed vulnerable (every
  // other loader already guards its own array-shaped fallback).
  function parseStoredObject(raw) {
    if (!raw) {
      return {};
    }
    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      return {};
    }
    return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
  }

  function loadState() {
    try {
      return parseStoredObject(window.localStorage.getItem(STORAGE_KEY));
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

  // S26 defect fix (2026-08-31, Tester's formal pass, TC26.12): weather list
  // *visibility* is persisted, but `weatherListProvenance` (below) is
  // session-only - so a list already visible from a PRIOR session's
  // auto-show starts this session with no provenance opinion at all. The
  // original fix (see maybeAutoShow's own comment) only re-arms 'auto' when
  // a fetch reconfirms the condition true; it does nothing when the first
  // fetch this session finds the condition false, which is the more common
  // real case (a returning user checking whether a weather list is still
  // relevant) - Tester's diagnostic (c:\tmp\pw-test\diag-tc26-12.js)
  // isolated exactly this: the re-arm code is unreachable whenever
  // `relevant` is false, since maybeAutoShow returns before ever reaching
  // it. Fix: snapshot, once here (before any fetch or user interaction this
  // session can run), which weatherTriggered lists were ALREADY visible.
  // Deliberately a fixed, one-time-at-load snapshot, not "is it visible
  // right now" - a list that only becomes visible via a manual check this
  // same session (TC26.7) is never in it, so this can't retroactively
  // second-guess a fresh manual check the way a live "is it visible" read
  // would.
  var initiallyVisibleWeatherLists = LISTS.filter(function (list) {
    return list.weatherTriggered && isVisible(list.id);
  }).map(function (list) { return list.id; });

  function updateEmptyState() {
    if (emptyStateEl) {
      emptyStateEl.hidden = visibleListIds.length > 0;
    }
  }

  // S23 (developer sanity check finding 1): "is everything currently
  // visible" computed data-first (`LISTS.filter/.every`), never a DOM/
  // checkbox snapshot - so a list created after Tools first rendered (S24)
  // is picked up by construction, same pattern S24's own sanity check
  // already confirmed safe elsewhere. Also excludes deleted lists (S28
  // cross-story point 1) - a deleted list's picker row isn't even reachable
  // to toggle, so it can't count toward "is everything visible" either way,
  // same exclusion principle already applied to ignored/deleted items at
  // the row level.
  function isEverythingVisible() {
    return LISTS.filter(function (list) { return !isListDeleted(list.id); })
      .every(function (list) { return isVisible(list.id); });
  }

  var listsBulkButton = null; // S23: the "Show/hide lists" sub-section's own Select/Deselect-all button

  function updateListsBulkButton() {
    if (listsBulkButton) {
      listsBulkButton.textContent = labelFor(isEverythingVisible());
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
  // S28: single authoritative place computing a list's own section/picker-
  // row hidden state - called from `setListVisible` (normal visibility
  // toggling) AND from `deleteList`/`restoreList` (the list-delete/list-
  // restore transition itself). A section is hidden if EITHER the list is
  // deleted OR it's simply not currently visible (S5); the picker `<li>` is
  // hidden ONLY if the list is deleted - a merely-invisible-but-not-deleted
  // list's picker row must stay reachable, since that row is how the user
  // toggles visibility in the first place.
  function updateListVisibilityDom(listId) {
    var section = sectionsByListId[listId];
    if (section) {
      section.hidden = isListDeleted(listId) || !isVisible(listId);
    }
    var row = listPickerRowsByListId[listId];
    if (row) {
      row.hidden = isListDeleted(listId);
    }
  }

  // S28 (developer sanity check finding 3b): a deleted list's visibility is
  // frozen/meaningless until restored - early no-op guard, same idempotent-
  // guard philosophy this function already applies to a redundant call on
  // an already-visible list. Blocks every caller uniformly (the picker
  // checkbox - itself hidden while deleted anyway, so unreachable in
  // practice - S16's weather auto-trigger, S24's create-list auto-show, any
  // future S23 bulk action) from resurrecting a deleted list's DOM section
  // through an unrelated path; only `restoreList` (S28) can undo a delete.
  function setListVisible(listId, visible) {
    if (isListDeleted(listId)) {
      return;
    }
    var idx = visibleListIds.indexOf(listId);
    if (visible && idx === -1) {
      visibleListIds.push(listId);
    } else if (!visible && idx !== -1) {
      visibleListIds.splice(idx, 1);
    }
    saveVisibleListIds(visibleListIds);

    // S28: delegates to the same shared helper `deleteList`/`restoreList`
    // use for their own section/picker-row hidden writes, so "what hidden
    // should be" is computed in exactly one place regardless of caller.
    updateListVisibilityDom(listId);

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
    // S23 (developer sanity check simplification): every path that changes
    // a list's visibility - the picker checkbox's own change handler, this
    // story's own bulk button, and S16's weather auto-show/removal-prompt -
    // already funnels through this one function. Recomputing the bulk
    // button's label HERE, unconditionally, satisfies all 3 of the AC's
    // named "event sources" for free, with no separate wiring needed at any
    // of those three call sites.
    updateListsBulkButton();
  }

  // S23: forces every NON-deleted list to `visible` in one action (deleted
  // lists are frozen/unreachable via the picker anyway - `setListVisible`'s
  // own early no-op guard would block them regardless, but skipping them
  // here too keeps this loop's intent explicit rather than relying on that
  // guard silently). Deliberately N calls to `setListVisible`, not a
  // batched single save - ratified directly (main, 2026-09-02): the redundant
  // per-list saves are cheap/synchronous/harmless, and batching would add
  // complexity to a function whose whole value is staying a simple,
  // unconditional, pure mechanical setter.
  function setAllListsVisible(visible) {
    LISTS.forEach(function (list) {
      if (isListDeleted(list.id)) {
        return;
      }
      // Resolved asymmetrically (main, 2026-08-26 - see QUESTIONS.md/
      // test-plans/S23-bulk-tools-controls.md TC23.6/TC23.7): bulk-deselect
      // must extend dismissal-tracking exactly like an individual uncheck's
      // own change handler does, so a later auto-trigger doesn't silently
      // re-add a list the user just bulk-cleared. Bulk-select does NOT get
      // the mirrored treatment - checking a weather list via this button is
      // consistent with what an auto-trigger would do anyway, so there's no
      // "fighting the user" conflict to guard against; a stale 'dismissed'
      // flag left behind on an already-checked box is behaviorally inert
      // either way (it only ever matters when deciding whether to
      // auto-check something currently unchecked).
      if (list.weatherTriggered && !visible) {
        markWeatherListDismissed(list.id);
      }
      setListVisible(list.id, visible);
    });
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
      return parseStoredObject(window.localStorage.getItem(IGNORED_STORAGE_KEY));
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
      return parseStoredObject(window.localStorage.getItem(DELETED_STORAGE_KEY));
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

  // ---- S28: whole-list delete/restore -------------------------------------
  // `packing-deleted-lists-v1` (array of list ids, parallel shape to
  // `packing-visible-lists-v1`) tracks which lists are currently deleted -
  // an independent, list-level concern, separate from every item-level
  // store above.

  function loadDeletedListIds() {
    try {
      var raw = window.localStorage.getItem(DELETED_LISTS_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveDeletedListIds(ids) {
    try {
      window.localStorage.setItem(DELETED_LISTS_KEY, JSON.stringify(ids));
    } catch (e) {
      // Same fallback as other storage writes.
    }
  }

  var deletedListIds = loadDeletedListIds();

  function isListDeleted(listId) {
    return deletedListIds.indexOf(listId) !== -1;
  }

  // `packing-list-delete-swept-items-v1` (shape `{listId: [itemId, ...]}`) -
  // snapshotted at list-delete time: records exactly which items were NOT
  // yet individually deleted right before the list-delete swept them in, so
  // restoring the list can bring back only what IT deleted, not an item
  // that was already independently deleted beforehand (S18/S19's own
  // "restore returns to exactly prior state" guarantee, applied one level
  // up - ratified directly by main, not the alternative blanket-restore
  // reading).

  function loadListDeleteSweptItems() {
    try {
      var raw = window.localStorage.getItem(LIST_DELETE_SWEPT_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveListDeleteSweptItems(swept) {
    try {
      window.localStorage.setItem(LIST_DELETE_SWEPT_KEY, JSON.stringify(swept));
    } catch (e) {
      // Same fallback as other storage writes.
    }
  }

  var listDeleteSweptItems = loadListDeleteSweptItems();

  // Developer sanity check finding (2): a row's `hidden` attribute was
  // being computed identically but separately in two places
  // (`updateRowHidden` and `createItemRow`'s own initial value) even before
  // this story - adding a third clause (list-deleted) made that drift risk
  // concrete enough to finally collapse into one authoritative function,
  // same extraction discipline already applied to `setListVisible` (S16)
  // and `buildListPickerOption` (S24). Every ignore/unignore/delete/restore
  // site, and `createItemRow`'s initial render, all call this one function
  // now - never duplicate the boolean expression again.
  function isRowHidden(listId, item) {
    return isIgnored(listId, item) || isDeleted(listId, item) || isListDeleted(listId);
  }

  // ---- S29: permanently purge a deleted item -------------------------------
  // `packing-purged-items-v1` (shape `{listId:{itemId:true}}`, parallel to
  // `packing-deleted-items-v1`) layers on TOP of existing deleted-state -
  // purging never touches the item's own deleted flag, its permanent-item
  // entry (if any), or its checked/ignored state. The Deleted Items panel's
  // render filter is the only thing that changes ("deleted AND NOT purged");
  // everything else about the item is untouched, matching the PO's verbatim
  // confirmation text's promise. Same item-object-taking, source-branching
  // shape as isIgnored/isDeleted/isChecked for consistency, even though a
  // temp item can never actually reach this in practice (confirmed directly
  // against `refreshDeletedPanel`'s own filter during the sanity check -
  // temp deletes are always spliced outright, never enter deleted-state at
  // all, so nothing ever surfaces one here to purge).

  function loadPurgedState() {
    try {
      return parseStoredObject(window.localStorage.getItem(PURGED_ITEMS_KEY));
    } catch (e) {
      return {};
    }
  }

  function savePurgedState(purgedState) {
    try {
      window.localStorage.setItem(PURGED_ITEMS_KEY, JSON.stringify(purgedState));
    } catch (e) {
      // Same fallback as other storage writes.
    }
  }

  var purgedState = loadPurgedState();

  function isPurged(listId, item) {
    if (item.source === 'temp') {
      return !!item.purged;
    }
    return !!(purgedState[listId] && purgedState[listId][item.id]);
  }

  function setPurged(listId, item, purged) {
    if (item.source === 'temp') {
      item.purged = purged;
      return;
    }
    if (!purgedState[listId]) {
      purgedState[listId] = {};
    }
    purgedState[listId][item.id] = purged;
    savePurgedState(purgedState);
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
  // S28 (developer sanity check finding 3a): `visibilityCheckboxesByListId`
  // only ever retained the checkbox itself, never its wrapping `<li>` row -
  // hiding just the checkbox while leaving its label/name text visible
  // would produce a visually broken half-hidden picker row for a deleted
  // list. Parallel map, populated at the same build time, for the whole row.
  var listPickerRowsByListId = {}; // listId -> the picker's whole <li> row for it
  // S22: the "Custom lists" category group's own <ul> (or null if it
  // hasn't been built yet - zero custom lists ever created). Retained so
  // `getOrCreateCustomListsGroupUl()` never needs to DOM-query for it -
  // set once, either during the initial `buildListPickerOptions()` build
  // (if at least one custom list already exists on load) or lazily by
  // that same function the first time a custom list is ever created.
  var customListsGroupUl = null;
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

  // S28 (5th AC item, elevated by Tester's testability review + main): the
  // picker checkbox's own `change` handler is today the ONLY place that
  // writes 'dismissed'/clears `weatherListProvenance` on a real user
  // action - list-delete/list-restore are different code paths entirely,
  // and nothing guarantees they'd stay in sync with the checkbox's own
  // inline logic if each just duplicated it. Extracted into these two tiny
  // shared functions so the picker checkbox handler, `deleteList`, and
  // `restoreList` all call the same one, never a second, independently-
  // maintained copy that can drift.
  function markWeatherListDismissed(listId) {
    weatherListProvenance[listId] = 'dismissed';
  }

  function clearWeatherListProvenance(listId) {
    delete weatherListProvenance[listId];
  }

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
  // S33: incremented once per runWeatherFetch() call, at that call's own
  // entry - the single generation id both the link-write (inside
  // geocodeDestination) and the trigger-evaluation call (inside
  // runWeatherFetch's own .then()) check against before applying any
  // externally-visible side effect, so a stale (superseded) response can
  // never land on top of an already-applied fresher one.
  var weatherFetchGeneration = 0;

  // S18/S19 fix (developer sanity check, 2026-08-26, folded into BACKLOG.md
  // as a binding requirement): a row can now be hidden for two independent
  // reasons at once (ignored, deleted). Every mutating handler (ignore,
  // unignore, delete, restore, both S20 reset actions) must derive
  // `hidden` from BOTH rather than hardcoding true/false, or restoring one
  // reason would incorrectly reveal a row still hidden by the other -
  // e.g. restoring a deleted-but-still-ignored item must NOT unhide it in
  // the main list (S19's AC: it should reappear in the Ignored panel, not
  // the main list). Single shared helper so every call site stays correct
  // by construction instead of each one re-deriving the same logic. S28:
  // now delegates to `isRowHidden` (see its own definition above) rather
  // than re-deriving the boolean itself, since there's now a third clause
  // (list-deleted) to keep in sync everywhere.
  function updateRowHidden(list, item) {
    var row = (itemRowsByListId[list.id] || {})[item.id];
    if (row) {
      row.hidden = isRowHidden(list.id, item);
    }
  }

  // ---- S15: trip-length auto-quantity (relabel CLOTHES' two scaling rows) -
  // REDRAFT, 2026-09-02: exactly one row per base name exists from init()
  // onward and is never removed/regenerated (see the injection block above)
  // - a trip-length change is purely a label update, no DOM insertion/
  // removal, no `list.items` splice. Rewrites `item.name` directly (so any
  // future consumer reading the underlying data, not just what's currently
  // painted, sees the new value) and the existing row's own `.item-name`
  // span text - same DOM node throughout, never destroyed/recreated.
  //
  // Required to end with the same four calls the original (superseded)
  // grow/shrink implementation already made, for the same reason: an
  // already-open Ignored/Deleted panel must live-update its own rendered
  // text immediately, not stay stale until an unrelated action happens to
  // refresh it (testability review finding, 2026-09-03, folded into this
  // story's AC). `updateListControlButton`/`updateGlobalControlButton` are
  // harmless no-ops under this model (a label-only change can never flip
  // `isListFullyChecked`/`isScopeFullyChecked`, since both read `isChecked`
  // only, never `item.name`) - kept for parity/cheap-insurance rather than
  // proving their removal is safe.
  function updateScalingLabels() {
    var clothesList = LISTS.filter(function (l) { return l.id === 'clothes'; })[0];
    if (!clothesList) {
      return;
    }
    var rows = itemRowsByListId['clothes'] || {};
    SCALING_BASE_NAMES.forEach(function (baseName) {
      var id = scalingItemId(baseName);
      var item = null;
      for (var i = 0; i < clothesList.items.length; i++) {
        if (clothesList.items[i].id === id) {
          item = clothesList.items[i];
          break;
        }
      }
      if (!item) {
        return;
      }
      item.name = scalingLabel(baseName);
      var row = rows[id];
      if (row) {
        var span = row.querySelector('.item-name');
        if (span) {
          span.textContent = item.name;
        }
      }
    });

    updateListControlButton('clothes');
    updateGlobalControlButton();
    refreshIgnoredPanel();
    refreshDeletedPanel();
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

  // S10/S18/S28: ignored, deleted, OR list-deleted items are excluded from
  // "is this list/scope fully checked" - they don't count either way, so
  // none can block a control from reaching "Deselect all", and none can
  // itself get force-toggled by a bulk action (see setAllChecked below).
  // Delegates to the same `isRowHidden` every row's own hidden state uses,
  // so this can never drift out of sync with what's actually on screen.
  function isListFullyChecked(listId) {
    var list = LISTS.filter(function (l) { return l.id === listId; })[0];
    if (!list) {
      return false;
    }
    var anyItems = false;
    for (var i = 0; i < list.items.length; i++) {
      var item = list.items[i];
      if (isRowHidden(listId, item)) {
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
  // ignored/deleted/list-deleted) intentionally returns false, i.e. defaults
  // to a "Select all" label - approved resolution for the vacuous-true edge
  // case.
  function isScopeFullyChecked(listIds) {
    var anyItems = false;
    for (var i = 0; i < listIds.length; i++) {
      var list = LISTS.filter(function (l) { return l.id === listIds[i]; })[0];
      if (!list) {
        continue;
      }
      for (var j = 0; j < list.items.length; j++) {
        var item = list.items[j];
        if (isRowHidden(listIds[i], item)) {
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

  // S10/S18/S28: bulk actions skip ignored, deleted, OR list-deleted items
  // entirely - none can be forced to a state by "Select all"/"Deselect
  // all". Same `isRowHidden` delegation as isListFullyChecked/
  // isScopeFullyChecked above.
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
        if (isRowHidden(listId, item)) {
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

  // S23: "Unignore all" - clears every currently-ignored item's flag in one
  // action, across every list, every source shown in the panel today
  // (po/permanent via `ignoredState`, AND temp via `item.ignored` - handled
  // for free since `setIgnored` already branches on source internally, no
  // new branching needed here). Iterates using the EXACT SAME filter
  // `refreshIgnoredPanel()` itself renders with (developer sanity check
  // finding 3, required/load-bearing) - a raw `isIgnored` check would
  // incorrectly clear the flag on a dual-state item currently showing only
  // in the Deleted panel, unignoring something the user never saw as
  // "ignored" from the panel they clicked this button in. Calls
  // `updateRowHidden()` per affected item (finding 4), not just the flag -
  // every existing per-item Unignore handler already does this to actually
  // reveal the row. One combined UI update at the end (both panels, every
  // affected list's label, and the global label) rather than a refresh
  // cycle per item.
  function unignoreAll() {
    var affectedListIds = {};
    LISTS.forEach(function (list) {
      list.items.forEach(function (item) {
        if (isIgnored(list.id, item) && !isDeleted(list.id, item)) {
          setIgnored(list.id, item, false);
          updateRowHidden(list, item);
          affectedListIds[list.id] = true;
        }
      });
    });
    Object.keys(affectedListIds).forEach(function (listId) {
      updateListControlButton(listId);
    });
    updateGlobalControlButton();
    refreshIgnoredPanel();
    refreshDeletedPanel();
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

    // S23 (developer sanity check finding 2, required/load-bearing): built
    // once as a SIBLING of `ignoredPanelContent`, never placed inside it -
    // that div gets `textContent = ''` and a full rebuild on every
    // `refreshIgnoredPanel()` call, so a button placed literally inside it
    // would work once and then vanish the first time anything else
    // refreshes this panel. Positioned before the grouped per-list entries
    // (mirrors S7's own global-control placement above its scope);
    // rendered unconditionally, even when the panel's own empty-state
    // message is showing (same "always visible/enabled" precedent as
    // S7/S20). No `window.confirm()` - non-destructive/reversible, same
    // class as the individual "Unignore" button it batches.
    var unignoreAllBtn = document.createElement('button');
    unignoreAllBtn.type = 'button';
    unignoreAllBtn.className = 'bulk-action-btn';
    unignoreAllBtn.textContent = 'Unignore all';
    unignoreAllBtn.addEventListener('click', function () {
      unignoreAll();
    });
    details.appendChild(unignoreAllBtn);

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
      // S29: also excludes purged items - render filter is "deleted AND
      // NOT purged," not just "deleted."
      var deletedItems = list.items.filter(function (item) {
        return isDeleted(list.id, item) && !isPurged(list.id, item);
      });
      var listDeletedFlag = isListDeleted(list.id);
      // S28: a list deleted with zero individually-deleted items (e.g.
      // every item was swept in fresh, or the list has none at all) still
      // needs a reachable "Restore list" control - grouping trigger is "has
      // >=1 deleted item OR the list itself is deleted," not item-count-
      // driven alone.
      if (deletedItems.length === 0 && !listDeletedFlag) {
        return;
      }
      anyDeleted = true;

      var group = document.createElement('div');
      group.className = 'deleted-group';

      var heading = document.createElement('h3');
      heading.textContent = list.name;
      group.appendChild(heading);

      // S28: "Restore list" lives next to the list-name heading itself -
      // one click restores everything the list-delete swept in.
      if (listDeletedFlag) {
        var restoreListBtn = document.createElement('button');
        restoreListBtn.type = 'button';
        restoreListBtn.className = 'item-action';
        restoreListBtn.textContent = 'Restore list';
        restoreListBtn.addEventListener('click', function () {
          restoreList(list);
        });
        heading.appendChild(restoreListBtn);
      }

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
          // S28: this item is no longer implicitly tied to any list-
          // delete's own sweep, having just been independently restored -
          // remove it from the swept-set if present, so a later list-
          // restore doesn't re-touch it.
          removeFromListDeleteSweptSet(list.id, item.id);
          // Derived, not hardcoded: if this item is still ignored
          // underneath, it must reappear in the Ignored panel, not the main
          // list - updateRowHidden computes isRowHidden fresh rather than
          // assuming "restore" always means "reveal."
          updateRowHidden(list, item);
          updateListControlButton(list.id);
          updateGlobalControlButton();
          refreshIgnoredPanel();
          refreshDeletedPanel();
        });
        li.appendChild(restoreBtn);

        // S29: "Delete permanently" - confirm-gated. Sets the purge flag
        // only; the underlying deleted-state entry, and (for a permanent
        // item) its packing-permanent-items-v1 entry, both stay untouched.
        // S32: the PO's original verbatim text only holds for source:'po'
        // items - `restoreOriginalItems()` only ever clears the flag for
        // `item.source === 'po'` (a custom list can never contain a
        // source:'po' item, so this single check already covers "or any
        // custom-list item" too, no separate branch needed). Everything
        // else gets a corrected, non-overpromising string - PO signed off
        // on both strings as-is, 2026-09-03.
        var purgeBtn = document.createElement('button');
        purgeBtn.type = 'button';
        purgeBtn.className = 'item-action';
        purgeBtn.textContent = 'Delete permanently';
        purgeBtn.addEventListener('click', function () {
          var confirmText = item.source === 'po'
            ? 'This will permanently delete the item. This can only be undone using one of the reset options below.'
            : 'This will permanently delete the item, with no way to get it back — not even Factory Reset.';
          if (!window.confirm(confirmText)) {
            return;
          }
          setPurged(list.id, item, true);
          refreshDeletedPanel();
        });
        li.appendChild(purgeBtn);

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

  // S23: "Restore all" - clears every currently-deleted item's flag in one
  // action, across every list - po/permanent sources only (temp items are
  // never tracked in `packing-deleted-items-v1` at all per S18, so none can
  // ever appear here; no source-branching nuance needed, simpler than
  // "Unignore all"). Strictly broader than S20's "Restore original items"
  // (which only restores currently-`source:'po'` items) - this restores
  // every deleted item regardless of current source. Iterates using the
  // EXACT SAME filter `refreshDeletedPanel()` itself renders with -
  // "deleted AND NOT purged" (S29's own cross-story narrowing: a purged
  // item isn't visible in the panel anymore, so a bulk action scoped to
  // "every currently-deleted item shown in that panel" shouldn't silently
  // resurrect something deliberately hidden from view - same reasoning
  // already used for this action's own temp-item exclusion). Deliberately
  // NOT extended to restore whole deleted lists (S28's own cross-story
  // point 3) - stays scoped to individual item-level entries exactly as
  // before; an item this restores that stays display-suppressed by its
  // still-deleted list is expected, not a bug, exactly like an ignored
  // item inside a hidden list today. Also clears each restored item's own
  // swept-set entry if present (same as the individual per-item Restore
  // button already does) - it's no longer implicitly tied to any future
  // list-restore's own sweep-back logic, having been independently
  // restored here.
  function restoreAll() {
    var affectedListIds = {};
    LISTS.forEach(function (list) {
      list.items.forEach(function (item) {
        if (isDeleted(list.id, item) && !isPurged(list.id, item)) {
          setDeleted(list.id, item, false);
          removeFromListDeleteSweptSet(list.id, item.id);
          updateRowHidden(list, item);
          affectedListIds[list.id] = true;
        }
      });
    });
    Object.keys(affectedListIds).forEach(function (listId) {
      updateListControlButton(listId);
    });
    updateGlobalControlButton();
    refreshIgnoredPanel();
    refreshDeletedPanel();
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

    // S23: same "built once as a sibling, never inside the content div"
    // treatment as "Unignore all" above, for the identical reason -
    // `deletedPanelContent` gets wiped and rebuilt on every
    // `refreshDeletedPanel()` call. Positioned before the grouped per-list
    // entries; rendered unconditionally even when empty; no
    // `window.confirm()`.
    var restoreAllBtn = document.createElement('button');
    restoreAllBtn.type = 'button';
    restoreAllBtn.className = 'bulk-action-btn';
    restoreAllBtn.textContent = 'Restore all';
    restoreAllBtn.addEventListener('click', function () {
      restoreAll();
    });
    details.appendChild(restoreAllBtn);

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

  // S28: shared list-delete logic. Every PO/permanent item gets deleted via
  // S18's own setDeleted(listId, item, true) verbatim, called once per item
  // - not new item-level logic, list-delete is just "run S18's own per-item
  // delete against every item in this list." Every temp item is removed
  // outright via the existing deleteItem() temp branch (S18's own "never
  // written to any storage key" guarantee, applied list-wide). Snapshots
  // exactly which PO/permanent items were NOT already deleted right before
  // this sweep into `packing-list-delete-swept-items-v1`, so restoreList()
  // below can bring back only what THIS delete swept in - an item
  // independently deleted before the list-delete ran stays deleted (main's
  // ratified narrow-restore reading, not the blanket alternative).
  function deleteList(list) {
    var sweptIds = [];
    // Iterate a copy - the temp branch below (via deleteItem) mutates
    // list.items in place.
    list.items.slice().forEach(function (item) {
      if (item.source === 'temp') {
        deleteItem(list, item);
        return;
      }
      if (!isDeleted(list.id, item)) {
        sweptIds.push(item.id);
      }
      setDeleted(list.id, item, true);
      updateRowHidden(list, item);
    });

    if (sweptIds.length > 0) {
      listDeleteSweptItems[list.id] = sweptIds;
      saveListDeleteSweptItems(listDeleteSweptItems);
    }

    if (deletedListIds.indexOf(list.id) === -1) {
      deletedListIds.push(list.id);
      saveDeletedListIds(deletedListIds);
    }

    updateListVisibilityDom(list.id);

    // Same "stop fighting the user" signal an individual uncheck already
    // sends (S26) - deleting a weather-triggered list is at least as
    // strong. Calls the same shared function the picker checkbox's own
    // change handler calls, not a second copy of the same assignment.
    if (list.weatherTriggered) {
      markWeatherListDismissed(list.id);
    }

    updateListControlButton(list.id);
    updateGlobalControlButton();
    refreshIgnoredPanel();
    refreshDeletedPanel();
  }

  // S28: removes one item id from a list's swept-set, if present - used
  // when that item is independently restored (S19's existing per-item
  // Restore button) while its list is still deleted, so it's no longer
  // implicitly tied to a future list-restore's own sweep-back logic.
  function removeFromListDeleteSweptSet(listId, itemId) {
    var ids = listDeleteSweptItems[listId];
    if (!ids) {
      return;
    }
    var idx = ids.indexOf(itemId);
    if (idx === -1) {
      return;
    }
    ids.splice(idx, 1);
    if (ids.length === 0) {
      delete listDeleteSweptItems[listId];
    }
    saveListDeleteSweptItems(listDeleteSweptItems);
  }

  // S28: restores exactly what THIS list-delete swept in, via the snapshot
  // above - never an item that was already independently deleted before the
  // list-delete ran (main's ratified narrow-restore reading, not the
  // blanket "undelete everything in this list" alternative).
  //
  // S15 fix (2026-09-02, found via S15's own self-verification, not
  // anticipated by either story's original AC): the swept-set only ever
  // records items that existed AT THE MOMENT this list was deleted - S15's
  // trip-length grow is the first mechanism able to add brand-new items to
  // a list WHILE it's still list-deleted (S8's own add-item form is
  // physically unreachable while a list's section is hidden, so this case
  // never existed before S15). Those new items' own `isDeleted` flag is
  // correctly false (never swept), but their row's `hidden` attribute was
  // set true at creation time via `isListDeleted` - and the original
  // version of this function only ever called `updateRowHidden` for
  // *swept* items, never recomputing it for anything added afterward, so a
  // grown row stayed incorrectly hidden forever after a restore. Fixed:
  // recompute `hidden` for EVERY current item in the list, not just the
  // swept ones - safe regardless, since `isRowHidden` already correctly
  // keeps a still-individually-deleted (non-swept) item hidden on its own
  // merits; only the swept-vs-not distinction below (which items' own
  // `isDeleted` flag actually flips to false) still needs scoping.
  function restoreList(list) {
    var idx = deletedListIds.indexOf(list.id);
    if (idx !== -1) {
      deletedListIds.splice(idx, 1);
      saveDeletedListIds(deletedListIds);
    }

    var sweptIds = listDeleteSweptItems[list.id] || [];
    sweptIds.forEach(function (itemId) {
      var item = list.items.filter(function (i) { return i.id === itemId; })[0];
      if (item) {
        setDeleted(list.id, item, false);
      }
    });
    delete listDeleteSweptItems[list.id];
    saveListDeleteSweptItems(listDeleteSweptItems);

    list.items.forEach(function (item) {
      updateRowHidden(list, item);
    });

    updateListVisibilityDom(list.id);

    // 5th AC item (escalated by Tester's testability review + main,
    // 2026-09-02): must call the exact same shared provenance-clearing
    // logic the picker checkbox's manual re-check already calls, not risk
    // a second, independently-maintained copy that can drift out of sync.
    if (list.weatherTriggered) {
      clearWeatherListProvenance(list.id);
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
    // S10/S18/S28: starts hidden if ignored, deleted, OR its list is
    // deleted (e.g. a reloaded po/permanent item that was already deleted,
    // or whose whole list was deleted, last session). Uses the same
    // `isRowHidden` helper updateRowHidden() delegates to, computed
    // directly here rather than via updateRowHidden() itself, since this
    // row isn't registered in itemRowsByListId yet at this point in
    // construction - but the boolean expression itself is never
    // duplicated, only this early call site.
    li.hidden = isRowHidden(list.id, item);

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
      // S28: was a hardcoded `li.hidden = true` - now delegates to the
      // shared helper too (same result today, but stays correct by
      // construction rather than by coincidence if a future clause changes
      // this computation again).
      updateRowHidden(list, item);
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
    // S28: OR isListDeleted so a list already deleted last session renders
    // hidden immediately on reload, not just after some later mutation -
    // same OR-condition updateListVisibilityDom uses for every later call.
    details.hidden = isListDeleted(list.id) || !isVisible(list.id);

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
  // S25: rename a custom list. `id` is frozen for the list's entire
  // lifetime (assigned once at creation, per S24's slugify(name)-at-
  // creation scheme) and NEVER regenerated here - only `.name` ever
  // changes, both on the in-memory `LISTS` entry and its matching
  // `packing-custom-lists-v1` record. Deliberately not
  // `id = slugify(newName)` on every rename - see this story's own AC for
  // the full migration-surface reasoning (would require touching every
  // id-keyed storage key/map this codebase has accumulated, on every
  // single rename, for a routine/repeatable action - zero migration
  // surface and zero orphaning risk by construction if `id` simply never
  // changes). Mutates in place, never rebuilds - this app's standing
  // precedent since S2: the main section's own heading text updates, and
  // (required, easy to miss) both `refreshIgnoredPanel()`/
  // `refreshDeletedPanel()` fire even though neither's underlying ignored/
  // deleted data changed, purely so any of this list's entries currently
  // shown in either panel (grouped by list name) don't display a stale
  // name until some unrelated future refresh happens to fix it. The
  // picker row's own name `<span>` is updated at the call site instead
  // (it already has that reference in scope there), not here.
  function renameCustomList(list, newName) {
    list.name = newName;
    var entry = customLists.filter(function (e) { return e.id === list.id; })[0];
    if (entry) {
      entry.name = newName;
      saveCustomLists(customLists);
    }

    var section = sectionsByListId[list.id];
    if (section) {
      var summary = section.querySelector('summary');
      if (summary) {
        summary.textContent = newName;
      }
    }

    refreshIgnoredPanel();
    refreshDeletedPanel();
  }

  function buildListPickerOption(list) {
    var li = document.createElement('li');
    // S28 (developer sanity check finding 3a): retained so list-delete/
    // list-restore can hide/show the WHOLE row, not just the checkbox
    // inside it (see listPickerRowsByListId's own declaration above). S25:
    // this same hide-the-whole-row mechanism is why a deleted custom
    // list's "Rename" control is unreachable until restored, for free -
    // no extra code needed there.
    listPickerRowsByListId[list.id] = li;
    // Reflects a list already deleted from a prior session immediately on
    // reload, same reasoning as buildListSection's own initial hidden line.
    li.hidden = isListDeleted(list.id);

    var label = document.createElement('label');

    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = isVisible(list.id);
    checkbox.addEventListener('change', function () {
      // S16/S26/S28: a real user interaction with a weatherTriggered list's
      // own checkbox - track dismissal/re-acceptance so a future
      // auto-trigger (and S26's removal-prompt) respects it (see
      // weatherListProvenance above). Clearing fires on either direction,
      // check or uncheck, not just re-check - a list the user manually
      // touches at all is fully user-owned from that point, not left in
      // an ambiguous state that could still trigger a future removal
      // prompt or a suppressed auto-trigger. Calls the same two shared
      // functions `deleteList`/`restoreList` below also call (S28's 5th AC
      // item) - this used to inline the same two lines directly, which
      // would have left three independently-maintained copies of the same
      // logic instead of one.
      if (list.weatherTriggered) {
        if (checkbox.checked) {
          clearWeatherListProvenance(list.id);
        } else {
          markWeatherListDismissed(list.id);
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

    // S28: list-level "Delete" button, visually matching S18's existing
    // per-item Delete button (same `.item-action` class) - keeps list-
    // lifecycle actions (create via S24, delete via this story) colocated
    // with list-visibility management, rather than scattering them between
    // the main-list-section area and Tools. Built (but not yet appended)
    // here so S25's "Rename" control, if this list has one, can be
    // inserted before it in DOM order (checkbox, name, Rename, Delete).
    var deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'item-action';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', function () {
      // S36: whole-list delete's own confirm gate - one click here can hide
      // an entire list's worth of items at once (materially bigger blast
      // radius than S18's individual-item delete, which stays confirm-free
      // on purpose), and this button sits immediately next to the same
      // list's own visibility checkbox, a real misclick risk. Gate lives in
      // this click handler, wrapping the call - same structure S20's/S29's
      // own confirm gates already use - deleteList() itself stays a plain,
      // synchronous, confirm-free function. Names the specific list and the
      // recovery path so the dialog doesn't read as more alarming than the
      // actual (fully recoverable via "Restore list") stakes warrant. PO
      // signed off on this exact wording as-is, 2026-09-03.
      if (!window.confirm('Delete the entire \'' + list.name + '\' list and all its items? You can restore it later from the Deleted Items panel.')) {
        return;
      }
      deleteList(list);
    });

    // S25: "Rename" only ever appears on a custom-list row - PO/activity/
    // weather-triggered names are fixed content, not user-editable.
    // Inline-input-plus-button edit mode (this app's existing S8/S24
    // vocabulary, not a modal/window.prompt()) - mutates the SAME <li>/
    // <label> nodes in place throughout, never rebuilds the row.
    if (list.custom) {
      var renameBtn = document.createElement('button');
      renameBtn.type = 'button';
      renameBtn.className = 'item-action';
      renameBtn.textContent = 'Rename';

      var renameInput = document.createElement('input');
      renameInput.type = 'text';
      renameInput.className = 'rename-list-input';
      renameInput.hidden = true;

      var saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'item-action';
      saveBtn.textContent = 'Save';
      saveBtn.hidden = true;

      var cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'item-action';
      cancelBtn.textContent = 'Cancel';
      cancelBtn.hidden = true;

      function enterRenameEditMode() {
        renameInput.value = list.name;
        label.hidden = true;
        renameInput.hidden = false;
        renameBtn.hidden = true;
        deleteBtn.hidden = true;
        saveBtn.hidden = false;
        cancelBtn.hidden = false;
        renameInput.focus();
        renameInput.select();
      }

      function exitRenameEditMode() {
        label.hidden = false;
        renameInput.hidden = true;
        renameBtn.hidden = false;
        deleteBtn.hidden = false;
        saveBtn.hidden = true;
        cancelBtn.hidden = true;
      }

      function commitRename() {
        var newName = renameInput.value.trim();
        // Empty/whitespace commit is a silent no-op - same S8/S24
        // precedent - and specifically stays in edit mode with the
        // invalid content untouched (does NOT revert), so the user can
        // see and fix what they typed.
        if (!newName) {
          return;
        }
        var newId = slugify(newName);
        // S35: same rejection as buildCreateListForm's own - a name with
        // zero ASCII letters/digits slugifies to '' and, unlike an actual
        // id collision, needs its own explicit check here (renaming to an
        // empty-slugifying name that doesn't happen to collide with an
        // already-existing empty-id list would otherwise succeed silently,
        // since this list's own `id` is frozen and never reassigned either
        // way - see S25's own design). Stays in edit mode, same tone as the
        // empty/whitespace no-op above, with the same toast as creation.
        if (!newId) {
          showToast('That name can’t be used — try including at least one letter or number.');
          return;
        }
        // Collision check excludes this list's OWN current id from the
        // comparison set (required, easy to get wrong) - otherwise a
        // trivial case/whitespace-only self-rename would incorrectly and
        // permanently self-collide. Resolved to the SAME edit-mode
        // treatment as the empty/whitespace no-op above (stays in edit
        // mode, colliding text shown) - a collision is a failed commit
        // attempt, same category as an empty/whitespace one, not the
        // same category as an explicit abandon-the-edit gesture.
        var collides = LISTS.some(function (l) {
          return l.id !== list.id && l.id === newId;
        });
        if (collides) {
          return;
        }
        renameCustomList(list, newName);
        span.textContent = list.name;
        exitRenameEditMode();
      }

      function revertRename() {
        // The span was never touched during edit mode - nothing to
        // restore beyond exiting edit mode itself.
        exitRenameEditMode();
      }

      renameBtn.addEventListener('click', enterRenameEditMode);
      saveBtn.addEventListener('click', commitRename);
      cancelBtn.addEventListener('click', revertRename);
      // Prevents Save/Cancel's own mousedown from shifting focus off the
      // input at all - without this, the input's blur handler below would
      // fire (and revert) BEFORE Save/Cancel's own click handler ever
      // runs (blur always precedes click when focus moves to a newly-
      // clicked element), racing the wrong outcome. preventDefault() here
      // only blocks the default focus-shift, not the click event itself.
      [saveBtn, cancelBtn].forEach(function (btn) {
        btn.addEventListener('mousedown', function (e) {
          e.preventDefault();
        });
      });
      renameInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          commitRename();
        } else if (e.key === 'Escape') {
          revertRename();
        }
      });
      // Plain blur (no Enter/Escape/Save/Cancel) also reverts - the
      // deliberate OPPOSITE of S16's blur-commits destination-input
      // precedent: no other state to protect here, so an accidental
      // click-away shouldn't silently commit an edit the user may not
      // have intended to finish. The `!renameInput.hidden` guard makes
      // this a no-op if edit mode has already been exited via another
      // path (Enter/Save/Escape/Cancel already ran first).
      renameInput.addEventListener('blur', function () {
        if (!renameInput.hidden) {
          revertRename();
        }
      });

      li.appendChild(renameBtn);
      li.appendChild(renameInput);
      li.appendChild(saveBtn);
      li.appendChild(cancelBtn);
    }

    li.appendChild(deleteBtn);

    return li;
  }

  // S22: which of the 4 fixed display-order categories a list belongs to.
  // `'essentials'`/`'activity'` come from the new hardcoded `category`
  // field (set only on the 8 static/activity lists above); weather-
  // triggered and custom lists deliberately do NOT get a redundant field -
  // their category is derived from the existing `weatherTriggered`/
  // `custom` flags instead, reusing signals that already exist.
  function listCategory(list) {
    if (list.custom) {
      return 'custom';
    }
    if (list.weatherTriggered) {
      return 'weather';
    }
    return list.category;
  }

  var PICKER_CATEGORIES = [
    { key: 'essentials', heading: 'Trip essentials' },
    { key: 'activity', heading: 'Activities' },
    { key: 'weather', heading: 'Weather' }
  ];

  // S22: the "Custom lists" group is the ONE category that can
  // legitimately be entirely absent (zero custom lists ever created) -
  // every other category is permanently non-empty by construction
  // (hardcoded content, never removable from `LISTS`). Built lazily, and
  // reused verbatim by `buildCreateListForm`'s own create-list handler -
  // one authoritative "does this group exist yet, if not build it" path,
  // not two independently-maintained copies. Required, easy to get wrong:
  // once built, this group stays in the DOM even if every one of its
  // members later becomes individually list-deleted (S28) - "empty" here
  // means "zero ever created," not "zero currently visible."
  function getOrCreateCustomListsGroupUl(container) {
    if (customListsGroupUl) {
      return customListsGroupUl;
    }
    var heading = document.createElement('h3');
    heading.textContent = 'Custom lists';
    container.appendChild(heading);

    var ul = document.createElement('ul');
    ul.className = 'list-picker-options';
    container.appendChild(ul);

    customListsGroupUl = ul;
    return ul;
  }

  // S22: returns a container of `<h3>`+`<ul>` category-group pairs instead
  // of one flat `<ul>` - zero change to `buildListPickerOption()` itself,
  // every row still built via that exact same per-row function, just
  // partitioned into groups here. Order within a group is unchanged from
  // each list's existing relative order (`.filter()` preserves array
  // order, and `LISTS` already sits in contiguous essentials/activity/
  // weather blocks, so grouping doesn't require a re-sort to reproduce
  // visually, just partitioning).
  function buildListPickerOptions() {
    var container = document.createElement('div');
    container.className = 'list-picker-groups';

    PICKER_CATEGORIES.forEach(function (cat) {
      var heading = document.createElement('h3');
      heading.textContent = cat.heading;
      container.appendChild(heading);

      var ul = document.createElement('ul');
      ul.className = 'list-picker-options';
      LISTS.filter(function (list) { return listCategory(list) === cat.key; })
        .forEach(function (list) { ul.appendChild(buildListPickerOption(list)); });
      container.appendChild(ul);
    });

    // "Custom lists" - absent entirely (no heading, no empty <ul>) unless
    // at least one custom list already exists on load.
    var existingCustomLists = LISTS.filter(function (list) { return list.custom; });
    if (existingCustomLists.length > 0) {
      var customUl = getOrCreateCustomListsGroupUl(container);
      existingCustomLists.forEach(function (list) { customUl.appendChild(buildListPickerOption(list)); });
    }

    return container;
  }

  // S24: inline "Create list" form, living directly below the checkbox
  // picker inside the same "Show/hide lists" Tools sub-section (decided
  // directly - tightly coupled to list-visibility management, not a new
  // 6th sub-section). Mirrors buildAddItemForm(list, ul)'s exact pattern
  // one level up: a real <form> (Enter or the button both submit). S22:
  // parameter is now the grouped container `buildListPickerOptions()`
  // returns, not a single flat `<ul>` - the new list's row appends into
  // the "Custom lists" group's own `<ul>` (built lazily via the same
  // helper the initial build uses) rather than directly into a `ul`
  // reference that no longer represents "the whole picker."
  function buildCreateListForm(pickerGroupsContainer) {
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
      // S35: a name with zero ASCII letters/digits (all-emoji, all
      // non-Latin script) slugifies to '' - rejected outright here, with a
      // visible reason, rather than letting it through to silently succeed
      // now and only fail (with no explanation at all) on some LATER
      // attempt that happens to also collapse to '' and collide against
      // this one. Reuses S26's existing showToast() rather than inventing
      // a new inline-error convention for this one edge case.
      if (!id) {
        showToast('That name can’t be used — try including at least one letter or number.');
        return;
      }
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

      // S22: appends into the "Custom lists" group's own <ul> - built
      // lazily via the same helper the initial build uses if this is the
      // first custom list ever created, or found and reused if it
      // already exists (second+ creation).
      var customUl = getOrCreateCustomListsGroupUl(pickerGroupsContainer);
      customUl.appendChild(buildListPickerOption(newList));

      var listsContainer = document.getElementById('lists');
      var section = buildListSection(newList);
      sectionsByListId[newList.id] = section;
      listsContainer.appendChild(section);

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
  // S33: takes the calling runWeatherFetch()'s own `generation` id -
  // whichever call was issued most recently (per `weatherFetchGeneration`)
  // is the only one allowed to write `lastGeocodedCoords`/update the link;
  // a stale, superseded response still resolves normally and still returns
  // its own real coords (so the rest of this call's own chain - the NWS
  // fetch, the trigger-evaluation gate in runWeatherFetch - can keep
  // reasoning about it correctly), it just skips the shared, externally-
  // visible side effect.
  function geocodeDestination(destination, generation) {
    var url = 'https://nominatim.openstreetmap.org/search?q='
      + encodeURIComponent(destination) + '&countrycodes=us&format=json&limit=1';
    return fetch(url).then(function (response) {
      if (!response.ok) {
        throw new Error('geocoding request failed: ' + response.status);
      }
      return response.json();
    }).then(function (results) {
      var coords = (Array.isArray(results) && results.length > 0)
        ? { lat: results[0].lat, lon: results[0].lon }
        : null; // destination not found - not a network error
      if (generation === weatherFetchGeneration) {
        lastGeocodedCoords = coords;
        updateForecastLink();
      }
      return coords;
    }).catch(function (err) {
      if (generation === weatherFetchGeneration) {
        lastGeocodedCoords = null;
        updateForecastLink();
      }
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

  function getForecastPeriodsForDestination(destination, generation) {
    return geocodeDestination(destination, generation).then(function (coords) {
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

  // S26 defect fix (2026-08-31, Tester's formal pass, TC26.12): a list is
  // eligible for the removal prompt if it's explicitly 'auto', OR if this
  // session has no opinion yet (provenance absent) AND it was already
  // visible at load time (`initiallyVisibleWeatherLists`, set above) - the
  // presumption that covers a previously-auto-shown list surviving a fresh
  // reload even when the very first fetch this session finds it not
  // relevant. Never presumes 'auto' for a list that only became visible
  // via THIS session's own manual check (it's never in the load-time
  // snapshot), preserving TC26.7's guarantee unchanged.
  function isAutoOrPresumedAuto(listId) {
    if (weatherListProvenance[listId] === 'auto') {
      return true;
    }
    return weatherListProvenance[listId] === undefined &&
      initiallyVisibleWeatherLists.indexOf(listId) !== -1;
  }

  // Removal-prompt side of S26: only ever considers a list this app itself
  // auto-showed (or presumes so per the fix above) - a list the user
  // checked themselves for their own reasons is never second-guessed,
  // regardless of what the current forecast says. Uses each list's raw
  // relevance (not the auto-show-eligible version - e.g. Cold/Snow
  // suppression only ever affects whether Cold gets auto-*shown*, never
  // whether an already-shown Cold still counts as weather-relevant for
  // removal purposes; a real cold day existing is still real, even where
  // Snow's list already covers it too).
  function maybeAskToRemove(listId, relevant, destination) {
    if (relevant || !isAutoOrPresumedAuto(listId) || !isVisible(listId)) {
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
    // S33: this call's own generation - captured at entry, regardless of
    // whether a fetch actually happens below, so a later commit (even one
    // that turns out empty) always supersedes an earlier in-flight one.
    var myGeneration = ++weatherFetchGeneration;
    if (!destination) {
      return;
    }
    getForecastPeriodsForDestination(destination, myGeneration).then(function (periods) {
      // S33: a stale fetch's own trigger evaluation (S26's toast, S16's
      // auto-show, S26's removal-prompt) must not land on top of an
      // already-applied fresher one - same generation gate as the link's
      // own (geocodeDestination), checked once here before any of this
      // branch's externally-visible side effects run.
      if (myGeneration !== weatherFetchGeneration) {
        return;
      }
      if (!periods) {
        console.warn('Weather fetch: no forecast data found for "' + destination + '".');
        showToast('Couldn’t find weather for "' + destination + '" — check the spelling?');
        return;
      }
      applyWeatherTriggers(periods, destination);
    }).catch(function (err) {
      if (myGeneration !== weatherFetchGeneration) {
        return;
      }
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

  // New "Trip length" sub-section (S15) - flat `<h2>`-only pattern, same as
  // "Show/hide lists"/"Reset options," since there's no per-item list to
  // hide here, just a number input. Commits on `change` (blur/Enter,
  // reusing S16's exact established pattern including its own Enter-key-
  // calls-blur hotfix below, not a separate commit path). Floor of 1,
  // silently clamped: any non-positive/non-numeric committed value snaps
  // back to the LAST VALID value (not forced to 1) with no error UI, same
  // minimal-messaging precedent as every prior validation case in this
  // app. No hard ceiling.
  function buildTripLengthControls() {
    var div = document.createElement('div');
    div.className = 'trip-length-controls';

    var input = document.createElement('input');
    input.type = 'number';
    input.min = '1';
    input.value = String(tripLength);
    input.addEventListener('change', function () {
      var parsed = parseInt(input.value, 10);
      if (!isFinite(parsed) || parsed < 1) {
        input.value = String(tripLength); // snap back to the last valid value, silently
        return;
      }
      input.value = String(parsed);
      if (parsed === tripLength) {
        return;
      }
      tripLength = parsed;
      saveTripLength(tripLength);
      updateScalingLabels();
    });
    // Same Enter-calls-blur hotfix S16's destination input already
    // established - reuses the `change` handler verbatim rather than
    // duplicating the commit logic in a second path.
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        input.blur();
      }
    });
    div.appendChild(input);

    return div;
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
          // S29: also clears any purge flag for a currently-po-sourced
          // item - makes the purge confirmation's plural "one of the reset
          // options below" honestly true via this lighter option too, not
          // only Factory Reset. Harmless no-op if it was never purged.
          setPurged(list.id, item, false);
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
      window.localStorage.removeItem(DELETED_LISTS_KEY); // S28 amendment
      window.localStorage.removeItem(LIST_DELETE_SWEPT_KEY); // S28 amendment
      window.localStorage.removeItem(PURGED_ITEMS_KEY); // S29 amendment
      window.localStorage.removeItem(TRIP_LENGTH_KEY); // S15 amendment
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

    // S23: single dynamic "Select all"/"Deselect all" bulk control, exact
    // same pattern as S6/S7's dynamic label - positioned BEFORE the
    // checkbox list (mirrors S7's own global-control placement above its
    // scope). Does NOT special-case weatherTriggered lists for its own
    // effect (an explicit bulk click is unambiguous manual intent, applies
    // to all lists uniformly) - only excludes already-deleted lists (S28
    // cross-story point 1), which aren't reachable via this picker at all.
    var listsBulkBtn = document.createElement('button');
    listsBulkBtn.type = 'button';
    listsBulkBtn.className = 'bulk-action-btn';
    listsBulkBtn.textContent = labelFor(isEverythingVisible());
    listsBulkBtn.addEventListener('click', function () {
      setAllListsVisible(!isEverythingVisible());
    });
    listsBulkButton = listsBulkBtn;
    listsSection.appendChild(listsBulkBtn);

    // S22: now a container of category-group <h3>+<ul> pairs, not one
    // flat <ul> - see buildListPickerOptions()'s own comment.
    var listPickerGroups = buildListPickerOptions();
    listsSection.appendChild(listPickerGroups);
    // S24: "Create list" form lives directly below the checkbox picker, in
    // this same sub-section (not a new 6th one) - sibling AFTER the full
    // grouped structure (i.e. after the last category, Custom lists), not
    // nested inside any single group's <ul>. Closes over the grouped
    // container so a newly-created list's row appends into the correct
    // "Custom lists" group.
    listsSection.appendChild(buildCreateListForm(listPickerGroups));
    content.appendChild(listsSection);

    // Sub-section 2 (S15): "Trip length" - inserted here, immediately after
    // "Show/hide lists" and before "Location & weather," pushing every
    // later sub-section back by one. S17's original reservation for this
    // slot was silently dropped by the PO's later 5-sub-section order-lock
    // (an omission at the time, not a deliberate exclusion - see this
    // story's own AC) - decided directly to restore it at position 2, same
    // insertion mechanics S16's own position-2 insertion already used.
    // Flat <h2>-only pattern, same as "Show/hide lists"/"Reset options" -
    // just a number input, no per-item list to hide.
    var tripLengthSection = document.createElement('div');
    tripLengthSection.className = 'tools-subsection';
    var tripLengthHeading = document.createElement('h2');
    tripLengthHeading.textContent = 'Trip length';
    tripLengthSection.appendChild(tripLengthHeading);
    tripLengthSection.appendChild(buildTripLengthControls());
    content.appendChild(tripLengthSection);

    // Sub-section 3 (S16): "Location & weather" - builds out the slot S17
    // reserved for this story. Flat <h2>-only pattern, same as "Show/hide
    // lists"/"Reset options" - just a text input, no per-item list to hide.
    var weatherSection = document.createElement('div');
    weatherSection.className = 'tools-subsection';
    var weatherHeading = document.createElement('h2');
    weatherHeading.textContent = 'Location & weather';
    weatherSection.appendChild(weatherHeading);
    weatherSection.appendChild(buildWeatherControls());
    content.appendChild(weatherSection);

    // Sub-section 4: "Ignored items" - relocated verbatim (see
    // buildIgnoredPanel); its own <summary>Ignored items</summary> already
    // reads as this sub-section's label, so no separate <h3> is added on
    // top of it.
    var ignoredSection = document.createElement('div');
    ignoredSection.className = 'tools-subsection';
    ignoredSection.appendChild(buildIgnoredPanel());
    content.appendChild(ignoredSection);

    // Sub-section 5 (S19): "Deleted items" - same treatment as "Ignored
    // items" above, own <summary>/<details> intact, no separate heading.
    var deletedSection = document.createElement('div');
    deletedSection.className = 'tools-subsection';
    deletedSection.appendChild(buildDeletedPanel());
    content.appendChild(deletedSection);

    // Sub-section 6 (S20): "Reset options" - flat <h2>-only pattern, same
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
