const supportModal = document.getElementById("support-modal");
const supportText = document.getElementById("support-text");
const qrContainer = document.getElementById("qr-container");
const btnNo = document.getElementById("btn-no");
const btnYes = document.getElementById("btn-yes");
const copyBtn = document.getElementById("copy-btn");
const appLinkInput = document.getElementById("app-link-input");

// Open "Support Us" popup shortly after page opens
window.addEventListener("load", () => {
  setTimeout(() => {
    supportModal.classList.add("active");
  }, 600);
});

// Close popup
btnNo.addEventListener("click", () => {
  supportModal.classList.remove("active");
});

// Show PhonePe QR Code on "Yeah, Sure"
btnYes.addEventListener("click", () => {
  supportText.textContent = "Thank you for supporting Winday! Scan below via any UPI app:";
  qrContainer.classList.remove("hidden");
  btnYes.classList.add("hidden");
  btnNo.textContent = "Close";
});

// Copy app link to clipboard
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(appLinkInput.value).then(() => {
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 2000);
  });
});

