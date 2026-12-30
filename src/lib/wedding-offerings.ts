export const offerings = [
  {
    id: 'full-service', name: 'Planning & Coordination', price: 3500, priceLabel: 'Starting at $3,500',
    copy: ['A planning partner from the early decisions through the wedding day.'],
    service: 'Planning & Coordination',
    note: '',
    details: {
      "title": "Planning and Coordination",
      "summary": "support from the early decisions through the wedding day",
      "description": "For couples who want a planning partner throughout the process—whether you need help with nearly every decision or simply don’t want to manage it all on your own. I’ll help shape the plan, find and coordinate your creative team, and keep the details moving from start to finish.",
      "inclusions": [
        "Kick-off call, plus budget creation, tracking and vendor payment scheduling",
        "Monthly meetings, progress reports and an updated planning workbook",
        "Vendor research, selection, communication and key meetings",
        "Guest accommodations, transportation, seating and layout support",
        "Custom timeline, etiquette guidance and organized planning files",
        "Final walkthrough and one-hour ceremony rehearsal",
        "Up to 12 hours of wedding-day coordination with one guaranteed assistant",
        "Ceremony setup and styling, cleanup, final payments and tips you’ve prepared"
      ]
    },
  },
  {
    id: 'month-of', name: 'Month-Of Coordination', price: 2300, priceLabel: '$2,300',
    copy: ['You’ve made the plans and booked your vendors. I take over the logistics for the final stretch. '],
    service: 'Month-Of Coordination',
    note: '',
    details: {
      "title": "Month-of Coordination",
      "summary": "leadership for the plans you’ve already made",
      "description": "You’ve made the decisions and booked your vendors. Six weeks before the wedding, I’ll get familiar with the plans, flag anything that needs attention and take the lead on the logistics. You stay in charge of the choices; I make sure everyone knows the plan and what happens next.",
      "inclusions": [
        "Planning workbook and final six-week to-do list",
        "Review of vendor contracts and confirmed details",
        "Timeline meeting, custom event flow and seating chart help",
        "Final vendor confirmations, planning meeting and venue walkthrough",
        "Wedding party instructions and one-hour ceremony rehearsal",
        "Up to 10 hours of wedding-day coordination with one guaranteed assistant",
        "Ceremony setup and styling, cleanup, final payments and tips you’ve prepared"
      ]
    },
  },
  {
    id: 'intimate', name: 'Intimate Wedding Coordination', price: 1800, priceLabel: '$1,800',
    copy: ['Day-of leadership and final details for smaller celebrations of 50 guests or fewer. '],
    service: 'Intimate Wedding Coordination',
    note: '',
    details: {
      "title": "Intimate Wedding Coordination",
      "summary": "focused support for smaller, straightforward celebrations",
      "description": "A smaller guest list doesn’t mean the day takes care of itself. I’ll review the final details, build the timeline and coordinate the day so you can spend your time with the people who are there to celebrate with you.",
      "inclusions": [
        "Planning workbook and review of your vendor details",
        "Custom timeline and final planning meeting",
        "Email and phone support for the final four weeks",
        "One-hour ceremony rehearsal",
        "Up to 8 hours of wedding-day coordination",
        "Vendor coordination, ceremony setup, styling and cleanup"
      ]
    },
  },
] as const;

export const INSTAGRAM_URL = 'https://www.instagram.com/marshallandroseevents';
