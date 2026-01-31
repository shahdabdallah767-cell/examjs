import { Router } from "./router.js";
import { HolidaysView } from "./views/holidays.view.js";
import { PlansView } from "./views/plans.view.js";
import { DashboardView } from "./views/dashboard.view.js";

document.addEventListener("DOMContentLoaded", () => {
  const router = new Router();
  const holidaysView = new HolidaysView();
  const plansView = new PlansView();
  const dashboardView = new DashboardView();

  // ربط الـ load function بالراوتر
  router.routes["holidays"].load = () => holidaysView.loadHolidays();
  router.routes["my-plans"].load = () => plansView.loadPlans();
  router.routes["dashboard"].load = () => dashboardView.init();

  router.init();
});



