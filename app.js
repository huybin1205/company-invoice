(function () {
  "use strict";

  const CACHE_KEY = "company_invoice_cache_v1";
  const THEME_KEY = "company_invoice_theme_v1";

  const ICONS = {
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    maximize: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>',
  };

  const DEMO_COMPANIES = [
    {
      name: "CÔNG TY TNHH GIẢI PHÁP CÔNG NGHỆ MẪU",
      taxId: "0312345678",
      address: "Tầng 5, Tòa nhà Demo, 123 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
      email: "ketoan@congtymau.vn",
      phone: "0901234567",
      note: "Xuất hóa đơn VAT trong ngày giúp mình nhé",
      isDefault: true,
    },
    {
      name: "CÔNG TY CỔ PHẦN THƯƠNG MẠI DỊCH VỤ ABC",
      taxId: "0109876543",
      address: "Số 45 Phố Huế, Phường Ngô Thì Nhậm, Quận Hai Bà Trưng, Hà Nội",
      email: "hoadon@abcgroup.vn",
      phone: "02439998888",
      note: "",
      isDefault: false,
    },
  ];

  const cfg = window.APP_CONFIG || {};
  let companies = [];
  let selectedIndex = 0;
  let toastTimer = null;

  const els = {
    appTitle: document.getElementById("appTitle"),
    syncStatus: document.getElementById("syncStatus"),
    refreshBtn: document.getElementById("refreshBtn"),
    editSheetBtn: document.getElementById("editSheetBtn"),
    themeBtn: document.getElementById("themeBtn"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeIconMoon: document.getElementById("themeIconMoon"),
    demoBanner: document.getElementById("demoBanner"),
    selectorWrap: document.getElementById("selectorWrap"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    toggleOptionsBtn: document.getElementById("toggleOptionsBtn"),
    companyOptions: document.getElementById("companyOptions"),
    companyStage: document.getElementById("companyStage"),
    emptyState: document.getElementById("emptyState"),
    emptyStateText: document.getElementById("emptyStateText"),
    showCardModal: document.getElementById("showCardModal"),
    showCardBody: document.getElementById("showCardBody"),
    showCardCopyAllBtn: document.getElementById("showCardCopyAllBtn"),
    closeShowCardBtn: document.getElementById("closeShowCardBtn"),
    qrModal: document.getElementById("qrModal"),
    qrCompanyName: document.getElementById("qrCompanyName"),
    qrContainer: document.getElementById("qrContainer"),
    closeQrBtn: document.getElementById("closeQrBtn"),
    toast: document.getElementById("toast"),
  };

  function init() {
    if (cfg.appTitle) {
      els.appTitle.textContent = cfg.appTitle;
      document.title = cfg.appTitle;
    }

    if (cfg.googleSheetEditUrl) {
      els.editSheetBtn.href = cfg.googleSheetEditUrl;
      els.editSheetBtn.classList.remove("hidden");
    }

    cleanupLegacyServiceWorker();
    initTheme();
    bindEvents();
    loadData(false);
  }

  function cleanupLegacyServiceWorker() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((reg) => reg.unregister());
      }).catch(() => {});
    }
    if ("caches" in window) {
      caches.keys().then((keys) => {
        keys.forEach((key) => caches.delete(key));
      }).catch(() => {});
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const isDark = theme === "dark";
    els.themeIconSun.classList.toggle("hidden", !isDark);
    els.themeIconMoon.classList.toggle("hidden", isDark);
  }

  function bindEvents() {
    els.themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    els.refreshBtn.addEventListener("click", () => loadData(true));

    // Searchable dropdown events
    els.searchInput.addEventListener("focus", () => {
      openDropdown();
    });

    els.searchInput.addEventListener("input", () => {
      const hasVal = els.searchInput.value.trim().length > 0;
      els.clearSearchBtn.classList.toggle("hidden", !hasVal);
      openDropdown();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      els.searchInput.value = "";
      els.clearSearchBtn.classList.add("hidden");
      renderOptions();
      els.searchInput.focus();
    });

    els.toggleOptionsBtn.addEventListener("click", () => {
      if (isDropdownOpen()) {
        closeDropdown();
      } else {
        openDropdown();
        els.searchInput.focus();
      }
    });

    document.addEventListener("click", (e) => {
      if (!els.selectorWrap.contains(e.target)) {
        closeDropdown();
      }
    });

    // Modals
    els.closeShowCardBtn.addEventListener("click", closeShowCard);
    els.showCardModal.querySelector("[data-close-modal]").addEventListener("click", closeShowCard);
    els.showCardCopyAllBtn.addEventListener("click", () => {
      const current = companies[selectedIndex];
      if (current) {
        copyText(formatCompanyText(current), "Đã copy toàn bộ thông tin");
      }
    });

    els.closeQrBtn.addEventListener("click", closeQrModal);
    els.qrModal.querySelector("[data-close-qr]").addEventListener("click", closeQrModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDropdown();
        closeShowCard();
        closeQrModal();
      }
    });
  }

  function isDropdownOpen() {
    return !els.companyOptions.classList.contains("hidden");
  }

  function openDropdown() {
    renderOptions();
    els.companyOptions.classList.remove("hidden");
    els.selectorWrap.classList.add("open");
    els.searchInput.setAttribute("aria-expanded", "true");
  }

  function closeDropdown() {
    els.companyOptions.classList.add("hidden");
    els.selectorWrap.classList.remove("open");
    els.searchInput.setAttribute("aria-expanded", "false");
  }

  async function loadData(isManualRefresh) {
    const csvUrl = (cfg.googleSheetCsvUrl || "").trim();

    if (!csvUrl) {
      els.demoBanner.classList.remove("hidden");
      companies = sortCompanies(DEMO_COMPANIES);
      selectedIndex = 0;
      els.syncStatus.textContent = "Chế độ dữ liệu mẫu (chưa gắn link Sheet)";
      renderCurrentCompany();
      return;
    }

    els.demoBanner.classList.add("hidden");
    els.refreshBtn.classList.add("spinning");
    els.syncStatus.textContent = "Đang tải từ Google Sheet...";

    try {
      const separator = csvUrl.includes("?") ? "&" : "?";
      const fetchUrl = `${csvUrl}${separator}_ts=${Date.now()}`;
      const res = await fetch(fetchUrl, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const csvText = await res.text();
      const parsed = parseCompaniesFromCsv(csvText);

      if (parsed.length === 0) {
        throw new Error("Không có dữ liệu hợp lệ trong Google Sheet.");
      }

      const previousTaxId = companies[selectedIndex]?.taxId;
      companies = sortCompanies(parsed);

      // Preserve selection if still present, otherwise default to index 0
      const restoredIdx = previousTaxId
        ? companies.findIndex((c) => c.taxId === previousTaxId)
        : -1;
      selectedIndex = restoredIdx >= 0 ? restoredIdx : 0;

      const now = Date.now();
      writeCache(companies, now);
      els.syncStatus.textContent = `Đã tải từ Google Sheet • ${formatTime(now)}`;
      renderCurrentCompany();

      if (isManualRefresh) {
        showToast("Đã cập nhật dữ liệu mới nhất");
      }
    } catch {
      const cached = readCache();
      if (cached && cached.items.length > 0) {
        companies = sortCompanies(cached.items);
        selectedIndex = 0;
        els.syncStatus.textContent = `Mất kết nối • Dùng bản lưu ${formatTime(cached.updatedAt)}`;
        renderCurrentCompany();
        if (isManualRefresh) {
          showToast("Không có mạng, đang dùng dữ liệu đã lưu");
        }
      } else {
        companies = [];
        els.syncStatus.textContent = "Không tải được dữ liệu từ Google Sheet";
        renderCurrentCompany();
        showToast("Không tải được Google Sheet. Kiểm tra lại kết nối.");
      }
    } finally {
      els.refreshBtn.classList.remove("spinning");
    }
  }

  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.items)) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  function writeCache(items, updatedAt) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ items, updatedAt }));
    } catch {
      // Ignore storage quota errors
    }
  }

  function parseCsvRows(text) {
    const clean = text.replace(/^\uFEFF/, "");
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (inQuotes) {
        if (ch === '"') {
          if (clean[i + 1] === '"') {
            field += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field.trim());
        field = "";
      } else if (ch === "\r" || ch === "\n") {
        if (ch === "\r" && clean[i + 1] === "\n") i++;
        row.push(field.trim());
        if (row.some((cell) => cell !== "")) rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }

    row.push(field.trim());
    if (row.some((cell) => cell !== "")) rows.push(row);
    return rows;
  }

  function normalizeHeader(h) {
    return (h || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9]/g, "");
  }

  function mapHeaderKey(norm) {
    if (["tencongty", "congty", "name", "company", "companyname"].includes(norm)) return "name";
    if (["masothue", "mst", "taxid", "taxcode", "tax"].includes(norm)) return "taxId";
    if (["diachi", "address", "diachixuathoadon"].includes(norm)) return "address";
    if (["email", "emailnhanhoadon", "mail"].includes(norm)) return "email";
    if (["sodienthoai", "sdt", "dienthoai", "phone", "tel", "mobile"].includes(norm)) return "phone";
    if (["ghichu", "note", "notes"].includes(norm)) return "note";
    if (["macdinh", "default", "isdefault", "pin", "ghim"].includes(norm)) return "isDefault";
    return null;
  }

  function parseCompaniesFromCsv(csvText) {
    const rows = parseCsvRows(csvText);
    if (rows.length < 2) return [];

    const headers = rows[0].map((h) => mapHeaderKey(normalizeHeader(h)));
    const result = [];

    for (let i = 1; i < rows.length; i++) {
      const cells = rows[i];
      const item = {
        name: "",
        taxId: "",
        address: "",
        email: "",
        phone: "",
        note: "",
        isDefault: false,
      };

      headers.forEach((key, idx) => {
        if (!key) return;
        const val = (cells[idx] || "").trim();
        if (key === "isDefault") {
          item.isDefault = ["true", "1", "yes", "x", "co", "có"].includes(val.toLowerCase());
        } else {
          item[key] = val;
        }
      });

      if (item.name || item.taxId) {
        result.push(item);
      }
    }

    return result;
  }

  function sortCompanies(list) {
    return [...list].sort((a, b) => Number(b.isDefault) - Number(a.isDefault));
  }

  function renderOptions() {
    const query = (els.searchInput.value || "").trim().toLowerCase();
    const matches = companies
      .map((company, index) => ({ company, index }))
      .filter(({ company }) => {
        if (!query) return true;
        return (
          company.name.toLowerCase().includes(query) ||
          company.taxId.toLowerCase().includes(query) ||
          company.address.toLowerCase().includes(query)
        );
      });

    els.companyOptions.innerHTML = "";

    if (matches.length === 0) {
      const empty = document.createElement("div");
      empty.className = "options-empty";
      empty.textContent = "Không tìm thấy công ty nào phù hợp.";
      els.companyOptions.appendChild(empty);
      return;
    }

    matches.forEach(({ company, index }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "option";
      btn.className = `option-item${index === selectedIndex ? " active" : ""}`;
      btn.setAttribute("aria-selected", String(index === selectedIndex));

      const main = document.createElement("div");
      main.className = "option-main";

      const nameEl = document.createElement("div");
      nameEl.className = "option-name";
      nameEl.textContent = company.name || "(Chưa có tên công ty)";

      const taxEl = document.createElement("div");
      taxEl.className = "option-tax";
      taxEl.textContent = company.taxId ? `MST: ${company.taxId}` : "";

      main.append(nameEl, taxEl);
      btn.appendChild(main);

      if (company.isDefault) {
        const badge = document.createElement("span");
        badge.className = "option-badge";
        badge.textContent = "Mặc định";
        btn.appendChild(badge);
      }

      btn.addEventListener("click", () => {
        selectedIndex = index;
        els.searchInput.value = "";
        els.clearSearchBtn.classList.add("hidden");
        closeDropdown();
        renderCurrentCompany();
      });

      els.companyOptions.appendChild(btn);
    });
  }

  function renderCurrentCompany() {
    els.companyStage.innerHTML = "";
    const company = companies[selectedIndex];

    if (!company) {
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");
    els.companyStage.appendChild(createCompanyCard(company));
  }

  function createCompanyCard(c) {
    const card = document.createElement("article");
    card.className = "company-card";

    // Header
    const header = document.createElement("div");
    header.className = "card-header";

    const meta = document.createElement("div");
    meta.className = "card-meta";

    if (c.isDefault) {
      const badge = document.createElement("span");
      badge.className = "badge-default";
      badge.innerHTML = `${ICONS.star}<span>Mặc định</span>`;
      meta.appendChild(badge);
    } else {
      const spacer = document.createElement("span");
      meta.appendChild(spacer);
    }

    if (companies.length > 1) {
      const counter = document.createElement("span");
      counter.className = "company-counter";
      counter.textContent = `Công ty ${selectedIndex + 1} / ${companies.length}`;
      meta.appendChild(counter);
    }

    const title = document.createElement("h2");
    title.className = "company-name";
    title.textContent = c.name || "(Chưa có tên công ty)";

    header.append(meta, title);
    card.appendChild(header);

    // Highlighted Tax ID Hero
    if (c.taxId) {
      const taxHero = document.createElement("div");
      taxHero.className = "tax-hero";
      taxHero.setAttribute("role", "button");
      taxHero.setAttribute("tabindex", "0");

      const taxLeft = document.createElement("div");
      const taxLbl = document.createElement("div");
      taxLbl.className = "tax-hero-label";
      taxLbl.textContent = "Mã số thuế (MST)";
      const taxVal = document.createElement("div");
      taxVal.className = "tax-hero-value";
      taxVal.textContent = c.taxId;
      taxLeft.append(taxLbl, taxVal);

      const copyPill = document.createElement("span");
      copyPill.className = "copy-pill";
      copyPill.innerHTML = `${ICONS.copy}<span>Copy</span>`;

      const copyTax = () => {
        copyText(c.taxId, "Đã copy Mã số thuế");
        flashCopiedPill(copyPill);
      };
      taxHero.addEventListener("click", copyTax);
      taxHero.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          copyTax();
        }
      });

      taxHero.append(taxLeft, copyPill);
      card.appendChild(taxHero);
    }

    // Other Fields
    const fields = document.createElement("div");
    fields.className = "field-list";

    const fieldConfigs = [
      { label: "Tên công ty", value: c.name, icon: ICONS.building },
      { label: "Địa chỉ", value: c.address, icon: ICONS.pin },
      { label: "Email nhận hóa đơn", value: c.email, icon: ICONS.mail },
      { label: "Số điện thoại", value: c.phone, icon: ICONS.phone, alwaysShow: true },
    ];

    fieldConfigs.forEach(({ label, value, icon, alwaysShow }) => {
      if (!value && !alwaysShow) return;
      fields.appendChild(createFieldRow(label, value, icon));
    });

    card.appendChild(fields);

    if (c.note) {
      const note = document.createElement("p");
      note.className = "field-note";
      note.textContent = `Ghi chú: ${c.note}`;
      card.appendChild(note);
    }

    // Actions
    const actions = document.createElement("div");
    actions.className = "card-actions";

    const copyAllBtn = document.createElement("button");
    copyAllBtn.type = "button";
    copyAllBtn.className = "btn btn-primary";
    copyAllBtn.innerHTML = `${ICONS.copy}<span>Copy tất cả</span>`;
    copyAllBtn.addEventListener("click", () => {
      copyText(formatCompanyText(c), "Đã copy toàn bộ thông tin");
    });

    const showBtn = document.createElement("button");
    showBtn.type = "button";
    showBtn.className = "btn btn-secondary";
    showBtn.innerHTML = `${ICONS.maximize}<span>Phóng to</span>`;
    showBtn.addEventListener("click", () => openShowCard(c));

    const qrBtn = document.createElement("button");
    qrBtn.type = "button";
    qrBtn.className = "btn btn-secondary";
    qrBtn.innerHTML = `${ICONS.qr}<span>QR</span>`;
    qrBtn.setAttribute("aria-label", `Tạo mã QR cho ${c.name}`);
    qrBtn.addEventListener("click", () => openQrModal(c));

    actions.append(copyAllBtn, showBtn, qrBtn);
    card.appendChild(actions);

    return card;
  }

  function createFieldRow(label, value, iconSvg) {
    const row = document.createElement("div");
    row.className = `field-row${value ? "" : " is-empty"}`;

    const iconBox = document.createElement("div");
    iconBox.className = "field-icon";
    iconBox.innerHTML = iconSvg || ICONS.building;

    const content = document.createElement("div");
    content.className = "field-content";

    const lbl = document.createElement("div");
    lbl.className = "field-label";
    lbl.textContent = label;

    const val = document.createElement("div");
    val.className = `field-value${value ? "" : " is-placeholder"}`;

    if (!value) {
      val.textContent = "Chưa cập nhật";
      content.append(lbl, val);
      row.append(iconBox, content);
      return row;
    }

    val.textContent = value;
    content.append(lbl, val);

    row.setAttribute("role", "button");
    row.setAttribute("tabindex", "0");

    const pill = document.createElement("span");
    pill.className = "copy-pill";
    pill.innerHTML = `${ICONS.copy}<span>Copy</span>`;

    const handleCopy = () => {
      copyText(value, `Đã copy ${label}`);
      flashCopiedPill(pill);
    };
    row.addEventListener("click", handleCopy);
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleCopy();
      }
    });

    row.append(iconBox, content, pill);
    return row;
  }

  function flashCopiedPill(pill) {
    if (!pill) return;
    pill.classList.add("copied");
    pill.innerHTML = `${ICONS.check}<span>Đã copy</span>`;
    clearTimeout(pill._timer);
    pill._timer = setTimeout(() => {
      pill.classList.remove("copied");
      pill.innerHTML = `${ICONS.copy}<span>Copy</span>`;
    }, 1500);
  }

  function openShowCard(company) {
    els.showCardBody.innerHTML = "";

    const items = [
      { label: "Mã số thuế", value: company.taxId, isTax: true },
      { label: "Tên công ty", value: company.name },
      { label: "Địa chỉ", value: company.address },
      { label: "Email nhận hóa đơn", value: company.email },
      { label: "Số điện thoại", value: company.phone, alwaysShow: true },
      { label: "Ghi chú", value: company.note },
    ];

    items.forEach(({ label, value, isTax, alwaysShow }) => {
      if (!value && !alwaysShow) return;
      const box = document.createElement("div");
      const lbl = document.createElement("div");
      lbl.className = "show-item-label";
      lbl.textContent = label;
      const val = document.createElement("div");
      val.className = `show-item-value${isTax ? " is-tax" : ""}`;
      if (!value) {
        val.textContent = "Chưa cập nhật";
        val.style.color = "#94a3b8";
        val.style.fontStyle = "italic";
        val.style.fontWeight = "500";
      } else {
        val.textContent = value;
      }
      box.append(lbl, val);
      els.showCardBody.appendChild(box);
    });

    els.showCardModal.classList.remove("hidden");
  }

  function closeShowCard() {
    els.showCardModal.classList.add("hidden");
  }

  function openQrModal(company) {
    els.qrCompanyName.textContent = company.name;
    try {
      const text = formatCompanyText(company);
      els.qrContainer.innerHTML = window.SimpleQR.createSvg(text);
    } catch (err) {
      els.qrContainer.textContent = err.message || "Không thể tạo mã QR";
    }
    els.qrModal.classList.remove("hidden");
  }

  function closeQrModal() {
    els.qrModal.classList.add("hidden");
  }

  function formatCompanyText(c) {
    const lines = [];
    if (c.name) lines.push(`Tên công ty: ${c.name}`);
    if (c.taxId) lines.push(`MST: ${c.taxId}`);
    if (c.address) lines.push(`Địa chỉ: ${c.address}`);
    if (c.email) lines.push(`Email nhận HĐ: ${c.email}`);
    lines.push(`SĐT: ${c.phone || "Chưa cập nhật"}`);
    if (c.note) lines.push(`Ghi chú: ${c.note}`);
    return lines.join("\n");
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast("Không thể copy, vui lòng thử lại");
    }
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("show");
    }, 2200);
  }

  function formatTime(ts) {
    try {
      return new Date(ts).toLocaleString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit",
      });
    } catch {
      return "";
    }
  }

  window.__InvoiceApp = { parseCompaniesFromCsv };

  document.addEventListener("DOMContentLoaded", init);
})();
