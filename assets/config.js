/* DATUM construction website settings. Fill these in before the campaign goes live; leave '' to switch a feature off. */
window.DATUM_CONFIG = {
  // Production base URL (set by launch-report/set-base-url.py)
  siteBase: 'https://datum.solulab.com/construction/',
  // Live calendar for booked demos (Calendly, HubSpot Meetings, Cal.com, Google Calendar booking page or Microsoft Bookings link).
  // When set, visitors pick a meeting time right after the short form. When empty, the form sends a consultation request instead
  // and the page never claims a meeting is booked.
  bookingCalendarUrl: '',

  // Web3Forms access key (https://web3forms.com) so requests arrive by email without opening the visitor's mail app.
  web3formsKey: 'c254ec21-73fc-48ed-83fb-75a3322a0e8c',

  // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'. Analytics load only after the visitor accepts cookies.
  ga4Id: '',

  // Microsoft Clarity project ID (optional behaviour analytics; form fields are masked).
  clarityId: '',

  // Where requests go if no form key is set, and the address shown in error messages.
  salesEmail: 'scaling@solulab.com'
};
