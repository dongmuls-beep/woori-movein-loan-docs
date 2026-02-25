const state = {
  mainTab: "debtor",
  incomeType: "salary"
};

const mainTabs = [
  { id: "debtor", label: "채무자" },
  { id: "joint", label: "공동명의인 (담보제공자)" },
  { id: "gift", label: "증여 - 공동명의 (추가준비)" },
  { id: "income", label: "소득 서류 준비" }
];

const debtorRows = [
  {
    category: "1. 신분증 / 인감도장",
    prepare: "주민등록증, 운전면허증",
    caution: "-",
    issuer: "본인소지"
  },
  {
    category: "2. 공급계약서 원본 (+ 증여 계약서 (공동명의) 포함)",
    prepare: "원본(또는 사본) / 전자계약서 출력본",
    caution: "중도금대출 받은 경우는 지점에서 원본 보관중",
    issuer: "본인소지"
  },
  {
    category: "3. 부동산 실거래 신고필증 (고양장항A2-입주아파트)",
    prepare: "국토부 부동산거래관리시스템(신고이력조회)",
    caution: "-",
    issuer: "국토교통부"
  },
  {
    category: "4. 주민등록 등본 2통 + 주민등록 초본 2통",
    prepare: "등본 2통 + 초본 2통",
    caution: "주민번호 등 공란없이 [RED]상세[/RED]로 발급",
    issuer: "주민센터, 정부24"
  },
  {
    category: "5. 가족관계증명서 2통",
    prepare: "가족관계증명서 2통",
    caution: "주민번호 등 공란없이 [RED]상세[/RED]로 발급",
    issuer: "주민센터, 인터넷이용"
  },
  {
    category: "6. 인감증명서 2통",
    prepare: "인감증명서 2통",
    caution: "발급용도 미기재로 발급",
    issuer: "주민센터"
  },
  {
    category: "7. 건강보험공단 <자격득실확인서>",
    prepare: "자격득실확인서",
    caution: "▶ 전체(직장+지역) 나오도록 발급\n▶ 부부소득합산시 -> 모두 발급",
    issuer: "건강보험공단, 주민센터"
  },
  {
    category: "8. 전입세대 확인서 + 외국인체류확인서 : 주소확정시 '발급'",
    prepare: "입주아파트에 전입세대가 없음을 확인하는 서류",
    caution:
      "[BLUE]▶ 도로명주소[/BLUE] : 고양시 장항지구 A2 @ 동-호수\n" +
      "[BLUE]▶ 지번 주소[/BLUE] : 고양시 장항동 장항지구 A2 @ 동-호수\n" +
      "[STRONG]주민센터 방문 : [/STRONG][RED]신분증 + 공급계약서[/RED] 꼭 지참",
    issuer: "주민센터 (공급계약서 지참 방문)"
  }
];

const jointRows = [
  {
    category: "신분증 / 인감도장",
    prepare: "공동인(담보제공자) : 주민등록증, 운전면허증",
    caution: "-",
    issuer: "본인소지"
  },
  {
    category: "추가 제출서류",
    prepare: "등본 2통(부부 세대분리경우만 발급) / 가족관계증명서 1통 / 초본 2통 / 인감증명서 2통",
    caution: "-",
    issuer: "주민센터"
  }
];

const giftRows = [
  {
    category: "증여",
    prepare: "증여계약서 원본 (공동명의 포함)",
    caution: "증여(공동명의 변경 포함)하신 분",
    issuer: "관할구청 검인필"
  }
];

