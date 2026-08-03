const state = { nodes: [], edges: [], events: [], selected: null, language: "en", mode: "loading" };
const $ = (selector) => document.querySelector(selector);
const NS = "http://www.w3.org/2000/svg";
const CELL_W = 190, CELL_H = 132, PAD_X = 115, PAD_Y = 85;

const translations = {
  en: { prototype:"GS1 / EPCIS 2.0 prototype", title:"T-shirt value chain", subtitle:"From production and use to reuse and fibre recycling", language:"Language", mapFilters:"Map filters", flow:"Flow", all:"All", forwardFlow:"Forward flow", reverseFlow:"Reverse flow", circularReturn:"Circular return", branching:"Branching", terminal:"Terminal", eventType:"Event type", clearSelection:"Clear selection", serverlessUse:"Serverless use", forward:"forward", reverseCircular:"reverse/circular", terminalLower:"terminal", mapLabel:"T-shirt value-chain grid map", edgeLabel:"EPCIS event connections", details:"Details", selectPrompt:"Select a node or connection", selectHelp:"Actor/product information, academic evidence and related EPCIS JSON-LD appear here.", loading:"Loading data…", node:"node", edge:"edge", event:"EPCIS event", offline:"Offline", missingFile:"Missing file", offlineError:"Offline file error", filesFailed:"Files could not be loaded", chooseThree:"Select all three files in the same operation.", offlineReady:"Offline mode ready", chooseFiles:"Select the three data files", serverlessInstructions:"Using the Serverless use field above, select the following three files at the same time:", dataFolder:"The files are in the data folder. No data leaves your computer.", technicalError:"Technical error", actorRole:"Actor role", productService:"Product/service", coordinate:"Coordinate", tier:"Tier", evidence:"Evidence", papers:"papers", placeholderIds:"Placeholder identifiers", connections:"Connections", flowLabel:"Flow", source:"Source", target:"Target", terminalOutput:"Terminal output", confidence:"Confidence", sources:"Sources", productsQuantities:"Products and quantities", epcisEvents:"EPCIS events", noBizStep:"no bizStep", noAction:"no action" },
  tr: { prototype:"GS1 / EPCIS 2.0 prototipi", title:"T-shirt değer zinciri", subtitle:"Üretimden kullanıma, yeniden kullanımdan lif geri dönüşümüne", language:"Dil", mapFilters:"Harita filtreleri", flow:"Akış", all:"Tümü", forwardFlow:"İleri akış", reverseFlow:"Tersine akış", circularReturn:"Döngüsel dönüş", branching:"Dallanma", terminal:"Terminal", eventType:"Olay türü", clearSelection:"Seçimi temizle", serverlessUse:"Sunucusuz kullanım", forward:"ileri", reverseCircular:"ters/döngü", terminalLower:"terminal", mapLabel:"T-shirt değer zinciri grid haritası", edgeLabel:"EPCIS olay bağlantıları", details:"Detay", selectPrompt:"Bir node veya bağlantı seçin", selectHelp:"Aktör/ürün bilgileri, akademik kanıt ve ilişkili EPCIS JSON-LD burada gösterilir.", loading:"Veri yükleniyor…", node:"node", edge:"edge", event:"EPCIS olayı", offline:"Offline", missingFile:"Eksik dosya", offlineError:"Offline dosya hatası", filesFailed:"Dosyalar yüklenemedi", chooseThree:"Üç dosyayı aynı seçimde işaretleyin.", offlineReady:"Offline mod hazır", chooseFiles:"Üç veri dosyasını seçin", serverlessInstructions:"Üstteki Sunucusuz kullanım alanından aşağıdaki üç dosyayı aynı anda seçin:", dataFolder:"Dosyalar data klasöründedir. Hiçbir veri dışarı gönderilmez.", technicalError:"Teknik hata", actorRole:"Aktör rolü", productService:"Ürün/hizmet", coordinate:"Koordinat", tier:"Tier", evidence:"Kanıt", papers:"makale", placeholderIds:"Placeholder kimlikler", connections:"Bağlantılar", flowLabel:"Akış", source:"Kaynak", target:"Hedef", terminalOutput:"Terminal çıktı", confidence:"Güven", sources:"Kaynaklar", productsQuantities:"Ürün ve miktarlar", epcisEvents:"EPCIS olayları", noBizStep:"bizStep yok", noAction:"action yok" }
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
  else if (state.mode === "offline") $("#status").textContent = `${t("offline")} · ${state.nodes.length} ${t("node")} · ${state.edges.length} ${t("edge")} · ${state.events.length} ${t("event")}`;
  else $("#status").textContent = t(state.mode === "offlineReady" ? "offlineReady" : "loading");
}
function setLanguage(language) {
  state.language = language;
  document.documentElement.lang = language;
  document.title = language === "en" ? "T-shirt Value Chain — EPCIS Map" : "T-shirt Değer Zinciri — EPCIS Haritası";
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  updateStatus();
  if (state.selected?.type === "node") selectNode(state.selected.id); else if (state.selected?.type === "edge") selectEdge(state.selected.id); else $("#details").innerHTML = emptyDetails();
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

async function loadLocalFiles(fileList) {
  const files = [...fileList];
  const required = ["map-nodes.json", "map-edges.json", "tshirt-lifecycle.jsonld"];
  const byName = new Map(files.map(file => [file.name, file]));
  const missing = required.filter(name => !byName.has(name));
  if (missing.length) throw new Error(`${t("missingFile")}: ${missing.join(", ")}`);
  const parsed = await Promise.all(required.map(async name => JSON.parse(await byName.get(name).text())));
  const [nodeData, edgeData, lifecycle] = parsed;
  state.nodes = nodeData.nodes;
  state.edges = edgeData.edges;
  state.events = lifecycle.epcisBody.eventList;
  clearMap();
  render();
  state.mode = "offline"; updateStatus();
}

function clearMap() {
  $("#nodeLayer").replaceChildren();
  $("#edgeLayer").replaceChildren();
  $("#eventFilter").innerHTML = `<option value="all">${t("all")}</option>`;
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
  [["arrowForward", "#2e64a1"], ["arrowReverse", "#c26029"], ["arrowTerminal", "#9c3b3b"]].forEach(([id, fill]) => {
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
  return ["reverse", "circular-return", "branching", "downcycling", "terminal"].includes(edge.direction) ? edge.direction : "forward";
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
}

function eventByRef(ref) { return state.events.find(event => event.eventID === `urn:placeholder:${ref}`); }
function eventsForEdge(edge) { return edge.eventPlan.map(plan => eventByRef(plan.eventRef)).filter(Boolean); }

function selectNode(nodeId) {
  state.selected = {type:"node", id:nodeId};
  const node = state.nodes.find(item => item.nodeId === nodeId);
  const edges = state.edges.filter(edge => edge.sourceNodeIds.includes(nodeId) || edge.targetNodeIds.includes(nodeId));
  document.querySelectorAll(".node").forEach(el => el.classList.toggle("selected", el.dataset.nodeId === nodeId));
  document.querySelectorAll(".edge-line").forEach(el => el.classList.toggle("selected", edges.some(e => e.edgeId === el.dataset.edgeId)));
  $("#details").innerHTML = `<p class="eyebrow">Node · ${node.nodeId}</p><h2>${contentLabel(node.label)}</h2>
    <dl class="detail-grid"><dt>${t("actorRole")}</dt><dd>${node.actorRole}</dd><dt>${t("productService")}</dt><dd>${node.productOrService}</dd><dt>${t("coordinate")}</dt><dd>x:${node.x}, y:${node.y}</dd><dt>${t("tier")}</dt><dd>${node.upstreamTier ?? "—"}</dd><dt>${t("evidence")}</dt><dd>${node.evidence.paperCount} ${t("papers")} · ${node.evidence.status}</dd></dl>
    <h3>${t("placeholderIds")}</h3><pre>${escapeHtml(JSON.stringify(node.identifiers,null,2))}</pre>
    <h3>${t("connections")}</h3>${edges.map(e=>`<button class="pill" data-select-edge="${e.edgeId}">${e.edgeId} ${contentLabel(e.label)}</button>`).join("")}`;
  document.querySelectorAll("[data-select-edge]").forEach(el=>el.addEventListener("click",()=>selectEdge(el.dataset.selectEdge)));
}

function selectEdge(edgeId) {
  state.selected = {type:"edge", id:edgeId};
  const edge = state.edges.find(item => item.edgeId === edgeId), events = eventsForEdge(edge);
  document.querySelectorAll(".edge-line").forEach(el => el.classList.toggle("selected", el.dataset.edgeId === edgeId));
  document.querySelectorAll(".node").forEach(el => el.classList.toggle("selected", [...edge.sourceNodeIds,...edge.targetNodeIds].includes(el.dataset.nodeId)));
  $("#details").innerHTML = `<p class="eyebrow">Edge · ${edge.edgeId}</p><h2>${contentLabel(edge.label)}</h2>
    <dl class="detail-grid"><dt>${t("flowLabel")}</dt><dd>${edge.flowType} / ${edge.direction}</dd><dt>${t("source")}</dt><dd>${edge.sourceNodeIds.join(", ")}</dd><dt>${t("target")}</dt><dd>${edge.targetNodeIds.join(", ") || t("terminalOutput")}</dd><dt>${t("confidence")}</dt><dd>${edge.evidence.confidence}</dd><dt>${t("sources")}</dt><dd>${edge.evidence.paperCodes.join(", ")}</dd></dl>
    <h3>${t("productsQuantities")}</h3><pre>${escapeHtml(JSON.stringify(edge.products,null,2))}</pre>
    <h3>${t("epcisEvents")} (${events.length})</h3>${events.map(event=>`<article class="event-card"><h3>${event.eventID.replace("urn:placeholder:","")} · ${event.type}</h3><span class="pill">${event.bizStep || t("noBizStep")}</span><span class="pill">${event.action || t("noAction")}</span><pre>${escapeHtml(JSON.stringify(event,null,2))}</pre></article>`).join("")}`;
}

function applyFilters() {
  const flow = $("#flowFilter").value, type = $("#eventFilter").value;
  const visible = state.edges.filter(edge => (flow === "all" || edge.direction === flow) && (type === "all" || eventsForEdge(edge).some(event => event.type === type)));
  document.querySelectorAll(".edge-line").forEach(el => el.classList.toggle("dimmed", !visible.some(edge => edge.edgeId === el.dataset.edgeId)));
  const nodeIds = new Set(visible.flatMap(edge => [...edge.sourceNodeIds,...edge.targetNodeIds]));
  document.querySelectorAll(".node").forEach(el => el.classList.toggle("dimmed", !nodeIds.has(el.dataset.nodeId)));
}

function resetSelection() {
  state.selected = null; $("#flowFilter").value="all"; $("#eventFilter").value="all";
  document.querySelectorAll(".selected,.dimmed").forEach(el => el.classList.remove("selected","dimmed"));
  $("#details").innerHTML = emptyDetails();
}

function escapeHtml(value) { return value.replace(/[&<>]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[char])); }

$("#fileLoader").addEventListener("change", event => {
  loadLocalFiles(event.target.files).catch(error => {
    $("#status").textContent = t("offlineError");
    $("#details").innerHTML = `<h2>${t("filesFailed")}</h2><pre>${escapeHtml(String(error))}</pre><p>${t("chooseThree")}</p>`;
  });
});

$("#languageSelect").addEventListener("change", event => setLanguage(event.target.value));
setLanguage("en");

loadData().catch(error => {
  state.mode = "offlineReady"; updateStatus();
  $("#details").innerHTML = `<p class="eyebrow">${t("serverlessUse")}</p><h2>${t("chooseFiles")}</h2><p>${t("serverlessInstructions")}</p><ul><li>map-nodes.json</li><li>map-edges.json</li><li>tshirt-lifecycle.jsonld</li></ul><p>${t("dataFolder")}</p><details><summary>${t("technicalError")}</summary><pre>${escapeHtml(String(error))}</pre></details>`;
});
