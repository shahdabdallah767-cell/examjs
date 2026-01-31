export const AppState = {
  country: "EG",
  city: "Cairo",
  year: 2026,

  setDestination({ country, city, year }) {
    this.country = country;
    this.city = city;
    this.year = year;
  }
};
