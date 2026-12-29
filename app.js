const periodButtons = document.querySelectorAll(".somnath-pricing-period");
const planButtons = document.querySelectorAll(".somnath-pricing-button");
const prices = document.querySelectorAll(".somnath-pricing-price");
const units = document.querySelectorAll(".somnath-pricing-unit");
const message = document.querySelector(".somnath-pricing-message");

function showPeriod(period) {
  // Prices come from the data attributes in the HTML
  prices.forEach((price) => {
    price.textContent = Number(price.dataset[period]).toLocaleString("en-IN");
  });

  units.forEach((unit) => {
    unit.textContent = period === "yearly" ? "per year" : "per month";
  });

  periodButtons.forEach((button) => {
    const isSelected = button.dataset.period === period;
    button.classList.toggle("somnath-pricing-active", isSelected);
    button.setAttribute("aria-pressed", isSelected);
  });

  message.textContent = "";
}

periodButtons.forEach((button) => {
  button.addEventListener("click", () => showPeriod(button.dataset.period));
});

planButtons.forEach((button) => {
  button.addEventListener("click", () => {
    message.textContent = `You selected the ${button.dataset.plan} plan. This is a demo, so no payment is taken.`;
  });
});

showPeriod("monthly");
