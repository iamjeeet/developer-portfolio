"use strict";
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const plan = document.getElementById("demo-plan");
const preview = document.getElementById("demo-message");
const planNames = new Map([["Monthly","monthly"],["Quarterly","quarterly"],["Annual","annual"]]);
if (plan && preview) {
  const render = () => {
    const name = planNames.get(plan.value);
    if (name) preview.textContent = `Hi, I’m interested in the ${name} membership. Could you share the available trial times and confirm the price?`;
  };
  render();
  plan.addEventListener("change", render);
  plan.disabled = false;
}
