const state = { nodes: [], edges: [], events: [], selected: null, language: "en", mode: "loading" };
const $ = (selector) => document.querySelector(selector);
const NS = "http://www.w3.org/2000/svg";
const CELL_W = 190, CELL_H = 132, PAD_X = 115, PAD_Y = 85;

const translations = {
  en: { prototype:"GS1 / EPCIS 2.0 prototype", title:"T-shirt value chain", subtitle:"From production and use to reuse and fibre recycling", language:"Language", mapFilters:"Map filters", flow:"Flow", all:"All", forwardFlow:"Forward flow", reverseFlow:"Reverse flow", circularReturn:"Circular return", branching:"Branching", terminal:"Terminal", eventType:"Event type", clearSelection:"Clear selection", closedLoop:"↻ Closed-loop recycling", closedLoopShort:"closed loop", loopTitle:"Closed-loop recycling route", loopHelp:"Two linked transformations return post-consumer textile material to yarn production.", loopStep1:"1 · Textile-to-fibre recycling", loopStep2:"2 · Recycled fibre-to-yarn production", dataLoadError:"Map data could not be loaded", forward:"forward", reverseCircular:"reverse/circular", terminalLower:"terminal", mapLabel:"T-shirt value-chain grid map", edgeLabel:"EPCIS event connections", details:"Details", selectPrompt:"Select a node or connection", selectHelp:"Actor/product information, academic evidence and related EPCIS JSON-LD appear here.", loading:"Loading data…", node:"node", edge:"edge", event:"EPCIS event", technicalError:"Technical error", actorRole:"Actor role", productService:"Product/service", coordinate:"Coordinate", tier:"Tier", evidence:"Evidence", papers:"papers", placeholderIds:"Placeholder identifiers", connections:"Connections", flowLabel:"Flow", source:"Source", target:"Target", terminalOutput:"Terminal output", confidence:"Confidence", sources:"Sources", productsQuantities:"Products and quantities", epcisEvents:"EPCIS events", gapBizStep:"GAP · derived project business step; not defined in CBV", noBizStep:"no bizStep", noAction:"no action" },
  tr: { prototype:"GS1 / EPCIS 2.0 prototipi", title:"T-shirt değer zinciri", subtitle:"Üretimden kullanıma, yeniden kullanımdan lif geri dönüşümüne", language:"Dil", mapFilters:"Harita filtreleri", flow:"Akış", all:"Tümü", forwardFlow:"İleri akış", reverseFlow:"Tersine akış", circularReturn:"Döngüsel dönüş", branching:"Dallanma", terminal:"Terminal", eventType:"Olay türü", clearSelection:"Seçimi temizle", closedLoop:"↻ Kapalı döngü geri dönüşüm", closedLoopShort:"kapalı döngü", loopTitle:"Kapalı döngü geri dönüşüm rotası", loopHelp:"Birbirine bağlı iki dönüşüm, tüketim sonrası tekstil malzemesini iplik üretimine geri döndürür.", loopStep1:"1 · Tekstilden life geri dönüşüm", loopStep2:"2 · Geri dönüştürülmüş liften iplik üretimi", dataLoadError:"Harita verileri yüklenemedi", forward:"ileri", reverseCircular:"ters/döngü", terminalLower:"terminal", mapLabel:"T-shirt değer zinciri grid haritası", edgeLabel:"EPCIS olay bağlantıları", details:"Detay", selectPrompt:"Bir node veya bağlantı seçin", selectHelp:"Aktör/ürün bilgileri, akademik kanıt ve ilişkili EPCIS JSON-LD burada gösterilir.", loading:"Veri yükleniyor…", node:"node", edge:"edge", event:"EPCIS olayı", technicalError:"Teknik hata", actorRole:"Aktör rolü", productService:"Ürün/hizmet", coordinate:"Koordinat", tier:"Tier", evidence:"Kanıt", papers:"makale", placeholderIds:"Placeholder kimlikler", connections:"Bağlantılar", flowLabel:"Akış", source:"Kaynak", target:"Hedef", terminalOutput:"Terminal çıktı", confidence:"Güven", sources:"Kaynaklar", productsQuantities:"Ürün ve miktarlar", epcisEvents:"EPCIS olayları", gapBizStep:"GAP · CBV'de tanımlı olmayan, proje tarafından türetilmiş business step", noBizStep:"bizStep yok", noAction:"action yok" }
};
const t = key => translations[state.language][key];