const incomeGroups = {
  salary: {
    label: "1. 급여소득자",
    rows: [
      {
        category: "① 필수",
        prepare: "재직증명서",
        caution: "최근 1개월내 발급",
        issuer: "재직회사"
      },
      {
        category: "② 해당",
        prepare: "2024, 2025년도 근로소득 원천징수영수증 (또는 소득금액증명원)",
        caution: "[RED]★ 현직장 2024년 이전에 입사자[/RED] : 24 + 25년도 최근 2개년치 발급",
        issuer: "근로소득원천징수(부)증: 재직회사(회사직인필수) / 갑근세: 회사담당세무사 / 소득금액증명원: 국세청 홈택스, 세무서"
      },
      {
        category: "③ 해당",
        prepare: "현재 직장의 갑종근로 소득세 확인서 (또는 근로소득 원천징수부)",
        caution: "[BLUE]★ 현직장 2024년 이후에 복직/이직/입사자[/BLUE] : '24 ~ '26년도 발급(월급여 확인용)",
        issuer: "재직회사"
      }
    ]
  },
  business: {
    label: "2. 사업소득자",
    rows: [
      {
        category: "① 필수",
        prepare: "사업자등록증 사본 / 위촉(재직)증명서",
        caution: "세무서발급의 (사업자등록증원본)도 가능",
        issuer: "본인 / 재직회사"
      },
      {
        category: "② 해당",
        prepare: "2023, 2024년도 소득금액증명원",
        caution: "최근 2개년치",
        issuer: "국세청홈택스 / 세무서"
      },
      {
        category: "③ 해당",
        prepare: "사업소득 원천징수영수증 or 지급조서",
        caution: "2024년 이후 현재까지 위촉(회사소속 사업활동)이신 분 (최근 2개년치)",
        issuer: "소속 회사"
      }
    ]
  },
  pension: {
    label: "3. 연금수급자",
    rows: [
      {
        category: "① 필수",
        prepare: "연금증서 / 연금수급권자확인서",
        caution: "공무원, 군인, 사학, 국민 등 (공적연금만 해당)",
        issuer: "해당 연금기관"
      },
      {
        category: "② 필수",
        prepare: "+ 연금수급 통장",
        caution: "최근 2개년치 수령내역 발급",
        issuer: "수급 은행"
      }
    ]
  },
  none: {
    label: "4. 무소득자",
    rows: [
      {
        category: "① 해당필수",
        prepare:
          "1. 사실증명원\n" +
          "2. 퇴직 / 해촉증명서 (최근 퇴직시)\n" +
          "3. 폐업 사실증명원 (최근 폐업시)\n" +
          "4. 자격득실확인서 (직장인 피부양자)",
        caution:
          "> 1. 사실증명원\n" +
          "- 지역세대주, 지역세대원만 해당\n" +
          "A. 최근년도 소득신고사실 없음\n" +
          "B. 현재 사업자등록사실 없음 (필요시)",
        issuer: "1,3 - 국세청홈택스/세무서\n2 - 퇴직회사\n4 - 건강보험공단 1577-1000"
      },
      {
        category: "② 해당",
        prepare: "건강보험료 납부확인서 (지역세대주)",
        caution: "[RED]최근 6개월치[/RED] 미납분 없이 발급 (지역세대주만 해당)",
        issuer: "건강보험공단 1577-1000"
      },
      {
        category: "③ 해당",
        prepare: "2025년도 카드사용 확인서 (연말정산 소득공제용)",
        caution: "무소득자 모두해당 (최근년도 기준)",
        issuer: "국세청홈택스"
      }
    ]
  }
};

const quickLinks = [
  { label: "정부24 : www.gov.kr", url: "https://www.gov.kr" },
  { label: "국토부 실거래 : https://rtms.molit.go.kr", url: "https://rtms.molit.go.kr" },
  { label: "국민연금관리공단 : ☎ 1355", url: "https://www.nps.or.kr" },
  { label: "건강보험공단 : ☎ 1577-1000 / https://minwon.nhis.or.kr", url: "https://minwon.nhis.or.kr" },
  { label: "국세청홈택스 : www.hometax.go.kr", url: "https://www.hometax.go.kr" },
  {
    label: "법원 전자가족관계등록시스템 : 가족관계/혼인관계 증명서 발급처",
    url: "https://efamily.scourt.go.kr/index.jsp"
  }
];

const columns = [
  { key: "category", label: "구분" },
  { key: "prepare", label: "준비서류" },
  { key: "caution", label: "준비시 유의사항" },
  { key: "issuer", label: "발급기관" }
];

const incomeTabItems = Object.entries(incomeGroups).map(([id, group]) => ({
  id,
  label: group.label
}));

const mobileRefs = {
  mainMenuToggle: document.getElementById("mainMenuToggle"),
  incomeMenuToggle: document.getElementById("incomeMenuToggle"),
  mainMenuDrawer: document.getElementById("mainMenuDrawer"),
  incomeMenuDrawer: document.getElementById("incomeMenuDrawer"),
  mainMenuList: document.getElementById("mainMenuList"),
  incomeMenuList: document.getElementById("incomeMenuList"),
  currentMainMenu: document.getElementById("currentMainMenu"),
  currentIncomeMenu: document.getElementById("currentIncomeMenu")
};

function getMainTabLabel(tabId = state.mainTab) {
  return mainTabs.find((tab) => tab.id === tabId)?.label || "";
}

function getIncomeTabLabel(groupId = state.incomeType) {
  return incomeGroups[groupId]?.label || "";
}

