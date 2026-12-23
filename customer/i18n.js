// Taglish for the customer tracking page: translates the text shown on screen.
(() => {
  const KEY = "ordelook-lang";
  const words = {
    "Refresh": "I-refresh", "Loading your order": "Nilo-load ang order mo",
    "Please wait while we load the latest information.": "Sandali lang, kinukuha namin ang latest na update.",
    "Tracking link unavailable": "Hindi available ang tracking link", "This tracking link could not be loaded.": "Hindi ma-load ang tracking link na ito.",
    "In Progress": "Ginagawa pa", "Product": "Produkto", "Production": "Paggawa",
    "Production is being updated as each stage is finished.": "Nag-a-update ito kapag tapos na ang bawat step.",
    "Your design": "Design mo", "Approve": "I-approve", "Request changes": "Magpabago", "What should change?": "Ano ang babaguhin?",
    "Please check it, then approve or ask for changes.": "Paki-check, tapos i-approve o magpabago.",
    "You approved this design.": "Na-approve mo na ang design na ito.", "Write what should change first.": "Isulat muna kung ano ang babaguhin.",
    "Approve this design?": "I-approve ang design na ito?",
    "Fulfillment": "Pickup o delivery", "Fulfillment options will appear when your order is ready.": "Lalabas ang options kapag ready na ang order mo.",
    "Not selected yet": "Wala pang napili", "Not Selected": "Wala pang napili",
    "Choose the branch where you want to pick up your order.": "Piliin ang branch kung saan mo kukunin ang order.",
    "Pickup at Shop": "Pickup sa shop", "Pick up from the seller's shop.": "Kunin sa shop ng seller.",
    "Pickup at Location": "Pickup sa location", "Choose one of the seller's upcoming pickup events.": "Pumili sa mga paparating na pickup event ng seller.",
    "Courier Delivery": "Padala sa courier", "The seller will contact you privately to arrange delivery.": "Kokontakin ka ng seller para ayusin ang delivery.",
    "Save Fulfillment": "I-save", "Your fulfillment method has been saved.": "Na-save na ang pinili mo.",
    "Payment": "Bayad", "Payment status": "Status ng bayad", "Paid": "Nabayaran", "Remaining": "Kulang pa",
    "Add Payment": "Magdagdag ng bayad", "Payment History": "Mga naunang bayad", "No payments have been recorded yet.": "Wala pang naitalang bayad.",
    "Upload your payment screenshot, preview it, then enter the amount you paid.": "I-upload ang screenshot ng bayad, tingnan, tapos ilagay ang halaga.",
    "Upload Proof of Payment": "I-upload ang proof of payment", "Remove Photo": "Alisin ang photo", "Enter Amount": "Ilagay ang halaga",
    "Enter the amount you paid.": "Ilagay ang halagang binayad mo.", "Submitting your payment proof…": "Pinapadala ang proof mo…",
    "Submit Payment": "I-submit ang bayad", "Upload your payment proof and enter the amount you paid.": "I-upload ang proof at ilagay ang halagang binayad mo.",
    "Pending Verification": "Vine-verify pa", "Rejected": "Hindi tinanggap", "Confirmed": "Kumpirmado", "Fully Paid": "Bayad na lahat",
    "Partially Paid": "May kulang pa", "Payment Pending Verification": "Vine-verify pa ang bayad", "Payment Proof Rejected": "Hindi tinanggap ang proof",
    "Unpaid": "Hindi pa bayad", "Completed": "Tapos na", "Cancelled": "Na-cancel", "Pending": "Naghihintay", "Finished": "Tapos na", "Upcoming": "Susunod pa",
    "View Photo": "Tingnan ang photo", "Loading Photo…": "Nilo-load…", "No production stages have been added yet.": "Wala pang production steps.",
    "Reschedule Pickup": "I-reschedule ang pickup", "Your previous pickup was unclaimed. Choose another upcoming pickup event.": "Hindi nakuha ang order sa huling pickup. Pumili ng ibang event.",
    "New Pickup Event": "Bagong pickup event", "or": "o", "Switch to Courier Delivery": "Lumipat sa courier",
    "Rating & Review": "Rating at review", "Share your experience with the seller.": "Ikuwento ang experience mo sa seller.",
    "Optional comment": "Comment (optional)", "Submit Review": "I-submit ang review", "Thank you for your review.": "Salamat sa review mo.",
    "Thank you. Your review has been submitted.": "Salamat! Na-submit na ang review mo.", "Choose a rating from 1 to 5 stars.": "Pumili ng 1 hanggang 5 stars.",
    "Need to cancel this item?": "Gusto mong i-cancel ang item?", "This item is still eligible for customer cancellation.": "Puwede pang i-cancel ang item na ito.",
    "This item is still eligible for cancellation.": "Puwede pang i-cancel ang item na ito.", "This item has been cancelled.": "Na-cancel na ang item na ito.",
    "Cancel This Item": "I-cancel ang item", "Cancel this product from the order? This cannot be undone.": "I-cancel ang produktong ito sa order? Hindi na ito mababawi.",
    "Cancel product": "I-cancel", "Keep it": "Huwag muna", "View My Order": "Tingnan ang order ko", "My Order": "Order ko",
    "Production progress for every product in this order.": "Progress ng bawat produkto sa order na ito.", "Close": "Isara",
    "Please choose a JPG, PNG, or WebP image.": "Pumili ng JPG, PNG, o WebP na image.", "Please choose an image smaller than 8 MB.": "Dapat mas maliit sa 8 MB ang image.",
    "There is no remaining balance available for payment.": "Wala nang kulang na babayaran.",
    "A payment proof is already pending seller verification.": "May proof nang vine-verify ng seller.",
    "Upload the payment proof screenshot first.": "I-upload muna ang screenshot ng bayad.", "Unable to submit payment proof.": "Hindi ma-submit ang proof.",
    "Uploading and submitting your payment proof. Please keep this window open…": "Ina-upload ang proof. Huwag munang isara ang window…",
    "Unable to submit your review.": "Hindi ma-submit ang review.", "Unable to cancel this item.": "Hindi ma-cancel ang item.",
    "Unable to open the proof photo.": "Hindi mabuksan ang photo."
  };
  const patterns = [
    [/^Quantity: (\d+)$/, "Dami: $1"], [/^Added by (.+)$/, "Idinagdag ng $1"], [/^Reason: (.+)$/, "Dahilan: $1"],
    [/^Please pick up your order at (.+)\.$/, "Pakikuha ang order mo sa $1."], [/^Selected: (.+)$/, "Napili: $1"],
    [/^The amount cannot exceed the remaining balance of (.+)\.$/, "Hindi puwedeng lumampas sa kulang na $1."],
    [/^Payment proof for (.+) submitted\. The seller will verify it\.$/, "Naipadala na ang proof para sa $1. Ive-verify ito ng seller."],
    [/^Expected ready by (.+)$/, "Inaasahang ready sa $1"], [/^How to pay:\n([\s\S]*)$/, "Paano magbayad:\n$1"],
    [/^You asked for changes: ([\s\S]*)$/, "May pinabago ka: $1"]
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
    if (node.tagName !== "TEXTAREA") node.childNodes.forEach(translate);
  };
  const toggle = document.createElement("button");
  toggle.type = "button"; toggle.className = "lang-toggle";
  toggle.textContent = lang === "tl" ? "English" : "Taglish";
  toggle.addEventListener("click", () => {
    try { localStorage.setItem(KEY, lang === "tl" ? "en" : "tl"); } catch (_) {}
    location.reload();
  });
  document.body.prepend(toggle);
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
