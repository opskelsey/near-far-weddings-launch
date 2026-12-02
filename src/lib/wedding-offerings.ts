export const offerings = [
  {
    id: 'month-of', name: 'Month-Of Coordination', price: 1800, priceLabel: 'Starting at $1,800',
    tagline: "You’ve made the plans. We’ll make them happen.",
    copy: ["You’ve found your venue, booked your vendors, and made the decisions that will make your wedding yours. Now you need someone to pull everything together, manage the moving pieces, and make sure the day goes according to plan.", "We’ll step in six weeks before your wedding to get up to speed, organize the final details, coordinate your vendor team, and take the lead on wedding-day logistics. You stay in control of the vision. We take care of making it happen."],
    timing: "Starting six weeks before your wedding",
    includesLabel: "What’s included",
    groups: [
      { title: "01. Final planning & organization", intro: "Getting everything organized before the wedding.", items: ["Personalized planning workbook and final details checklist", "Dedicated six-week planning period with email and phone support", "Review of vendor contracts, planning documents, and outstanding details", "Customized wedding-day timeline and production schedule", "Planning and logistics meeting to review your plans", "Assistance finalizing seating arrangements", "Guidance on family communication and wedding etiquette", "Coordination of personal décor drop-off (up to seven days before the wedding, subject to agreed arrangements)"] },
      { title: "02. Vendor coordination", intro: "Making sure everyone knows where to be, when to arrive, and what to do.", items: ["Confirmation of contracted vendors and their responsibilities", "Communication of final logistics, arrival instructions, and timelines", "Distribution of individualized vendor schedules", "Final planning meeting approximately two weeks before the wedding", "Final venue walkthrough with relevant vendors", "Central point of contact for your entire vendor team"] },
      { title: "03. Wedding-day management", intro: "Taking the lead so you don’t have to.", items: ["Up to eight hours of on-site wedding management", "Coordination of vendor arrivals, setup, and departures", "Oversight of agreed-upon ceremony and reception setup", "Placement of personal décor, signage, seating details, and other agreed-upon items", "Management of the wedding-day timeline and event transitions", "Coordination of ceremony cues, cocktail hour, dinner, speeches, and entertainment", "One-hour ceremony rehearsal during wedding week", "Distribution of prepared vendor payments and gratuities"] },
      { title: "04. Breakdown & wrap-up", intro: "Making sure the last details are handled, too.", items: ["Oversight of agreed-upon reception breakdown and cleanup", "Coordination of personal item collection and designated belongings", "Direction of vendors and wedding party through final departures"] },
    ],
    footnote: "Greater Phoenix travel included. Additional hours, services, or travel outside the included area can be arranged separately.",
    service: 'Month-Of Coordination',
  },
  {
    id: 'full-service', name: 'Wedding Planning & Management', price: 3500, priceLabel: 'Starting at $3,500',
    copy: ["From “we just got engaged” to “the last guest just left,” I’ll keep the logistics moving—budget, vendors, contracts, timeline, communication—and make sure nothing falls through the cracks."],
    includes: ['Everything in Month-Of Coordination', 'Vendor sourcing: shortlists matched to your style and budget, plus outreach and booking support', 'Budget management and payment tracking through your wedding date', 'Attendance at venue tours, vendor meetings, and tastings', 'Contract review support: what to look for, questions to ask, and deadlines to track', 'Guest logistics: invitation and RSVP timeline, seating chart, and signage plan', 'Arranging travel accommodations', 'Monthly planning check-ins'],
    service: 'Wedding Planning & Management',
  },
] as const;

export const INSTAGRAM_URL = 'https://www.instagram.com/marshallandroseevents';
