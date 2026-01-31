import { ApiService } from "../services/api.service.js";
import { AppState } from "../appState.js";
import { showLoader, hideLoader } from "../utils/ui.js";
import { StorageService } from "../services/storage.service.js";

export class HolidaysView {
  constructor() {
    this.container = document.getElementById("holidays-content");
  }

  async loadHolidays() {
    try {
      showLoader("Loading public holidays...");

      const holidays = await ApiService.getHolidays(
        AppState.country,
        AppState.year
      );

      this.render(holidays);
    } catch (error) {
      console.error(error);
      this.container.innerHTML =
        "<p class='error'>Failed to load holidays</p>";
    } finally {
      hideLoader();
    }
  }

  render(holidays) {
    this.container.innerHTML = "";

    if (!holidays.length) {
      this.container.innerHTML = "<p>No holidays found</p>";
      return;
    }

    holidays.forEach((holiday) => {
      const [year, month, day] = holiday.date.split("-");
      const dateObj = new Date(holiday.date);
      const cleanDay = dateObj.getDate();

        const dayName = dateObj.toLocaleDateString("en-US", {
        weekday: "long",
        });

        const monthName = dateObj.toLocaleDateString("en-US", { 
            month: "short" 
        }).toUpperCase();
        

      const card = `
        <div class="holiday-card">
          <div class="holiday-card-header">
            <div class="holiday-date-box">
              <span class="day">${cleanDay}</span>
              <span class="month">${monthName}</span>
            </div>

            <button class="holiday-action-btn" title="Save to My Plans">
              <i class="fa-regular fa-heart"></i>
            </button>
          </div>

          <h3>${holiday.localName}</h3>
          <p class="holiday-name">${holiday.name}</p>

          <div class="holiday-card-footer">
            <span class="holiday-day">
                <i class="fa-regular fa-calendar"></i>
                ${dayName}
            </span>

            <span class="holiday-type-badge">
                ${holiday.types?.[0] || "Public"}
            </span>
          </div>

        </div>
      `;

      this.container.insertAdjacentHTML("beforeend", card);
    });



    this.container.querySelectorAll(".holiday-action-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const card = e.currentTarget.closest(".holiday-card");
        const plan = {
          id: btn.dataset.id,
          name: card.querySelector("h3").textContent,
          localName: card.querySelector(".holiday-name").textContent,
          date: card.querySelector(".holiday-date-box .day").textContent +
                "-" +
                card.querySelector(".holiday-date-box .month").textContent,
          type: card.querySelector(".holiday-type-badge").textContent
        };

        StorageService.savePlan(plan);
        alert("Saved to My Plans ✅");
      });
    });
  }
}
  