const contentTranslations = {
  "Birincil hammadde/lif kaynağı":"Primary raw material/fibre source", "Geri dönüştürülmüş lif kaynağı":"Recycled fibre source", "Lif ve iplik üretimi":"Fibre and yarn production", "Kumaş üretimi":"Fabric production", "Konfeksiyon üretimi":"Garment manufacturing", "Marka sahibi":"Brand owner", "Dağıtım merkezi":"Distribution centre", "Mağaza veya e-ticaret":"Store or e-commerce", "Tüketici ve kullanım":"Consumer and use", "Tekstil toplama noktası":"Textile collection point", "Toplama operatörü":"Collection operator", "İlk ayırma ve kalite sınıflama":"Initial sorting and quality grading", "Yeniden kullanım ve ikinci el":"Reuse and second-hand", "Geri dönüşüm için uzman ayırma":"Specialist sorting for recycling", "Mekanik veya kimyasal geri dönüştürücü":"Mechanical or chemical recycler", "Yakma/enerji geri kazanımı":"Incineration/energy recovery", "Düzenli depolama":"Landfill",
  "Birincil liften iplik üretimi":"Yarn production from virgin fibre", "Geri dönüştürülmüş liften iplik üretimi":"Yarn production from recycled fibre", "İplikten kumaş üretimi":"Fabric production from yarn", "Kumaştan t-shirt üretimi":"T-shirt production from fabric", "Ürünlerin marka siparişine bağlanması":"Linking products to the brand order", "T-shirtlerin koliye paketlenmesi":"Packing t-shirts into cartons", "Markanın dağıtım tahsisi":"Brand distribution allocation", "Dağıtım merkezinden mağazaya sevkiyat":"Shipment from distribution centre to store", "T-shirtün tüketiciye satışı":"Sale of the t-shirt to the consumer", "Kullanım sonu t-shirtün toplama noktasına bırakılması":"Drop-off of the end-of-use t-shirt at a collection point", "Toplanan tekstillerin operatöre aktarılması":"Transfer of collected textiles to the operator", "Toplanan tekstillerin ilk ayırmaya sevki":"Shipment of collected textiles to initial sorting", "İlk kalite ayırması":"Initial quality sorting", "İkinci el satış ve yeniden kullanım":"Second-hand sale and reuse", "Malzeme ve kalite fraksiyonlarına uzman ayırma":"Specialist sorting into material and quality fractions", "Tekstilden life geri dönüşüm":"Textile-to-fibre recycling", "Tekstil atığının düşük değerli ürüne dönüştürülmesi":"Conversion of textile waste into a lower-value product", "Geri kazanılamayan tekstilin yakılması":"Incineration of non-recoverable textiles", "Geri kazanılamayan tekstilin düzenli depolanması":"Landfilling of non-recoverable textiles"
};
const contentLabel = value => contentTranslations[value] || value;

function emptyDetails() { return `<p class="eyebrow">${t("details")}</p><h2>${t("selectPrompt")}</h2><p>${t("selectHelp")}</p>`; }
function updateStatus() {
  if (state.mode === "loaded") $("#status").textContent = `${state.nodes.length} ${t("node")} · ${state.edges.length} ${t("edge")} · ${state.events.length} ${t("event")}`;
  else $("#status").textContent = t("loading");
}
function setLanguage(language) {
  state.language = language;
  $("#custodyLink").textContent = language === "tr" ? "Gözetim zinciri" : "Chain of custody";
  $("#custodyLink").href = "custody.html?lang=" + language;
  $("#languageSelect").value = language;
  document.documentElement.lang = language;
  document.title = language === "en" ? "T-shirt Value Chain — EPCIS Map" : "T-shirt Değer Zinciri — EPCIS Haritası";
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  updateStatus();
  if (state.selected?.type === "node") selectNode(state.selected.id); else if (state.selected?.type === "edge") selectEdge(state.selected.id); else if (state.selected?.type === "route") selectClosedLoop(); else $("#details").innerHTML = emptyDetails();
}

async function loadData() {
  const paths = ["../data/map-nodes.json", "../data/map-edges.json", "../data/tshirt-lifecycle.jsonld"];
  const [nodeData, edgeData, lifecycle] = await Promise.all(paths.map(async path => {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
    return response.json();
  }));
  state.nodes = nodeData.nodes;
  state.edges = edgeData.edges;
  state.events = lifecycle.epcisBody.eventList;
  render();
  state.mode = "loaded"; updateStatus();
}

