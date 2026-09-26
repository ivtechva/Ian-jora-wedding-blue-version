// Utility to generate Google Calendar event link for Ian & Joradyl's Wedding

export const GOOGLE_CALENDAR_URL = (() => {
  const title = "Ian & Joradyl's Wedding";
  // February 6, 2027 at 1:30 PM Manila Time (UTC+8) -> 05:30 UTC
  // Reception concludes around 8:30 PM Manila Time (UTC+8) -> 12:30 UTC
  const dates = "20270206T053000Z/20270206T123000Z";
  const location =
    "The Transfiguration of Christ Parish, M.L. Quezon Street Extension, Brgy. San Roque, Antipolo City, Philippines";
  const details = `We are delighted to celebrate our wedding day with you!

• Ceremony: 1:30 PM (Kindly arrive by 1:00 PM) at The Transfiguration of Christ Parish, Antipolo City
• Reception: Flor's Garden, Sitio Tanza 2, Brgy. San Jose, Antipolo City
• Attire Guide: Semi-Formal Attire in shades of blue (Dusty Blue, Slate Blue, Soft Sky, Steel Blue)

Wedding Website: https://ian-jora-wedding-blue-version.vercel.app`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: dates,
    details: details,
    location: location,
    ctz: "Asia/Manila",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
})();
