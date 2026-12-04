const codeInput = document.querySelector("#referralCode");
const revealButton = document.querySelector(".reveal-button");
const alertBox = document.querySelector("#form-alert");

if (codeInput && revealButton) {
  revealButton.addEventListener("click", () => {
    const showing = codeInput.type === "text";
    codeInput.type = showing ? "password" : "text";
    revealButton.setAttribute("aria-pressed", String(!showing));
    revealButton.setAttribute(
      "aria-label",
      showing ? "Show referral code" : "Hide referral code",
    );
    revealButton.title = showing ? "Show referral code" : "Hide referral code";
  });
}

if (alertBox) {
  const message = new URLSearchParams(window.location.search).get("error");
  const messages = {
    invalid: "Check your name and referral code, then try again.",
    delivery:
      "We couldn’t send your request right now. Please try again shortly.",
    "rate-limit":
      "Too many attempts. Please wait a little before trying again.",
    setup:
      "This form is not configured yet. Please contact the site administrator.",
  };

  if (messages[message]) {
    alertBox.textContent = messages[message];
    alertBox.hidden = false;
  }
}