function renderDrawerMenu(container, options, activeId, onSelect) {
  if (!container) return;

  container.innerHTML = "";
  options.forEach((item) => {
    const btn = el("button");
    btn.type = "button";
    btn.className = item.id === activeId ? "active" : "";
    btn.textContent = item.label;
    btn.setAttribute("aria-current", item.id === activeId ? "page" : "false");
    btn.addEventListener("click", () => onSelect(item.id));
    container.appendChild(btn);
  });
}

function setDrawer(drawer, button, isOpen) {
  if (!drawer || !button) return;

  if (isOpen) {
    drawer.classList.add("open");
    button.setAttribute("aria-expanded", "true");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  } else {
    drawer.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
    const anyOpen = document.querySelector(".menu-drawer.open") !== null;
    if (!anyOpen) {
      document.body.style.overflow = "";
    }
  }
}

function closeMenus() {
  setDrawer(mobileRefs.mainMenuDrawer, mobileRefs.mainMenuToggle, false);
  setDrawer(mobileRefs.incomeMenuDrawer, mobileRefs.incomeMenuToggle, false);
}

function openMainMenu() {
  closeMenus();
  setDrawer(mobileRefs.mainMenuDrawer, mobileRefs.mainMenuToggle, true);
}

function openIncomeMenu() {
  if (state.mainTab !== "income") return;
  closeMenus();
  setDrawer(mobileRefs.incomeMenuDrawer, mobileRefs.incomeMenuToggle, true);
}

function syncMobileNavigation() {
  const { currentMainMenu, currentIncomeMenu, incomeMenuToggle, incomeMenuList, mainMenuList } = mobileRefs;

  if (currentMainMenu) {
    currentMainMenu.textContent = getMainTabLabel();
  }

  if (currentIncomeMenu) {
    currentIncomeMenu.textContent =
      state.mainTab === "income" ? getIncomeTabLabel() : "메인 메뉴에서만 사용";
  }

  renderDrawerMenu(mainMenuList, mainTabs, state.mainTab, (id) => {
    state.mainTab = id;
    if (id !== "income") {
      state.incomeType = "salary";
    }
    closeMenus();
    render();
  });

  if (incomeMenuList) {
    if (state.mainTab === "income") {
      renderDrawerMenu(incomeMenuList, incomeTabItems, state.incomeType, (id) => {
        state.incomeType = id;
        closeMenus();
        render();
      });
      incomeMenuToggle?.classList.remove("menu-button-disabled");
      incomeMenuToggle?.classList.remove("menu-button-hidden");
      incomeMenuToggle?.removeAttribute("disabled");
    } else {
      incomeMenuList.innerHTML = "";
      incomeMenuToggle?.classList.add("menu-button-disabled");
      incomeMenuToggle?.classList.add("menu-button-hidden");
      incomeMenuToggle?.setAttribute("disabled", "true");
      setDrawer(mobileRefs.incomeMenuDrawer, mobileRefs.incomeMenuToggle, false);
    }
  }
}