function point(nodeId) {
  const node = state.nodes.find(item => item.nodeId === nodeId);
  return { x: PAD_X + node.x * CELL_W, y: PAD_Y + node.y * CELL_H };
}

function render() {
  const maxX = Math.max(...state.nodes.map(n => n.x));
  const maxY = Math.max(...state.nodes.map(n => n.y));
  const width = PAD_X * 2 + maxX * CELL_W;
  const height = PAD_Y * 2 + maxY * CELL_H;
  $("#nodeLayer").style.width = `${width}px`;
  $("#nodeLayer").style.height = `${height}px`;
  $("#edgeLayer").setAttribute("width", width);
  $("#edgeLayer").setAttribute("height", height);
  $("#edgeLayer").setAttribute("viewBox", `0 0 ${width} ${height}`);
  addMarkers();
  renderEdges();
  renderNodes();
  populateFilters();
}

function addMarkers() {
  const svg = $("#edgeLayer");
  const defs = document.createElementNS(NS, "defs");
  [["arrowForward", "#2e64a1"], ["arrowReverse", "#c26029"], ["arrowLoop", "#27816a"], ["arrowTerminal", "#9c3b3b"]].forEach(([id, fill]) => {
    const marker = document.createElementNS(NS, "marker");
    Object.entries({id, markerWidth: 8, markerHeight: 8, refX: 7, refY: 4, orient: "auto", markerUnits: "strokeWidth"}).forEach(([k,v]) => marker.setAttribute(k,v));
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", "M0,0 L8,4 L0,8 z"); path.setAttribute("fill", fill);
    marker.append(path); defs.append(marker);
  });
  svg.append(defs);
}

function curve(a, b) {
  const dx = Math.max(45, Math.abs(b.x - a.x) * .45);
  const sign = b.x >= a.x ? 1 : -1;
  return `M ${a.x} ${a.y} C ${a.x + dx * sign} ${a.y}, ${b.x - dx * sign} ${b.y}, ${b.x} ${b.y}`;
}

function edgeClass(edge) {
  const direction = ["reverse", "circular-return", "branching", "downcycling", "terminal"].includes(edge.direction) ? edge.direction : "forward";
  return ["E02", "E16"].includes(edge.edgeId) ? `${direction} closed-loop` : direction;
}

function renderEdges() {
  const svg = $("#edgeLayer");
  state.edges.forEach(edge => {
    const sources = edge.sourceNodeIds.map(point);
    const targets = edge.targetNodeIds.map(point);
    if (!targets.length) return;
    const junction = {
      x: (sources.reduce((s,p)=>s+p.x,0)/sources.length + targets.reduce((s,p)=>s+p.x,0)/targets.length) / 2,
      y: (sources.reduce((s,p)=>s+p.y,0)/sources.length + targets.reduce((s,p)=>s+p.y,0)/targets.length) / 2
    };
    const multi = sources.length > 1 || targets.length > 1;
    const segments = multi ? [...sources.map(p => [p,junction,false]), ...targets.map(p => [junction,p,true])] : [[sources[0],targets[0],true]];
    segments.forEach(([a,b,arrow], index) => {
      const visible = document.createElementNS(NS,"path");
      visible.setAttribute("d", curve(a,b));
      visible.setAttribute("class", `edge-line ${edgeClass(edge)}`);
      visible.dataset.edgeId = edge.edgeId;
      if (!arrow) visible.style.markerEnd = "none";
      const hit = document.createElementNS(NS,"path");
      hit.setAttribute("d", curve(a,b)); hit.setAttribute("class","edge-hit"); hit.dataset.edgeId=edge.edgeId;
      hit.addEventListener("click", () => selectEdge(edge.edgeId));
      svg.append(visible, hit);
    });
    if (multi) {
      const dot=document.createElementNS(NS,"circle"); dot.setAttribute("cx",junction.x); dot.setAttribute("cy",junction.y); dot.setAttribute("r",5); dot.setAttribute("class","junction"); svg.append(dot);
    }
    if (["E02", "E16"].includes(edge.edgeId)) {
      const label = document.createElementNS(NS, "text");
      label.setAttribute("x", junction.x);
      label.setAttribute("y", junction.y - (edge.edgeId === "E16" ? 16 : 10));
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("class", "edge-label");
      label.dataset.edgeId = edge.edgeId;
      label.dataset.i18n = edge.edgeId === "E16" ? "loopStep1" : "loopStep2";
      label.textContent = t(label.dataset.i18n);
      svg.append(label);
    }
  });
}

