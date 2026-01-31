import { StorageService } from "../services/storage.service.js";

export class PlansView {
  constructor() {
    this.container = document.getElementById("plans-content");
  }

  loadPlans() {
    const plans = StorageService.getPlans();
    this.render(plans);
  }

  render(plans) {
    this.container.innerHTML = "";

    if (!plans.length) {
      this.container.innerHTML = "<p>No saved plans yet.</p>";
      return;
    }

    plans.forEach(plan => {
        const card = `
            <div class="plan-card">
            <div class="plan-badge">${plan.type}</div>
            <h3>${plan.name}</h3>
            <p>${plan.localName}</p>
            <p>${plan.date}</p>

            <div class="plan-card-actions">
                <button class="btn-plan-remove" data-id="${plan.id}">Delete</button>
            </div>
            </div>
        `;
        this.container.insertAdjacentHTML("beforeend", card);
    });


    this.container.querySelectorAll(".btn-plan-remove").forEach(btn => {
        btn.addEventListener("click", () => {
            StorageService.deletePlan(btn.dataset.id);
            this.loadPlans(); // يعيد تحميل البلانز بعد الحذف
        });
    });

  }
}




