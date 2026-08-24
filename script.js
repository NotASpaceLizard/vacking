// Packing List - vanilla JS, no build step, no framework.
// Intentionally uses a plain (non-module) script so this keeps working when
// index.html is opened directly via a file:// URL (module scripts can hit
// CORS restrictions under file://).
(function () {
  'use strict';

  var STORAGE_KEY = 'packing-state-v1';
  var VISIBLE_STORAGE_KEY = 'packing-visible-lists-v1';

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

  // Expand raw name strings into the agreed {id, name} item shape.
  // `source`/`ignored` fields are intentionally NOT added yet - reserved for
  // later stories (S8-S12) per BACKLOG.md technical notes, no need to build
  // them until those stories land.
  LISTS.forEach(function (list) {
    list.items = list.items.map(function (name) {
      return { id: slugify(name), name: name };
    });
  });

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

  // ---- DOM ----------------------------------------------------------------
  // Everything below is built ONCE at startup, not re-rendered from scratch
  // on every interaction. Bulk actions (S6/S7) flip existing checkboxes'
  // `.checked` in place, and visibility toggles (S5) flip a `hidden`
  // attribute on the relevant list section. This is deliberate: an earlier
  // version rebuilt the whole tree on every change, which forced every
  // <details> back open and would have undone a user's S2 collapse choice
  // the moment any check-all/uncheck-all button was clicked. Building once
  // and mutating in place means collapsing a list, and the "Show lists"
  // panel's own open/closed state, are never disturbed by unrelated actions.

  var sectionsByListId = {}; // listId -> that list's <details> element

  function setAllChecked(listIds, checked) {
    listIds.forEach(function (listId) {
      var list = LISTS.filter(function (l) { return l.id === listId; })[0];
      if (!list) {
        return;
      }
      if (!state[listId]) {
        state[listId] = {};
      }
      list.items.forEach(function (item) {
        state[listId][item.id] = checked;
      });

      var section = sectionsByListId[listId];
      if (section) {
        var boxes = section.querySelectorAll('input[type="checkbox"][data-item-id]');
        for (var i = 0; i < boxes.length; i++) {
          boxes[i].checked = checked;
        }
      }
    });
    saveState(state);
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

    // S6: per-list check all / uncheck all
    var controls = document.createElement('div');
    controls.className = 'list-controls';

    var checkAllBtn = document.createElement('button');
    checkAllBtn.type = 'button';
    checkAllBtn.textContent = 'Check all';
    checkAllBtn.addEventListener('click', function () {
      setAllChecked([list.id], true);
    });

    var uncheckAllBtn = document.createElement('button');
    uncheckAllBtn.type = 'button';
    uncheckAllBtn.textContent = 'Uncheck all';
    uncheckAllBtn.addEventListener('click', function () {
      setAllChecked([list.id], false);
    });

    controls.appendChild(checkAllBtn);
    controls.appendChild(uncheckAllBtn);
    details.appendChild(controls);

    var ul = document.createElement('ul');
    ul.className = 'items';

    list.items.forEach(function (item) {
      var li = document.createElement('li');
      var label = document.createElement('label');

      var checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.dataset.listId = list.id;
      checkbox.dataset.itemId = item.id;
      checkbox.checked = isChecked(list.id, item.id);
      checkbox.addEventListener('change', function () {
        setChecked(list.id, item.id, checkbox.checked);
      });

      var span = document.createElement('span');
      span.className = 'item-name';
      span.textContent = item.name;

      label.appendChild(checkbox);
      label.appendChild(span);
      li.appendChild(label);
      ul.appendChild(li);
    });

    details.appendChild(ul);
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

  // S7: global check all / uncheck all across currently displayed lists.
  function buildGlobalControls() {
    var div = document.createElement('div');
    div.className = 'global-controls';

    var checkAllBtn = document.createElement('button');
    checkAllBtn.type = 'button';
    checkAllBtn.textContent = 'Check all';
    checkAllBtn.addEventListener('click', function () {
      setAllChecked(visibleListIds.slice(), true);
    });

    var uncheckAllBtn = document.createElement('button');
    uncheckAllBtn.type = 'button';
    uncheckAllBtn.textContent = 'Uncheck all';
    uncheckAllBtn.addEventListener('click', function () {
      setAllChecked(visibleListIds.slice(), false);
    });

    div.appendChild(checkAllBtn);
    div.appendChild(uncheckAllBtn);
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
    });

    container.appendChild(picker);
    container.appendChild(buildGlobalControls());
    container.appendChild(emptyState);

    LISTS.forEach(function (list) {
      var section = buildListSection(list);
      sectionsByListId[list.id] = section;
      container.appendChild(section);
    });
  }

  init();
})();
