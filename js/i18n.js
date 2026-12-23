// Taglish for the seller app: translates the text shown on screen.
(() => {
  const KEY = "ordelook-lang";
  const words = {
"This month": "Ngayong buwan", "Last month": "Noong nakaraang buwan", "Last 90 days": "Huling 90 araw", "All time": "Lahat",
"Sales": "Benta", "Collected": "Nakolekta", "Unpaid": "Hindi pa bayad", "Average days to handover": "Average na araw bago maibigay",
"Best sellers": "Pinakamabenta", "Export CSV": "I-export sa CSV", "No handovers yet": "Wala pang naibigay",
"Good day!": "Magandang araw!",
"Good morning!": "Magandang umaga!",
"Good noon!": "Magandang tanghali!",
"Good afternoon!": "Magandang hapon!",
"Good evening!": "Magandang gabi!",
"Your shop is ready. Your operational work will appear here.": "Ready na ang shop mo. Lalabas dito ang mga gagawin.",
"Four steps to your first tracked order.": "Apat na step para sa una mong order.",
"Add your first product, with a photo": "Idagdag ang unang produkto, may photo",
"Add production stages to it": "Lagyan ng production steps",
"Type your first order (no printing needed)": "I-type ang unang order (walang print)",
"Add how customers can pay you": "Ilagay kung paano ka babayaran",
"See a sample shop": "Tingnan ang sample shop",
"Production tasks": "Mga gagawin",
"Payment reviews": "Bayad na ive-verify",
"Ready for pickup": "Ready for pickup",
"Upcoming event orders": "Orders sa paparating na event",
"SMS updates to send": "Mga SMS na ipapadala",
"Type an order (no QR card)": "Mag-type ng order (walang QR card)",
"Type an order": "Mag-type ng order",
"Who owes me": "Sino ang may utang",
"Pick the product, then fill in the customer. You'll get a tracking link to send, and can print a QR card later.": "Piliin ang produkto, tapos ang customer. May tracking link ka na ipapadala, at puwedeng i-print ang QR card mamaya.",
"Cancel": "I-cancel",
"Continue": "Ituloy",
"Recent Orders": "Mga bagong order",
"Jump back into the latest customer work.": "Balikan ang pinakabagong orders.",
"View all": "Tingnan lahat",
"Today": "Ngayon",
"Nothing late, due today or rush.": "Walang late, due ngayon, o rush.",
"Late": "Late na",
"Due today": "Due ngayon",
"Rush, Late": "Rush, late na",
"Rush, Due today": "Rush, due ngayon",
"Scan QR": "I-scan ang QR",
"Scan Product QR": "I-scan ang product QR",
"Scan a product QR to create or open its order.": "I-scan ang QR para gumawa o magbukas ng order.",
"Enter QR URL manually": "I-type ang QR link",
"Create Order": "Gumawa ng order",
"The scanned QR has already identified the product.": "Alam na ang produkto mula sa QR.",
"Product": "Produkto",
"New customer": "Bagong customer",
"Existing customer": "Dating customer",
"Customer Name": "Pangalan ng customer",
"Phone Number": "Numero",
"Optional": "Optional",
"Choose a customer from your shop when starting a new transaction.": "Pumili ng customer mula sa shop mo.",
"Quantity": "Dami",
"Optional — can be ₱0": "Optional, puwedeng ₱0",
"Remaining Balance": "Kulang pa",
"Save Order": "I-save ang order",
"Needed by": "Kailangan sa",
"Save date": "I-save ang date",
"Send update": "Magpadala ng update",
"Paid": "Nabayaran",
"Fully paid": "Bayad na lahat",
"Record payments and track the remaining balance.": "Itala ang bayad at tingnan ang kulang.",
"Add Payment": "Magdagdag ng bayad",
"Record Payment": "Itala ang bayad",
"Amount": "Halaga",
"Payment Type": "Paraan ng bayad",
"Hand Over Order": "Ibigay ang order",
"Mark Unclaimed": "Markahang hindi nakuha",
"Add Another Item": "Magdagdag pa ng item",
"Add to This Order": "Idagdag sa order na ito",
"New Transaction": "Bagong transaction",
"Your customer orders, organized around the work that needs action.": "Mga order ng customer, ayon sa kailangang gawin.",
"Queue": "Pila",
"Completed": "Tapos na",
"Cancelled": "Na-cancel",
"No matching orders": "Walang tumugmang order",
"Try another filter or search term.": "Subukan ang ibang filter o search.",
"Search customer or order #": "Hanapin ang customer o order #",
"NEXT TO WORK ON": "SUSUNOD NA GAGAWIN",
"No active items": "Walang active na item",
"Open Order": "Buksan ang order",
"Payment review": "I-verify ang bayad",
"Review payment": "I-verify ang bayad",
"Waiting for payment": "Naghihintay ng bayad",
"Ready to produce": "Puwede nang gawin",
"Ready for fulfillment": "Ready na ibigay",
"View stages": "Tingnan ang steps",
"Using cached order details while offline.": "Offline: naka-save na detalye ang ipinapakita.",
"Rush, then due date": "Rush muna, tapos due date",
"Design approval": "Design approval",
"Batch scan": "Batch scan",
"Pick a stage, then scan each card. A scan finishes that stage with no note or photo.": "Pumili ng step, tapos i-scan ang bawat card. Tapos agad ang step, walang note o photo.",
"Start scanning": "Simulan ang scan",
"Done": "Tapos",
"Close": "Isara",
"Remind": "Paalalahanan",
"Check proof": "Tingnan ang proof",
"No unpaid orders.": "Walang hindi bayad.",
"Due date saved.": "Na-save ang due date.",
"Add a product first.": "Magdagdag muna ng produkto.",
"Connect to the internet to type an order.": "Kailangan ng internet para mag-type ng order.",
"Payment details saved.": "Na-save ang payment details.",
"Message copied. Paste it in your chat.": "Nakopya na. I-paste sa chat mo."
};
  const patterns = [
    [/^Rush, Due (.+)$/, "Rush, due sa $1"], [/^Due (.+)$/, "Due sa $1"], [/^(\d+) finished$/, "$1 tapos na"],
    [/^(.+) unpaid across (\d+) orders?\.$/, "$1 ang hindi pa bayad sa $2 order."], [/^Skipped\. (.+)$/, "Nilaktawan. $1"],
    [/^Changes requested: ([\s\S]*)$/, "May pinababago: $1"]
  ];
  let lang = "en";
  try { lang = localStorage.getItem(KEY) || (/^(fil|tl)\b/i.test(navigator.language) ? "tl" : "en"); } catch (_) {}
  const t = (text) => {
    if (lang !== "tl") return text;
    const core = text.trim();
    let out = Object.hasOwn(words, core) ? words[core] : undefined;
    if (out === undefined) {
      const match = patterns.find(([pattern]) => pattern.test(core));
      if (match) out = core.replace(match[0], match[1]);
    }
    return out === undefined ? text : text.replace(core, () => out);
  };
  window.ordelookT = t;
  const translate = (node) => {
    if (node.nodeType === 3) {
      const next = t(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== 1 || /^(SCRIPT|STYLE)$/i.test(node.tagName)) return;
    for (const name of ["placeholder", "aria-label"]) {
      const value = node.getAttribute(name);
      if (value && t(value) !== value) node.setAttribute(name, t(value));
    }
    // An option without a value attribute uses its text as the value, so pin it first.
    if (node.tagName === "OPTION" && !node.hasAttribute("value")) node.setAttribute("value", node.value);
    if (node.tagName !== "TEXTAREA") node.childNodes.forEach(translate);
  };
  const toggle = document.createElement("button");
  toggle.type = "button"; toggle.className = "secondary-button";
  toggle.textContent = lang === "tl" ? "Switch to English" : "Switch to Taglish";
  toggle.addEventListener("click", () => {
    try { localStorage.setItem(KEY, lang === "tl" ? "en" : "tl"); } catch (_) {}
    location.reload();
  });
  (document.querySelector("#settingsScreen .settings-grid") || document.body).prepend(toggle);
  if (lang !== "tl") return;
  document.documentElement.lang = "fil";
  new MutationObserver((changes) => {
    for (const change of changes) {
      if (change.type === "characterData") translate(change.target);
      else change.addedNodes.forEach(translate);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true });
  translate(document.body);
})();
