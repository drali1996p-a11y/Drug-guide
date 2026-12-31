let activeCategory = "all", activeOrgan = null, onlyFavorites = false, searchQuery = "";
let selectedBodyOrgan = "heart", interSelectedIndices = [], deferredInstallPrompt = null;
let favorites = JSON.parse(localStorage.getItem("drug_guide_favs") || "[]");

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2300);
}

function initApp() {
  const savedTheme = localStorage.getItem("drug_guide_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.getElementById("themeBtn").textContent = savedTheme === "dark" ? "☀️" : "🌙";
  document.getElementById("appTitle").textContent = APP_CONFIG.appName;
  document.getElementById("copyrightText").textContent = `© ${APP_CONFIG.year} جميع الحقوق محفوظة لـ ${APP_CONFIG.ownerName}`;
  document.getElementById("signatureBox").textContent = `التوقيع: ${APP_CONFIG.signature}`;
  document.getElementById("aboutOwner").textContent = `جميع الحقوق محفوظة باسم: ${APP_CONFIG.ownerName} (${APP_CONFIG.year}).`;
  document.getElementById("aboutSignature").textContent = APP_CONFIG.signature;
  document.getElementById("donationMethods").innerHTML = APP_CONFIG.donationMethods.map(m => `<div class="donation-item"><strong>${m.title}:</strong><br>${m.value}</div>`).join("");
  document.getElementById("ageTarget").value = new Date().toISOString().split("T")[0];

  renderCategories(); renderOrgans(); renderDrugs(); renderBodyOrganButtons(); selectBodyOrgan("heart");

  document.getElementById("searchInput").addEventListener("input", e => { searchQuery = e.target.value.trim().toLowerCase(); renderDrugs(); });
  const interInput = document.getElementById("interSearchInput");
  interInput.addEventListener("input", () => renderInteractionDropdown(interInput.value));
  interInput.addEventListener("focus", () => renderInteractionDropdown(interInput.value));
  document.addEventListener("click", e => { if (!e.target.closest("#tab-interactions")) document.getElementById("interDropdown").classList.remove("open"); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal("donateModal"); closeModal("aboutModal"); } });
}

function toggleTheme() {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("drug_guide_theme", next);
  document.getElementById("themeBtn").textContent = next === "dark" ? "☀️" : "🌙";
}

window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstallPrompt = e; document.getElementById("installBtn").style.display = "inline-flex"; });
async function installPWA() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  const { outcome } = await deferredInstallPrompt.userChoice;
  if (outcome === "accepted") { document.getElementById("installBtn").style.display = "none"; showToast("تم تثبيت التطبيق بنجاح!"); }
  deferredInstallPrompt = null;
}