function renderNodes() {
  const layer = $("#nodeLayer"), template = $("#nodeTemplate");
  state.nodes.forEach(node => {
    const element = template.content.firstElementChild.cloneNode(true);
    const p = point(node.nodeId);
    element.style.left = `${p.x}px`; element.style.top = `${p.y}px`; element.dataset.nodeId = node.nodeId;
    element.querySelector(".node-id").textContent = `${node.nodeId} · ${node.identifiers.actor}`;
    element.querySelector("strong").textContent = contentLabel(node.label);
    element.querySelector(".node-product").textContent = node.productOrService;
    element.querySelector(".node-actor").textContent = node.actorRole;
    element.addEventListener("click", () => selectNode(node.nodeId));
    layer.append(element);
  });
}

function populateFilters() {
  const types = [...new Set(state.events.map(e => e.type))].sort();
  types.forEach(type => $("#eventFilter").insertAdjacentHTML("beforeend", `<option value="${type}">${type}</option>`));
  $("#flowFilter").addEventListener("change", applyFilters);
  $("#eventFilter").addEventListener("change", applyFilters);
  $("#resetButton").addEventListener("click", resetSelection);
  $("#closedLoopButton").addEventListener("click", selectClosedLoop);
}

function eventByRef(ref) { return state.events.find(event => event.eventID === `urn:placeholder:${ref}`); }
function eventsForEdge(edge) { return edge.eventPlan.map(plan => eventByRef(plan.eventRef)).filter(Boolean); }
function isGapBizStep(event) { return event.bizStep?.startsWith("urn:placeholder:gap:bizstep:"); }

function selectNode(nodeId) {
  state.selected = {type:"node", id:nodeId};
  $("#closedLoopButton").classList.remove("active");
  const node = state.nodes.find(item => item.nodeId === nodeId);
  const edges = state.edges.filter(edge => edge.sourceNodeIds.includes(nodeId) || edge.targetNodeIds.includes(nodeId));
  document.querySelectorAll(".node").forEach(el => el.classList.toggle("selected", el.dataset.nodeId === nodeId));
  document.querySelectorAll(".edge-line,.edge-label").forEach(el => el.classList.toggle("selected", edges.some(e => e.edgeId === el.dataset.edgeId)));
  $("#details").innerHTML = `<p class="eyebrow">Node · ${node.nodeId}</p><h2>${contentLabel(node.label)}</h2>
    <dl class="detail-grid"><dt>${t("actorRole")}</dt><dd>${node.actorRole}</dd><dt>${t("productService")}</dt><dd>${node.productOrService}</dd><dt>${t("coordinate")}</dt><dd>x:${node.x}, y:${node.y}</dd><dt>${t("tier")}</dt><dd>${node.upstreamTier ?? "—"}</dd><dt>${t("evidence")}</dt><dd>${node.evidence.paperCount} ${t("papers")} · ${node.evidence.status}</dd></dl>
    <h3>${t("placeholderIds")}</h3><pre>${escapeHtml(JSON.stringify(node.identifiers,null,2))}</pre>
    <h3>${t("connections")}</h3>${edges.map(e=>`<button class="pill" data-select-edge="${e.edgeId}">${e.edgeId} ${contentLabel(e.label)}</button>`).join("")}`;
  document.querySelectorAll("[data-select-edge]").forEach(el=>el.addEventListener("click",()=>selectEdge(el.dataset.selectEdge)));
}

