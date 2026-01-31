export class ApiService {
  // Holidays
  static async getHolidays(countryCode, year) {
    const url = `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`;
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Failed to fetch holidays");
    return await response.json();
  }

  // Get country details from restcountries
  static async getCountryDetails(countryCode) {
    const url = `https://restcountries.com/v3.1/alpha/${countryCode}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch country details");
    const data = await response.json();
    return data[0];
  }

  // Available countries (Nager API)
  static async getAvailableCountries() {
    const url = `https://date.nager.at/api/v3/AvailableCountries`;
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Failed to fetch countries");
    return await response.json(); // [{countryCode: "EG", name: "Egypt"}, ...]
  }
}
