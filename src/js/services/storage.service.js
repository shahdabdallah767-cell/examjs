export class StorageService {
  static getPlans() {
    return JSON.parse(localStorage.getItem("plans")) || [];
  }

  static savePlan(plan) {
    const plans = this.getPlans();
    // نتأكد مش متكرر
    if (!plans.find(p => p.id === plan.id)) {
      plans.push(plan);
      localStorage.setItem("plans", JSON.stringify(plans));
    }
  }

  static deletePlan(id) {
    let plans = this.getPlans();
    plans = plans.filter(p => p.id !== id);
    localStorage.setItem("plans", JSON.stringify(plans));
  }

  static clearAll() {
    localStorage.removeItem("plans");
  }
}