function bindMobileMenus() {
  if (mobileRefs.mainMenuToggle && mobileRefs.mainMenuDrawer) {
    mobileRefs.mainMenuToggle.addEventListener("click", () => {
      const isOpen = mobileRefs.mainMenuDrawer.classList.contains("open");
      if (isOpen) {
        closeMenus();
      } else {
        openMainMenu();
      }
    });
  }

  if (mobileRefs.incomeMenuToggle && mobileRefs.incomeMenuDrawer) {
    mobileRefs.incomeMenuToggle.addEventListener("click", () => {
      if (mobileRefs.incomeMenuToggle.disabled) return;
      const isOpen = mobileRefs.incomeMenuDrawer.classList.contains("open");
      if (isOpen) {
        closeMenus();
      } else {
        openIncomeMenu();
      }
    });
  }

  document.querySelectorAll("[data-drawer-close]").forEach((backdrop) => {
    backdrop.addEventListener("click", () => closeMenus());
  });

  document.querySelectorAll(".menu-drawer").forEach((drawer) => {
    drawer.addEventListener("click", (event) => {
      if (event.target === drawer) {
        closeMenus();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenus();
    }
  });
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function toHtml(rawText) {
  const safe = escapeHtml(rawText || "");
  return safe
    .replace(/\[RED\]([\s\S]*?)\[\/RED\]/g, '<span class="txt-red">$1</span>')
    .replace(/\[BLUE\]([\s\S]*?)\[\/BLUE\]/g, '<span class="txt-blue">$1</span>')
    .replace(/\[STRONG\]([\s\S]*?)\[\/STRONG\]/g, '<span class="txt-strong">$1</span>')
    .replace(/\[NOTE\]([\s\S]*?)\[\/NOTE\]/g, '<span class="txt-note">$1</span>')
    .replace(/\n/g, "<br>");
}

function renderMainTabs() {
  const tabsRoot = document.getElementById("mainTabs");
  tabsRoot.innerHTML = "";

  mainTabs.forEach((tab) => {
    const button = el("button");
    button.type = "button";
    button.className = state.mainTab === tab.id ? "active" : "";
    button.setAttribute("aria-current", state.mainTab === tab.id ? "page" : "false");
    button.textContent = tab.label;
    button.addEventListener("click", () => {
      state.mainTab = tab.id;
      render();
    });
    tabsRoot.appendChild(button);
  });
}

function buildDesktopTable(rows) {
  const table = el("table", "doc-table");
  const thead = el("thead");
  const headRow = el("tr");

  columns.forEach((column) => {
    const th = el("th");
    th.textContent = column.label;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);

  const tbody = el("tbody");
  rows.forEach((row) => {
    const tr = el("tr");
    columns.forEach((column) => {
      const td = el("td");
      td.innerHTML = toHtml(row[column.key]);
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });

  table.append(thead, tbody);
  return table;
}

function buildMobileRows(rows) {
  const wrap = el("div", "mobile-rows");

  rows.forEach((row) => {
    const card = el("article", "row-card");
    columns.forEach((column) => {
      const field = el("div", "row-field");
      const label = el("strong", "field-label", column.label);
      const value = el("div", "field-value");
      value.innerHTML = toHtml(row[column.key]);
      field.append(label, value);
      card.appendChild(field);
    });
    wrap.appendChild(card);
  });

  return wrap;
}

function renderRowsBlock(container, rows) {
  container.appendChild(buildMobileRows(rows));
  container.appendChild(buildDesktopTable(rows));
}

function createSection(sectionClass, title, subtitle) {
  const section = el("section", `section-card ${sectionClass}`);
  const banner = el("div", "section-banner");
  banner.textContent = title;
  const sub = el("p", "section-sub");
  sub.textContent = subtitle;
  section.append(banner, sub);
  return section;
}

function renderDebtor() {
  const root = document.getElementById("content");
  root.innerHTML = "";
  const section = createSection(
    "section-debtor",
    "채무자",
    "주민번호 공란 없이 상세 발급 기준 / 최근 1개월 내 발급본 제출"
  );
  renderRowsBlock(section, debtorRows);
  root.appendChild(section);
}

function renderJoint() {
  const root = document.getElementById("content");
  root.innerHTML = "";
  const section = createSection(
    "section-joint",
    "공동명의인 (담보제공자)",
    "공동인(담보제공자) 기준 제출서류"
  );
  renderRowsBlock(section, jointRows);
  root.appendChild(section);
}

function renderGift() {
  const root = document.getElementById("content");
  root.innerHTML = "";
  const section = createSection(
    "section-gift",
    "증여 - 공동명의 (추가준비)",
    "증여(공동명의 변경 포함) 대상자 추가 제출"
  );
  renderRowsBlock(section, giftRows);
  root.appendChild(section);
}

function renderIncomeTabs(parent) {
  const tabWrap = el("div", "income-tabs");
  Object.keys(incomeGroups).forEach((groupId) => {
    const group = incomeGroups[groupId];
    const button = el("button");
    button.type = "button";
    button.className = groupId === state.incomeType ? "active" : "";
    button.setAttribute("aria-current", groupId === state.incomeType ? "page" : "false");
    button.textContent = group.label;
    button.addEventListener("click", () => {
      state.incomeType = groupId;
      render();
    });
    tabWrap.appendChild(button);
  });
  parent.appendChild(tabWrap);
}

function renderIncome() {
  const root = document.getElementById("content");
  root.innerHTML = "";

  const section = createSection(
    "section-income",
    "소득 서류 준비",
    "아래사항 소득에 해당하는 경우로 준비요망"
  );

  renderIncomeTabs(section);
  renderRowsBlock(section, incomeGroups[state.incomeType].rows);
  root.appendChild(section);
}

function renderQuickLinks() {
  const target = document.getElementById("quickLinks");
  target.innerHTML = "";

  quickLinks.forEach((item) => {
    const a = el("a", "quick-link");
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noreferrer";
    a.textContent = item.label;
    target.appendChild(a);
  });
}

function render() {
  renderMainTabs();
  if (state.mainTab === "debtor") {
    renderDebtor();
    syncMobileNavigation();
    return;
  }
  if (state.mainTab === "joint") {
    renderJoint();
    syncMobileNavigation();
    return;
  }
  if (state.mainTab === "gift") {
    renderGift();
    syncMobileNavigation();
    return;
  }
  renderIncome();
  syncMobileNavigation();
}

bindMobileMenus();
renderQuickLinks();
render();
