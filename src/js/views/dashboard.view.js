import { AppState } from "../appState.js";
import { ApiService } from "../services/api.service.js";
import { showLoader, hideLoader } from "../utils/ui.js";

export class DashboardView {
  constructor() {
    this.countrySelect = document.getElementById("global-country");
    this.citySelect = document.getElementById("global-city");
    this.yearSelect = document.getElementById("global-year");
    this.searchBtn = document.getElementById("global-search-btn");
    this.clearBtn = document.getElementById("clear-selection-btn");

    this.selectedDestination = document.getElementById("selected-destination");
    this.selectedCountryFlag = document.getElementById("selected-country-flag");
    this.selectedCountryName = document.getElementById("selected-country-name");
    this.selectedCityName = document.getElementById("selected-city-name");

    this.countryInfoSection = document.getElementById("dashboard-country-info-section");
    this.timeDisplay = document.getElementById("country-local-time");
    this.timezoneLabel = document.querySelector(".local-time-zone");
    
    this.timerInterval = null;
    this.currentOffsetMinutes = 0;
  }

  async init() {
    showLoader("Initializing...");
    try {
      await this.loadCountries();

      this.countrySelect.addEventListener("change", async () => {
        await this.updateCityList();
      });

      this.searchBtn.addEventListener("click", () => {
        this.updateAppState();
        this.updateSelectionDisplay();
        this.loadCountryInfo();
      });

      this.clearBtn.addEventListener("click", () => {
        this.resetSelection();
      });

    } catch (err) {
      console.error(err);
    } finally {
      hideLoader();
    }
  }

  getCountryEmoji(countryCode) {
    const codePoints = countryCode
      .toUpperCase()
      .split('')
      .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  }

  async loadCountries() {
    try {
      const countries = await ApiService.getAvailableCountries();
      this.countrySelect.innerHTML = `<option value="">Select Country</option>` + 
        countries.map(c => `<option value="${c.countryCode}">${this.getCountryEmoji(c.countryCode)} ${c.name}</option>`).join('');
    } catch (err) {
      console.error(err);
    }
  }

  async updateCityList() {
    const country = this.countrySelect.value;
    if (!country) {
      this.citySelect.innerHTML = `<option value="">Select City</option>`;
      return;
    }

    const citiesByCountry = {
      EG: ["Cairo", "Alexandria", "Giza", "Luxor", "Aswan"],
      US: ["New York", "Los Angeles", "Chicago", "Miami"],
      FR: ["Paris", "Lyon", "Marseille", "Nice"],
      JP: ["Tokyo", "Osaka", "Kyoto", "Sapporo"],
      SA: ["Riyadh", "Jeddah", "Mecca", "Dammam"],
      AE: ["Dubai", "Abu Dhabi", "Sharjah"]
    };

    const cities = citiesByCountry[country] || ["General"];
    this.citySelect.innerHTML = cities.map(c => `<option value="${c}">${c}</option>`).join('');
  }

  updateSelectionDisplay() {
    const countryCode = this.countrySelect.value;
    const city = this.citySelect.value;
    if (!countryCode) return;

    this.selectedDestination.classList.remove("hidden");
    this.selectedCountryFlag.src = `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`;
    this.selectedCountryName.textContent = this.countrySelect.selectedOptions[0].textContent.split(' ').slice(1).join(' ');
    this.selectedCityName.textContent = city ? `• ${city}` : "";
  }

  updateAppState() {
    AppState.setDestination({
      country: this.countrySelect.value,
      city: this.citySelect.value,
      year: parseInt(this.yearSelect.value)
    });
  }

  async loadCountryInfo() {
    const countryCode = this.countrySelect.value;
    if (!countryCode) return;

    showLoader("Loading Details...");
    try {
      const data = await ApiService.getCountryDetails(countryCode);
      this.countryInfoSection.classList.add("active");

      const info = this.countryInfoSection;
      info.querySelector(".dashboard-country-flag").src = `https://flagcdn.com/w160/${countryCode.toLowerCase()}.png`;
      info.querySelector(".dashboard-country-title h3").textContent = data.name.common;
      info.querySelector(".official-name").textContent = data.name.official;
      info.querySelector(".region").innerHTML = `<i class="fa-solid fa-location-dot"></i> ${data.region} • ${data.subregion}`;

      const detailValues = info.querySelectorAll(".dashboard-country-detail .value");
      detailValues[0].textContent = data.capital?.[0] || "N/A";
      detailValues[1].textContent = data.population?.toLocaleString() || "N/A";
      detailValues[2].textContent = data.area ? `${data.area.toLocaleString()} km²` : "N/A";
      detailValues[3].textContent = data.region || "N/A";
      detailValues[4].textContent = data.idd?.root ? `${data.idd.root}${data.idd.suffixes?.[0] || ""}` : "N/A";
      detailValues[5].textContent = data.car?.side || "N/A";
      detailValues[6].textContent = data.startOfWeek || "N/A";

      const tzRaw = data.timezones?.[0] || "UTC+00:00";
      this.calculateOffset(tzRaw);
      this.startLiveClock(tzRaw);

    } catch (err) {
      console.error(err);
    } finally {
      hideLoader();
    }
  }

  calculateOffset(tzString) {
    let offset = 0;
    const parts = tzString.match(/([+-])(\d{1,2}):?(\d{2})?/);
    if (parts) {
      const sign = parts[1] === "+" ? 1 : -1;
      const hours = parseInt(parts[2]);
      const mins = parts[3] ? parseInt(parts[3]) : 0;
      offset = sign * (hours * 60 + mins);
    }
    this.currentOffsetMinutes = offset;
  }

  startLiveClock(label) {
    if (this.timerInterval) clearInterval(this.timerInterval);
    if (this.timezoneLabel) this.timezoneLabel.textContent = label;

    const tick = () => {
      const now = new Date();
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const countryDate = new Date(utc + (this.currentOffsetMinutes * 60000));

      this.timeDisplay.textContent = countryDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
    };

    tick();
    this.timerInterval = setInterval(tick, 1000);
  }

  resetSelection() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.countrySelect.value = "";
    this.citySelect.innerHTML = `<option value="">Select City</option>`;
    this.selectedDestination.classList.add("hidden");
    this.countryInfoSection.classList.remove("active");
  }
}

