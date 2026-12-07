(() => {
  const DAY = 86400000;

  const filters = [
    "All", "Architecture", "EDA", "Circuits", "Devices"
  ];

  let selected = "All";
  let selectedTier = "All";

  const tierFilters = [
    "All", "Top-tier", "Major", "General"
  ];
  let timers = [];

  const catalog = CONFERENCE_CATALOG;

  function matchConference(item) {
    const name = item.name.trim().toUpperCase();
    const series = String(item.series || "").toUpperCase();

    return catalog.find(conf =>
      conf.id === series ||
      name === conf.id ||
      name.startsWith(conf.id + " ")
    );
  }

  function parseRecord(item) {
    const meta = matchConference(item);

    if (!meta) return null;

    const value = item.deadline || "";

    const dateOnly =
      /^\d{4}-\d{2}-\d{2}$/.test(value);

    let timestamp = null;
    let calendarDay = null;

    if (value) {
      const [y, m, d] = value
        .slice(0, 10).split("-").map(Number);

      calendarDay = Date.UTC(y, m - 1, d);

      // Default planning target:
      // 12:00 AoE (UTC-12) on the announced date.
      timestamp = dateOnly
        ? Date.parse(value + "T12:00:00-12:00")
        : Date.parse(value);
    }

    return {
      ...item,
      meta,
      dateOnly,
      calendarDay,
      timestamp: Number.isFinite(timestamp)
        ? timestamp : null
    };
  }

  const records = CONFERENCE_DEADLINES
    .map(parseRecord)
    .filter(Boolean);

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function link(text, url, cls) {
    const node = el("a", cls, text);
    node.href = url;
    node.target = "_blank";
    node.rel = "noopener noreferrer";
    return node;
  }

  function matches(meta) {
    const areaMatch =
      selected === "All" ||
      meta.categories.includes(selected);

    const tierMatch =
      selectedTier === "All" ||
      meta.tier === selectedTier;

    return areaMatch && tierMatch;
  }

  function renderFilters() {
    const parent = document.getElementById(
      "conference-filters"
    );

    parent.replaceChildren();

    function makeFilterGroup(label, values, type) {

      const group = el("div", "deadline-filter-group");
      const title = el("span", "deadline-filter-label", label);
      const options = el("div", "deadline-filter-options");

      options.setAttribute("role", "group");
      options.setAttribute("aria-label", label);

      values.forEach(value => {

        const isArea = type === "area";

        const active = isArea
          ? selected === value
          : selectedTier === value;

        const count = catalog.filter(meta => {

          const area = isArea ? value : selected;
          const tier = isArea ? selectedTier : value;

          return (
            area === "All" ||
            meta.categories.includes(area)
          ) && (
            tier === "All" ||
            meta.tier === tier
          );

        }).length;

        const button = el(
          "button",
          "",
          `${value} (${count})`
        );

        button.type = "button";

        button.classList.toggle(
          "is-active", active
        );

        button.setAttribute(
          "aria-pressed", String(active)
        );

        button.addEventListener("click", () => {

          if (isArea) {
            selected = value;
          } else {
            selectedTier = value;
          }

          renderFilters();
          render();
          tick();

        });

        options.appendChild(button);
      });

      group.append(title, options);
      return group;
    }

    parent.appendChild(
      makeFilterGroup(
        "Research area", filters, "area"
      )
    );

    parent.appendChild(
      makeFilterGroup(
        "Conference tier", tierFilters, "tier"
      )
    );

    const count = catalog.filter(matches).length;

    document.getElementById(
      "conference-summary"
    ).textContent =
      `${count} conferences in watchlist`;
  }

  function formatDate(item) {
    if (item.timestamp === null) {
      return "Date to be entered";
    }

    const date = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC"
    }).format(new Date(item.calendarDay));

    if (item.dateOnly) {
      return date + " | 12:00 AoE (assumed)";
    }

    return date + " | " +
      item.deadline.slice(11, 16) +
      " " + (item.zone || "");
  }

  function makeRow(item, state) {
    const row = el("article", "deadline-row");
    const left = el("div");
    const heading = el("div");

    heading.appendChild(
      item.url
        ? link(item.name, item.url, "deadline-name")
        : el("span", "deadline-name", item.name)
    );

    const tags = el("span", "deadline-tags");

    item.meta.categories.forEach(category => {
      tags.appendChild(
        el(
          "span",
          "conference-tag tag-" + category.toLowerCase(),
          category
        )
      );
    });

    const tier = item.meta.tier || "General";

    const tierClass =
      tier === "Top-tier" ? "tier-top" :
      tier === "Major" ? "tier-major" :
      "tier-general";

    const tierText =
      tier === "Top-tier"
        ? "\u2605 Top-tier"
        : tier;

    tags.prepend(
      el(
        "span",
        "conference-tag " + tierClass,
        tierText
      )
    );

    heading.appendChild(tags);
    left.appendChild(heading);

    left.appendChild(
      el("div", "deadline-event", item.event)
    );

    left.appendChild(
      el("div", "deadline-date", formatDate(item))
    );

    if (item.status === "estimated") {
      const note = el(
        "div",
        "deadline-date deadline-estimated",
        "Estimated from "
      );

      note.appendChild(
        item.source
          ? link(item.basis || "previous CFP", item.source)
          : el("span", "", item.basis || "previous edition")
      );

      left.appendChild(note);
    }

    if (item.note) {
      left.appendChild(
        el("div", "deadline-date", item.note)
      );
    }

    const right = el("div");
    const counter = el("div", "deadline-count");
    const status = el("div", "deadline-status");

    if (state === "pending") {
      counter.textContent = "TBD";
      status.textContent = "Date not entered";
    } else {
      status.textContent =
        item.status === "estimated"
          ? (item.dateOnly
              ? "Estimated | Assumed time"
              : "Estimated")
          : item.status === "confirmed"
            ? (item.dateOnly
                ? "Confirmed date | Assumed time"
                : "Confirmed")
            : "Unverified date";

      if (state === "past") {
        counter.textContent =
          item.status === "estimated"
            ? "Est. date passed"
            : item.dateOnly
              ? "Planning target passed"
              : "Passed";
      } else {
        timers.push({ item, counter });
      }
    }

    if (item.status === "estimated") {
      counter.classList.add("deadline-estimated");
      status.classList.add("deadline-estimated");
    }

    right.append(counter, status);
    row.append(left, right);

    return row;
  }

  function renderGroup(id, items, state) {

    const parent = document.getElementById(id);
    parent.replaceChildren();

    if (!items.length) {
      parent.appendChild(
        el("p", "deadline-note", "No entries.")
      );
      return;
    }

    // Group records belonging to the same edition.
    const groups = new Map();

    items.forEach(item => {

      const key = item.name
        .trim()
        .toUpperCase()
        .replace(/\s+/g, " ");

      if (!groups.has(key)) {
        groups.set(key, []);
      }

      groups.get(key).push(item);
    });

    // Incoming records are already sorted by date.
    // Map preserves the order of the nearest event.
    groups.forEach(conferenceItems => {

      const group = el(
        "section",
        "conference-deadline-group"
      );

      conferenceItems.forEach((item, index) => {

        // Reuse the existing event and countdown logic.
        const row = makeRow(item, state);

        const nameNode =
          row.querySelector(".deadline-name");

        const heading = nameNode.parentElement;

        if (index === 0) {

          // Display the conference heading only once.
          heading.classList.add(
            "conference-group-heading"
          );

          group.appendChild(heading);

        } else {

          // Remove repeated conference name and tags.
          heading.remove();
        }

        row.classList.add(
          "conference-event-row"
        );

        group.appendChild(row);
      });

      parent.appendChild(group);
    });
  }

  function render() {
    timers = [];

    const now = Date.now();

    const filtered = records.filter(item =>
      matches(item.meta)
    );

    const upcoming = filtered.filter(item =>
      item.timestamp !== null && item.timestamp > now
    ).sort((a, b) => a.timestamp - b.timestamp);

    const past = filtered.filter(item =>
      item.timestamp !== null && item.timestamp <= now
    ).sort((a, b) => b.timestamp - a.timestamp);

    const pending = filtered.filter(item =>
      item.timestamp === null
    );

    const represented = new Set(
      [...upcoming, ...pending].map(item => item.meta.id)
    );

    catalog.filter(matches).forEach(meta => {
      if (!represented.has(meta.id)) {
        pending.push({
          name: meta.id,
          meta,
          event: "No upcoming deadline entered",
          timestamp: null
        });
      }
    });

    renderGroup("upcoming-list", upcoming, "upcoming");
    renderGroup("pending-list", pending, "pending");
    renderGroup("past-list", past, "past");
  }

  function tick() {
    const now = Date.now();

    if (timers.some(t => t.item.timestamp <= now)) {
      render();
    }

    timers.forEach(({ item, counter }) => {
      const ms = Math.max(
        0, item.timestamp - now
      );

      const total = Math.ceil(ms / 1000);

      const d = Math.floor(total / 86400);
      const h = Math.floor(total % 86400 / 3600);
      const m = Math.floor(total % 3600 / 60);
      const s = total % 60;

      const pad = n => String(n).padStart(2, "0");

      const approximate =
        item.status !== "confirmed" || item.dateOnly;

      const prefix = approximate ? "~" : "";

      counter.textContent =
        `${prefix}${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;

      counter.classList.toggle(
        "urgent",
        ms < 7 * DAY
      );
    });
  }

  if (typeof DEADLINES_LAST_CHECKED !== "undefined") {
    document.getElementById("last-checked").textContent =
      DEADLINES_LAST_CHECKED;
  }

  renderFilters();
  render();
  tick();

  setInterval(tick, 1000);
})();