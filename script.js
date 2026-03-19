document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});

const quizSelections = {};
const intentCards = document.querySelectorAll("[data-intent]");
const timelineButtons = document.querySelectorAll("[data-timeline]");
const pathwaySummary = document.querySelector("[data-pathway-summary] span");
const bookingHeadline = document.querySelector("[data-booking-headline]");
const bookingCtaLabel = document.querySelector("[data-booking-cta-label]");
const bookingHelper = document.querySelector("[data-booking-helper]");

const funnelState = {
  intent: "",
  intentCta: "",
  timeline: "",
};

function renderFunnelState() {
  const summary = [funnelState.intent, funnelState.timeline]
    .filter(Boolean)
    .join(" | ");

  if (pathwaySummary) {
    pathwaySummary.textContent = summary || "Nothing selected yet";
  }

  if (!funnelState.intent) {
    if (bookingHeadline) {
      bookingHeadline.textContent = "Start with the meeting, then build the plan.";
    }

    if (bookingCtaLabel) {
      bookingCtaLabel.textContent = "Book your meeting here.";
    }

    if (bookingHelper) {
      bookingHelper.textContent =
        "Tell Nat what you need help with and lock in the next step.";
    }

    return;
  }

  if (bookingHeadline) {
    bookingHeadline.textContent = `${funnelState.intent} strategy starts with the right conversation.`;
  }

  if (bookingCtaLabel) {
    bookingCtaLabel.textContent = funnelState.intentCta || "Book your meeting here.";
  }

  if (bookingHelper) {
    const timelineCopy = funnelState.timeline
      ? ` Timeline: ${funnelState.timeline}.`
      : "";

    bookingHelper.textContent =
      `You selected ${funnelState.intent}.${timelineCopy} Book the meeting and we will tailor the conversation around that.`;
  }
}

intentCards.forEach((card) => {
  card.addEventListener("click", () => {
    intentCards.forEach((item) => {
      item.classList.remove("is-selected");
    });

    card.classList.add("is-selected");
    funnelState.intent = card.dataset.intent || "";
    funnelState.intentCta = card.dataset.intentCta || "";
    renderFunnelState();
  });
});

timelineButtons.forEach((button) => {
  button.addEventListener("click", () => {
    timelineButtons.forEach((item) => {
      item.classList.remove("is-selected");
    });

    button.classList.add("is-selected");
    funnelState.timeline = button.dataset.timeline || "";
    renderFunnelState();
  });
});
