const alertBox = document.querySelector("#form-alert");

if (alertBox) {
  const message = new URLSearchParams(window.location.search).get("error");
  const messages = {
    invalid: "Check your name and public referral code, then try again.",
    delivery:
      "We couldn’t send your request right now. Please try again shortly.",
    "rate-limit":
      "Too many attempts. Please wait a little before trying again.",
    setup: "Technical issues occurred. Please contact the site administrator.",
  };

  if (messages[message]) {
    alertBox.textContent = messages[message];
    alertBox.hidden = false;
  }
}