function selectEdge(edgeId) {
  state.selected = {type:"edge", id:edgeId};
  $("#closedLoopButton").classList.remove("active");
  const edge = state.edges.find(item => item.edgeId === edgeId), events = eventsForEdge(edge);
  document.querySelectorAll(".edge-line,.edge-label").forEach(el => el.classList.toggle("selected", el.dataset.edgeId === edgeId));
  document.querySelectorAll(".node").forEach(el => el.classList.toggle("selected", [...edge.sourceNodeIds,...edge.targetNodeIds].includes(el.dataset.nodeId)));
  $("#details").innerHTML = `<p class="eyebrow">Edge · ${edge.edgeId}</p><h2>${contentLabel(edge.label)}</h2>
    <dl class="detail-grid"><dt>${t("flowLabel")}</dt><dd>${edge.flowType} / ${edge.direction}</dd><dt>${t("source")}</dt><dd>${edge.sourceNodeIds.join(", ")}</dd><dt>${t("target")}</dt><dd>${edge.targetNodeIds.join(", ") || t("terminalOutput")}</dd><dt>${t("confidence")}</dt><dd>${edge.evidence.confidence}</dd><dt>${t("sources")}</dt><dd>${edge.evidence.paperCodes.join(", ")}</dd></dl>
    <h3>${t("productsQuantities")}</h3><pre>${escapeHtml(JSON.stringify(edge.products,null,2))}</pre>
    <h3>${t("epcisEvents")} (${events.length})</h3>${events.map(event=>`<article class="event-card"><h3>${event.eventID.replace("urn:placeholder:","")} · ${event.type}</h3><span class="pill">${event.bizStep || t("noBizStep")}</span><span class="pill">${event.action || t("noAction")}</span>${isGapBizStep(event) ? `<strong class="gap-badge">${t("gapBizStep")}</strong>` : ""}<pre>${escapeHtml(JSON.stringify(event,null,2))}</pre></article>`).join("")}`;
}

function selectClosedLoop() {
  state.selected = {type:"route", id:"closed-loop-recycling"};
  const edgeIds = ["E16", "E02"], nodeIds = ["N15", "N02", "N03"];
  const routeEdges = edgeIds.map(id => state.edges.find(edge => edge.edgeId === id));
  $("#flowFilter").value = "all";
  $("#eventFilter").value = "all";
  document.querySelectorAll(".dimmed").forEach(el => el.classList.remove("dimmed"));
  document.querySelectorAll(".edge-line,.edge-label").forEach(el => el.classList.toggle("selected", edgeIds.includes(el.dataset.edgeId)));
  document.querySelectorAll(".node").forEach(el => el.classList.toggle("selected", nodeIds.includes(el.dataset.nodeId)));
  $("#closedLoopButton").classList.add("active");
  $("#details").innerHTML = `<p class="eyebrow">${t("closedLoop")}</p><h2>${t("loopTitle")}</h2><p>${t("loopHelp")}</p>${routeEdges.map((edge,index) => {
    const event = eventsForEdge(edge)[0];
    return `<article class="route-step"><span class="step-number">${index + 1}</span><div><h3>${contentLabel(edge.label)}</h3><p>${edge.sourceNodeIds.join(", ")} → ${edge.targetNodeIds.join(", ")} · ${event.type} · ${event.eventID.replace("urn:placeholder:", "")}</p><pre>${escapeHtml(JSON.stringify(edge.products,null,2))}</pre></div></article>`;
  }).join("")}`;
}

function applyFilters() {
  const flow = $("#flowFilter").value, type = $("#eventFilter").value;
  const visible = state.edges.filter(edge => (flow === "all" || edge.direction === flow) && (type === "all" || eventsForEdge(edge).some(event => event.type === type)));
  document.querySelectorAll(".edge-line").forEach(el => el.classList.toggle("dimmed", !visible.some(edge => edge.edgeId === el.dataset.edgeId)));
  document.querySelectorAll(".edge-label").forEach(el => el.classList.toggle("dimmed", !visible.some(edge => edge.edgeId === el.dataset.edgeId)));
  const nodeIds = new Set(visible.flatMap(edge => [...edge.sourceNodeIds,...edge.targetNodeIds]));
  document.querySelectorAll(".node").forEach(el => el.classList.toggle("dimmed", !nodeIds.has(el.dataset.nodeId)));
}

function resetSelection() {
  state.selected = null; $("#flowFilter").value="all"; $("#eventFilter").value="all";
  document.querySelectorAll(".selected,.dimmed").forEach(el => el.classList.remove("selected","dimmed"));
  $("#closedLoopButton").classList.remove("active");
  $("#details").innerHTML = emptyDetails();
}

function escapeHtml(value) { return value.replace(/[&<>]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[char])); }

$("#languageSelect").addEventListener("change", event => setLanguage(event.target.value));
setLanguage(new URLSearchParams(location.search).get("lang") === "tr" ? "tr" : "en");

loadData().catch(error => {
  $("#status").textContent = t("dataLoadError");
  $("#details").innerHTML = `<h2>${t("dataLoadError")}</h2><details><summary>${t("technicalError")}</summary><pre>${escapeHtml(String(error))}</pre></details>`;
});