function switchMainTab(tabId) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("active", b.getAttribute("data-tab") === tabId));
  document.getElementById(tabId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleFav(idx) {
  const name = DRUGS_DB[idx].nameAr, pos = favorites.indexOf(name);
  if (pos > -1) { favorites.splice(pos, 1); showToast("تمت الإزالة من المفضلة"); }
  else { favorites.push(name); showToast("تمت الإضافة للمفضلة ⭐"); }
  localStorage.setItem("drug_guide_favs", JSON.stringify(favorites));
  renderOrgans(); renderDrugs();
  if (document.getElementById("tab-body").classList.contains("active")) selectBodyOrgan(selectedBodyOrgan);
}

function copyDrug(idx) {
  const d = DRUGS_DB[idx];
  const text = `💊 ${d.nameAr} (${d.nameEn})\nالتصنيف: ${d.scientificClass}\nالجرعة: ${d.dosage}\nملاحظات: ${d.notes}`;
  navigator.clipboard?.writeText(text).then(() => showToast("تم نسخ الدواء 📋")).catch(() => showToast("تعذر النسخ"));
}

function renderCategories() {
  document.getElementById("categoryGrid").innerHTML = CATEGORIES.map(cat => {
    const count = cat.id === "all" ? DRUGS_DB.length : DRUGS_DB.filter(d => d.category === cat.id).length;
    return `<div class="cat-card ${activeCategory === cat.id ? 'active' : ''}" onclick="selectCategory('${cat.id}')"><span class="cat-icon">${cat.icon}</span><span class="cat-title">${cat.name}</span><span class="cat-count">(${count})</span></div>`;
  }).join("");
}

function renderOrgans() {
  const favChip = `<button class="chip chip-fav ${onlyFavorites ? 'active' : ''}" onclick="toggleFavFilter()">⭐ المفضلة (${favorites.length})</button>`;
  document.getElementById("organChips").innerHTML = favChip + ORGANS.map(o => `<button class="chip ${activeOrgan === o.id ? 'active' : ''}" onclick="toggleOrgan('${o.id}')">${o.name}</button>`).join("");
}

function selectCategory(id) { activeCategory = id; renderCategories(); renderDrugs(); }
function toggleOrgan(id) { activeOrgan = activeOrgan === id ? null : id; renderOrgans(); renderDrugs(); }
function toggleFavFilter() { onlyFavorites = !onlyFavorites; renderOrgans(); renderDrugs(); }
function resetFilters() { activeCategory = "all"; activeOrgan = null; onlyFavorites = false; searchQuery = ""; document.getElementById("searchInput").value = ""; renderCategories(); renderOrgans(); renderDrugs(); }

function createDrugCardHTML(drug, highlightOrgan) {
  const idx = DRUGS_DB.indexOf(drug), isFav = favorites.includes(drug.nameAr), isBest = highlightOrgan && drug.bestForOrgans.includes(highlightOrgan);
  const catName = CATEGORIES.find(c => c.id === drug.category)?.name || "";
  const organLabels = drug.organs.map(id => { const n = ORGANS.find(o => o.id === id)?.name; return n ? `<span class="organ-tag">${n}</span>` : ""; }).join("");
  return `<article class="drug-card ${isBest ? 'best-match' : ''}">
    ${isBest ? `<span class="best-badge">★ الأنسب لهذا الموضع</span>` : ""}
    <div class="drug-top-row"><div><div class="drug-name">${drug.nameAr}</div><div class="drug-en">${drug.nameEn}</div></div>
    <div class="drug-actions"><button class="icon-btn ${isFav ? 'fav-on' : ''}" onclick="toggleFav(${idx})">${isFav ? '★' : '☆'}</button><button class="icon-btn" onclick="copyDrug(${idx})">📋</button></div></div>
    <div class="drug-class">${catName} • ${drug.scientificClass}</div>
    <div class="info-block"><strong>الجرعة القياسية:</strong><br>${drug.dosage}</div>
    <div class="info-block" style="border-right-color:#64748b;"><strong>ملاحظات:</strong><br>${drug.notes}</div>
    ${organLabels ? `<div class="organs-tags">${organLabels}</div>` : ""}
  </article>`;
}

function renderDrugs() {
  let filtered = DRUGS_DB.filter(d => {
    if (activeCategory !== "all" && d.category !== activeCategory) return false;
    if (activeOrgan && !d.organs.includes(activeOrgan)) return false;
    if (onlyFavorites && !favorites.includes(d.nameAr)) return false;
    if (searchQuery) {
      const cat = CATEGORIES.find(c => c.id === d.category)?.name || "";
      const orgs = d.organs.map(id => ORGANS.find(o => o.id === id)?.name || "").join(" ");
      return `${d.nameAr} ${d.nameEn} ${d.scientificClass} ${d.dosage} ${d.notes} ${d.keywords} ${cat} ${orgs}`.toLowerCase().includes(searchQuery);
    }
    return true;
  });
  if (activeOrgan) filtered.sort((a, b) => (b.bestForOrgans.includes(activeOrgan) ? 1 : 0) - (a.bestForOrgans.includes(activeOrgan) ? 1 : 0));
  document.getElementById("resultsTitle").textContent = (CATEGORIES.find(c => c.id === activeCategory)?.name || "جميع الأقسام") + (activeOrgan ? ` ← ${ORGANS.find(o => o.id === activeOrgan)?.name}` : "") + (onlyFavorites ? " (المفضلة)" : "");
  document.getElementById("resultsCount").textContent = `النتائج: ${filtered.length}`;
  document.getElementById("drugsGrid").innerHTML = filtered.length ? filtered.map(d => createDrugCardHTML(d, activeOrgan)).join("") : `<p style="grid-column:1/-1;text-align:center;padding:30px;color:var(--muted);">لا توجد نتائج مطابقة.</p>`;
}

function setBodyView(v) {
  document.getElementById("svgFront").style.display = v === "front" ? "block" : "none";
  document.getElementById("svgBack").style.display = v === "back" ? "block" : "none";
  document.getElementById("btnFrontView").classList.toggle("active", v === "front");
  document.getElementById("btnBackView").classList.toggle("active", v === "back");
}

function renderBodyOrganButtons() {
  document.getElementById("bodyOrganButtons").innerHTML = ORGANS.map(o => `<button class="chip ${selectedBodyOrgan === o.id ? 'active' : ''}" onclick="selectBodyOrgan('${o.id}')">${o.name}</button>`).join("");
}

function selectBodyOrgan(id) {
  selectedBodyOrgan = id;
  document.querySelectorAll(".organ-zone").forEach(el => el.classList.toggle("selected", el.getAttribute("data-organ") === id));
  renderBodyOrganButtons();
  const name = ORGANS.find(o => o.id === id)?.name || "";
  document.getElementById("bodySelectedLabel").textContent = `✅ العضو المحدد: ${name}`;
  document.getElementById("bodyResultsTitle").textContent = `أدوية: ${name}`;
  let list = DRUGS_DB.filter(d => d.organs.includes(id)).sort((a, b) => (b.bestForOrgans.includes(id) ? 1 : 0) - (a.bestForOrgans.includes(id) ? 1 : 0));
  document.getElementById("bodyResultsCount").textContent = `النتائج: ${list.length}`;
  document.getElementById("bodyDrugsGrid").innerHTML = list.map(d => createDrugCardHTML(d, id)).join("");
}

function renderInteractionDropdown(q) {
  q = (q || "").trim().toLowerCase();
  const dd = document.getElementById("interDropdown");
  const matches = DRUGS_DB.map((d, idx) => ({ d, idx })).filter(m => !interSelectedIndices.includes(m.idx) && (`${m.d.nameAr} ${m.d.nameEn} ${m.d.keywords}`.toLowerCase().includes(q))).slice(0, 15);
  if (!matches.length) { dd.classList.remove("open"); return; }
  dd.innerHTML = matches.map(m => `<div class="dropdown-item" onclick="addInteractionDrug(${m.idx})"><span><strong>${m.d.nameAr}</strong></span><span style="color:var(--muted);direction:ltr;">${m.d.nameEn}</span></div>`).join("");
  dd.classList.add("open");
}

function addInteractionDrug(idx) { if (!interSelectedIndices.includes(idx)) { interSelectedIndices.push(idx); document.getElementById("interSearchInput").value = ""; document.getElementById("interDropdown").classList.remove("open"); renderInteractionUI(); } }
function removeInteractionDrug(pos) { interSelectedIndices.splice(pos, 1); renderInteractionUI(); }
function clearInteractionDrugs() { interSelectedIndices = []; renderInteractionUI(); }
function loadPresetInteraction(names) { interSelectedIndices = names.map(n => DRUGS_DB.findIndex(d => d.nameAr === n)).filter(i => i > -1); renderInteractionUI(); }

function renderInteractionUI() {
  const tray = document.getElementById("selectedDrugsTray"), area = document.getElementById("interactionResultsArea");
  if (!interSelectedIndices.length) { tray.innerHTML = `<span style="color:var(--muted);font-size:0.85rem;">لم يتم اختيار أدوية بعد...</span>`; area.innerHTML = ""; return; }
  const sel = interSelectedIndices.map(i => DRUGS_DB[i]);
  tray.innerHTML = sel.map((d, p) => `<span class="selected-pill">${d.nameAr}<button onclick="removeInteractionDrug(${p})">×</button></span>`).join("");
  if (sel.length < 2) { area.innerHTML = `<div class="interaction-card sev-minor">أضف دواءً ثانياً على الأقل للفحص.</div>`; return; }

  let findings = [];
  for (let i = 0; i < sel.length; i++) for (let j = i + 1; j < sel.length; j++) {
    INTERACTION_RULES.forEach(r => {
      if ((sel[i].interactionTags.includes(r.tagA) && sel[j].interactionTags.includes(r.tagB)) || (sel[i].interactionTags.includes(r.tagB) && sel[j].interactionTags.includes(r.tagA))) findings.push({ d1: sel[i], d2: sel[j], rule: r });
    });
  }
  const order = { major: 1, moderate: 2, minor: 3 };
  findings.sort((a, b) => order[a.rule.severity] - order[b.rule.severity]);
  const labels = { major: "تداخل خطير (Major)", moderate: "تداخل متوسط (Moderate)", minor: "تداخل بسيط (Minor)" };
  area.innerHTML = !findings.length
    ? `<div class="interaction-card sev-safe"><span class="sev-badge badge-safe">✓ لا توجد تداخلات مسجلة</span><h3>التركيبة المختارة آمنة ضمن قاعدة البيانات الحالية</h3></div>`
    : findings.map(f => `<div class="interaction-card sev-${f.rule.severity}"><span class="sev-badge badge-${f.rule.severity}">${labels[f.rule.severity]}</span><h3>${f.d1.nameAr} ⟷ ${f.d2.nameAr}</h3><div style="font-weight:700;margin:4px 0;">${f.rule.title}</div><p style="font-size:0.86rem;">${f.rule.detail}</p></div>`).join("");
}

function switchCalcTab(id, btn) {
  document.querySelectorAll(".calc-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".calc-tab").forEach(t => t.classList.remove("active"));
  document.getElementById(id).classList.add("active"); btn.classList.add("active");
}

function calcAge() {
  const dobV = document.getElementById("ageDob").value, tgtV = document.getElementById("ageTarget").value;
  if (!dobV || !tgtV) return alert("أدخل التاريخين.");
  const dob = new Date(dobV), tgt = new Date(tgtV);
  if (dob > tgt) return alert("تاريخ الميلاد يجب أن يسبق تاريخ الحساب.");
  let y = tgt.getFullYear() - dob.getFullYear(), m = tgt.getMonth() - dob.getMonth(), d = tgt.getDate() - dob.getDate();
  if (d < 0) { m--; d += new Date(tgt.getFullYear(), tgt.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  const td = Math.floor((tgt - dob) / 86400000);
  const st = td <= 28 ? "حديث ولادة" : y < 1 ? "رضيع" : y < 12 ? "طفل" : y < 18 ? "مراهق" : y >= 65 ? "كبير سن" : "بالغ";
  const box = document.getElementById("ageResult");
  box.innerHTML = `<h3>العمر (${st})</h3><div class="result-grid"><div class="stat-box"><div class="stat-label">العمر</div><div class="stat-value">${y} سنة، ${m} شهر، ${d} يوم</div></div><div class="stat-box"><div class="stat-label">الأيام</div><div class="stat-value">${td.toLocaleString()} يوم</div></div></div>`;
  box.classList.add("show");
}

function presetSyrup(dk, t, f, cmg, cml) { document.getElementById("syrupDosePerKg").value = dk; document.getElementById("syrupDoseType").value = t; document.getElementById("syrupFreq").value = f; document.getElementById("syrupConcMg").value = cmg; document.getElementById("syrupConcMl").value = cml; }

function calcSyrup() {
  const w = +document.getElementById("syrupWeight").value, dk = +document.getElementById("syrupDosePerKg").value, t = document.getElementById("syrupDoseType").value, f = +document.getElementById("syrupFreq").value, cmg = +document.getElementById("syrupConcMg").value, cml = +document.getElementById("syrupConcMl").value;
  if (!w || !dk || !f || !cmg || !cml) return alert("أكمل الحقول.");
  const sMg = t === "per_dose" ? w * dk : (w * dk) / f, sMl = (sMg * cml) / cmg;
  const box = document.getElementById("syrupResult");
  box.innerHTML = `<h3>جرعة الشراب</h3><div class="result-grid"><div class="stat-box"><div class="stat-label">لكل جرعة</div><div class="stat-value">${sMl.toFixed(2)} مل (${sMg.toFixed(1)} ملغ)</div></div><div class="stat-box"><div class="stat-label">التكرار</div><div class="stat-value">كل ${(24/f).toFixed(0)} ساعات</div></div><div class="stat-box"><div class="stat-label">اليومي</div><div class="stat-value">${(sMl*f).toFixed(1)} مل</div></div></div>`;
  box.classList.add("show");
}

function toggleVialWeight() { const m = document.getElementById("vialMode").value; document.getElementById("vialWeightGroup").style.display = m === "weight" ? "block" : "none"; document.getElementById("vialReqLabel").textContent = m === "weight" ? "الجرعة (ملغ/كغم):" : "الجرعة المطلوبة (ملغ):"; }

function calcVial() {
  const m = document.getElementById("vialMode").value, w = +document.getElementById("vialWeight").value || 0, req = +document.getElementById("vialReqDose").value, str = +document.getElementById("vialStrength").value, vol = +document.getElementById("vialVolume").value;
  if (!req || !str || !vol || (m === "weight" && !w)) return alert("أكمل القيم.");
  const tot = m === "weight" ? req * w : req, ml = (tot / str) * vol;
  const box = document.getElementById("vialResult");
  box.innerHTML = `<h3>السحب بالسرنجة</h3><div class="result-grid"><div class="stat-box"><div class="stat-label">اسحب</div><div class="stat-value">${ml.toFixed(2)} مل (cc)</div></div><div class="stat-box"><div class="stat-label">المطلوب</div><div class="stat-value">${tot.toFixed(1)} ملغ</div></div><div class="stat-box"><div class="stat-label">الفيالات</div><div class="stat-value">${Math.ceil(tot/str)}</div></div></div>`;
  box.classList.add("show");
}

function calcIV() {
  const vol = +document.getElementById("ivVolume").value, tm = +document.getElementById("ivTime").value, u = document.getElementById("ivTimeUnit").value, f = +document.getElementById("ivFactor").value;
  if (!vol || !tm || !f) return alert("أكمل القيم.");
  const mins = u === "hours" ? tm * 60 : tm, dpm = (vol * f) / mins, mlHr = vol / (mins / 60);
  const box = document.getElementById("ivResult");
  box.innerHTML = `<h3>معدل المغذي</h3><div class="result-grid"><div class="stat-box"><div class="stat-label">التنقيط</div><div class="stat-value">${Math.round(dpm)} قطرة/دقيقة</div></div><div class="stat-box"><div class="stat-label">بالمضخة</div><div class="stat-value">${mlHr.toFixed(1)} مل/ساعة</div></div></div>`;
  box.classList.add("show");
}

function calcCalories() {
  const g = document.getElementById("calGender").value, a = +document.getElementById("calAge").value, w = +document.getElementById("calWeight").value, h = +document.getElementById("calHeight").value, act = +document.getElementById("calActivity").value, goal = document.getElementById("calGoal").value;
  if (!a || !w || !h) return alert("أدخل العمر والوزن والطول.");
  const bmr = 10 * w + 6.25 * h - 5 * a + (g === "male" ? 5 : -161), tdee = bmr * act;
  const tgt = goal === "lose" ? tdee - 500 : goal === "gain" ? tdee + 400 : tdee, bmi = w / ((h / 100) ** 2);
  const box = document.getElementById("caloriesResult");
  box.innerHTML = `<h3>السعرات ومؤشر الكتلة</h3><div class="result-grid"><div class="stat-box"><div class="stat-label">المستهدف</div><div class="stat-value">${Math.round(tgt)} سعرة/يوم</div></div><div class="stat-box"><div class="stat-label">BMI</div><div class="stat-value">${bmi.toFixed(1)}</div></div><div class="stat-box"><div class="stat-label">بروتين / كارب / دهون</div><div class="stat-value">${Math.round((tgt*0.25)/4)}غ / ${Math.round((tgt*0.5)/4)}غ / ${Math.round((tgt*0.25)/9)}غ</div></div></div>`;
  box.classList.add("show");
}

function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }
function backdropClose(e, id) { if (e.target.id === id) closeModal(id); }

initApp();
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
