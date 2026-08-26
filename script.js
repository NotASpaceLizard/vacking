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

  // Raw PO-supplied item names, in the PO's original order (BACKLOG.md).
  // Item ids are derived from these names below rather than hand-typed, to
  // avoid typos/duplicate-id risk. Fixed lists only for MVP (S1); dynamic
  // list creation is out of scope.
  var LISTS = [
    {
      id: 'clothes',
      name: 'Clothes',
      items: ['underwear', 'socks', 'shirts', 'pants', 'shorts', 'hoodie', 'shoes']
    },
    {
      id: 'toiletries',
      name: 'Toiletries',
      items: [
        'soap', 'face wash', 'shampoo', 'conditioner', 'wash cloth',
        'hustle butter', 'sunscreen', 'bug spray', 'razor', 'nose trimmer',
        'toothbrush', 'toothpaste', 'flossers', 'deoderant', 'water pick',
        'cpap', 'laundry bag'
      ]
    },
    {
      id: 'electronics',
      name: 'Electronics',
      items: [
        'steam deck', 'steam deck charger', 'head phones', 'head phones charger',
        'back up head phones', '3.5mm dongle', 'phone charger', 'reading light',
        'reading light charger', 'power bank'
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

  function isChecked(listId, itemId) {
    return !!(state[listId] && state[listId][itemId]);
  }

  function setChecked(listId, itemId, checked) {
    if (!state[listId]) {
      state[listId] = {};
    }
    state[listId][itemId] = checked;
    saveState(state);
  }

  // ---- Visible-lists persistence (S5) ------------------------------------
  // Deliberately a separate storage key from checked-state above: "what's
  // shown" and "what's checked" are independent concerns, so hiding a list
  // can never touch its checked state, and there's no schema migration risk
  // to the existing S4 data.

  function loadVisibleListIds() {
    try {
      var raw = window.localStorage.getItem(VISIBLE_STORAGE_KEY);
      if (!raw) {
        return LISTS.map(function (list) { return list.id; }); // default: all visible
      }
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : LISTS.map(function (list) { return list.id; });
    } catch (e) {
      return LISTS.map(function (list) { return list.id; });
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

  function isIgnored(listId, itemId) {
    return !!(ignoredState[listId] && ignoredState[listId][itemId]);
  }

  function setIgnored(listId, itemId, ignored) {
    if (!ignoredState[listId]) {
      ignoredState[listId] = {};
    }
    ignoredState[listId][itemId] = ignored;
    saveIgnoredState(ignoredState);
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

  // S10: ignored items are excluded from "is this list/scope fully checked"
  // - they don't count either way, so ignoring one can never block a
  // control from reaching "Deselect all", and can never itself get
  // force-toggled by a bulk action (see setAllChecked below).
  function isListFullyChecked(listId) {
    var list = LISTS.filter(function (l) { return l.id === listId; })[0];
    if (!list) {
      return false;
    }
    var anyItems = false;
    for (var i = 0; i < list.items.length; i++) {
      var item = list.items[i];
      if (isIgnored(listId, item.id)) {
        continue;
      }
      anyItems = true;
      if (!isChecked(listId, item.id)) {
        return false;
      }
    }
    return anyItems;
  }

  // Empty scope (S7 with zero lists displayed, or a list whose every item is
  // ignored) intentionally returns false, i.e. defaults to a "Select all"
  // label - approved resolution for the vacuous-true edge case.
  function isScopeFullyChecked(listIds) {
    var anyItems = false;
    for (var i = 0; i < listIds.length; i++) {
      var list = LISTS.filter(function (l) { return l.id === listIds[i]; })[0];
      if (!list) {
        continue;
      }
      for (var j = 0; j < list.items.length; j++) {
        var item = list.items[j];
        if (isIgnored(listIds[i], item.id)) {
          continue;
        }
        anyItems = true;
        if (!isChecked(listIds[i], item.id)) {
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

  // S10: bulk actions skip ignored items entirely - they can't be forced to
  // a state by "Select all"/"Deselect all".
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
        if (isIgnored(listId, item.id)) {
          return;
        }
        state[listId][item.id] = checked;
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

  function refreshIgnoredPanel() {
    if (!ignoredPanelContent) {
      return;
    }
    ignoredPanelContent.textContent = '';

    var anyIgnored = false;

    LISTS.forEach(function (list) {
      var ignoredItems = list.items.filter(function (item) {
        return isIgnored(list.id, item.id);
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
          setIgnored(list.id, item.id, false);
          var row = (itemRowsByListId[list.id] || {})[item.id];
          if (row) {
            row.hidden = false;
          }
          updateListControlButton(list.id);
          updateGlobalControlButton();
          refreshIgnoredPanel();
        });
        li.appendChild(unignoreBtn);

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
  }

  // S11: dedicated "Ignored items" section, placed after all list sections,
  // default collapsed (unlike S2's main lists, which default expanded -
  // this is a secondary/review-later feature). Lists every ignored item
  // across every list regardless of that list's current S5 visibility.
  function buildIgnoredPanel() {
    var details = document.createElement('details');
    details.className = 'ignored-panel';
    // No `.open = true` here - stays collapsed by default, intentionally.

    var summary = document.createElement('summary');
    summary.textContent = 'Ignored items';
    details.appendChild(summary);

    ignoredPanelContent = document.createElement('div');
    ignoredPanelContent.className = 'ignored-content';
    details.appendChild(ignoredPanelContent);

    return details;
  }

  // ---- Item row + list section building -----------------------------------

  function createItemRow(list, item) {
    var li = document.createElement('li');
    li.dataset.itemId = item.id;
    li.hidden = isIgnored(list.id, item.id); // S10: ignored items start hidden

    var label = document.createElement('label');

    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.dataset.listId = list.id;
    checkbox.dataset.itemId = item.id;
    checkbox.checked = isChecked(list.id, item.id);
    checkbox.addEventListener('change', function () {
      setChecked(list.id, item.id, checkbox.checked);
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
        item.source = 'permanent';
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
      setIgnored(list.id, item.id, true);
      li.hidden = true;
      updateListControlButton(list.id);
      updateGlobalControlButton();
      refreshIgnoredPanel();
    });
    li.appendChild(ignoreBtn);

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

  // S5: "Show lists" checkbox-panel dropdown. A native <select multiple>
  // requires ctrl/cmd+click to pick more than one option, which most users
  // (especially on mobile, which this app needs to support) won't discover.
  // A checkbox-per-list panel satisfies the same AC (independently
  // selectable/deselectable) without that usability trap.
  function buildListPicker(onVisibilityChange) {
    var details = document.createElement('details');
    details.className = 'list-picker';

    var summary = document.createElement('summary');
    summary.textContent = 'Show lists';
    details.appendChild(summary);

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

    details.appendChild(ul);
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

    var emptyState = document.createElement('p');
    emptyState.className = 'empty-state';
    emptyState.textContent = 'No lists selected — use the dropdown above to show a list.';
    emptyState.hidden = visibleListIds.length > 0;

    function updateEmptyState() {
      emptyState.hidden = visibleListIds.length > 0;
    }

    var picker = buildListPicker(function (listId, visible) {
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

    container.appendChild(picker);
    container.appendChild(buildGlobalControls());
    container.appendChild(emptyState);

    LISTS.forEach(function (list) {
      var section = buildListSection(list);
      sectionsByListId[list.id] = section;
      container.appendChild(section);
    });

    // S11: ignored-items panel, after all list sections.
    container.appendChild(buildIgnoredPanel());
    refreshIgnoredPanel();
  }

  init();
})();
