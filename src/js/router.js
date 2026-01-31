export class Router {
  constructor() {
    this.views = document.querySelectorAll(".view");
    this.navItems = document.querySelectorAll(".nav-item");
    this.pageTitle = document.getElementById("page-title");
    this.pageSubtitle = document.getElementById("page-subtitle");

    this.routes = {
      dashboard: {
        title: "Dashboard",
        subtitle: "Welcome back! Ready to plan your next adventure?",
        path: "/",
        load: null
      },
      holidays: {
        title: "Holidays",
        subtitle: "Explore public holidays around the world",
        path: "/holidays",
        load: null
      },
      events: {
        title: "Events",
        subtitle: "Find concerts, sports, and entertainment",
        path: "/events",
        load: null
      },
      weather: {
        title: "Weather Forecast",
        subtitle: "Check forecasts for any destination",
        path: "/weather",
        load: null
      },
      "long-weekends": {
        title: "Long Weekends",
        subtitle: "Find the perfect mini-trip opportunities",
        path: "/long-weekends",
        load: null
      },
      currency: {
        title: "Currency",
        subtitle: "Convert currencies with live exchange rates",
        path: "/currency",
        load: null
      },
      "my-plans": {
        title: "My Plans",
        subtitle: "Your saved holidays and events",
        path: "/plans",
        load: null
      },
      "sun-times": {
        title: "Sun Times",
        subtitle: "Check sunrise and sunset times worldwide",
        path: "/sun-times",
        load: null
      }
    };
  }

  init() {
    this.navItems.forEach(item => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const view = item.dataset.view;
        this.navigate(view);
      });
    });

    window.addEventListener("popstate", () => {
      this.handleRoute(location.pathname);
    });

    this.handleRoute(location.pathname);
  }

  navigate(viewName) {
    const route = this.routes[viewName];
    if (!route) return;

    history.pushState({}, "", route.path);
    this.setActiveView(viewName);

    // لو في load function، نشغّلها
    if (route.load) route.load();
  }

  handleRoute(path) {
    const entry = Object.entries(this.routes)
      .find(([_, value]) => value.path === path);

    const viewName = entry ? entry[0] : "dashboard";
    this.setActiveView(viewName);

    // نشغّل load function لو موجودة
    if (this.routes[viewName].load) this.routes[viewName].load();
  }

  setActiveView(viewName) {
    // Views
    this.views.forEach(view => view.classList.remove("active"));
    document.getElementById(`${viewName}-view`)?.classList.add("active");

    // Nav
    this.navItems.forEach(item => item.classList.remove("active"));
    document
      .querySelector(`.nav-item[data-view="${viewName}"]`)
      ?.classList.add("active");

    // Header
    const route = this.routes[viewName];
    this.pageTitle.textContent = route.title;
    this.pageSubtitle.textContent = route.subtitle;
  }
}
