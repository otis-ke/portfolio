const gh = 'https://github.com/otis-ke/'
const pages = 'https://otis-ke.github.io/'

// To add a project: put an 800 x 500 picture in public/img and add a line here.
const projects = [
  { title: 'Otis Hub', text: 'My lighting and electrical shop. Flip the switches, pick a lamp, order on WhatsApp.', image: 'otis-hub', live: 'https://otishub.online/', code: gh + 'otis.hub' },
  { title: 'Otis Trade', text: 'Trading dashboard for Deriv with live charts, bots, backtesting and practice money.', image: 'otis-trade', live: 'https://otistrade.online/', code: gh + 'shotgun' },
  { title: 'Otis Travel', text: 'Real hotels, lodges and camps across Kenya, seen from the ground and from above. Pick your dates, see live prices on Booking.com or Airbnb, and plan the trip.', image: 'otis-travel', live: pages + 'otis-travel/', code: gh + 'otis-travel' },
  { title: 'Taistat Consultancy Firm', text: 'Website for an AI and data consultancy in Nairobi.', image: 'taistat', live: 'https://taistat.com/' },
  { title: 'Rayora Lighting', text: 'A second lighting shop with its own look and prices, fed by the same catalogue.', image: 'rayora-lighting', live: 'https://rayoralighting.online/', code: gh + 'keznet' },
  { title: 'L&C Modeling Academy', text: 'Classes, model profiles, blog and enrolment for a modeling school in Nairobi.', image: 'lc-modeling', live: 'https://lcmodelingschool.com/', code: gh + 'lc-app' },
  { title: 'Linkosi Clothing', text: 'Online shop for a Nairobi fashion label.', image: 'linkosi-clothing', live: 'https://linkosiclothing.com/', code: gh + 'clothinglinkosi' },
  { title: 'Weather Search', text: 'Scroll through the next 24 hours and watch the sky change. Forecast, rain prediction and alerts for any city.', image: 'weather-search', live: pages + 'Weathersearch.github.io/', code: gh + 'Weathersearch.github.io' },
  { title: 'Veem Closet', text: 'Online clothes shop with search, sizes, saved items, delivery and checkout. The order goes to the shop on WhatsApp.', image: 'veem-closet', live: pages + 'veemcloset.github.io/', code: gh + 'veemcloset.github.io' },
  { title: 'Compare Location', text: 'Fly across the globe from one place to the other, then see how far apart they are, both from above, and the road between them.', image: 'compare-location', live: pages + 'user_location_compare.github.io/', code: gh + 'user_location_compare.github.io' },
  { title: 'Get Location', text: 'The earth spins, finds you and lands on your street. Then share the spot with a picture and directions.', image: 'get-location', live: pages + 'location_user.github.io/', code: gh + 'location_user.github.io' },
  { title: 'Mornica Okomo, Advocate', text: 'Website for a lawyer in Nairobi.', image: 'mornica-okomo', live: pages + 'monica-okomo/', code: gh + 'monica-okomo' },
  { title: 'Fibre Internet', text: 'Landing page for a fibre provider.', image: 'fibre', live: pages + 'fibre/', code: gh + 'fibre' },
  { title: 'Acupuncture and Wellness', text: 'Landing page for a clinic.', image: 'acupuncture', live: pages + 'Acupuncture/', code: gh + 'Acupuncture' },
  { title: 'Calculator', text: 'A calculator for the browser.', image: 'calculator', live: pages + 'calculator.github.io/', code: gh + 'calculator.github.io' },
  { title: 'Tic Tac Toe', text: 'The classic game for two players.', image: 'tic-tac-toe', live: pages + 'tictactoe.github.io/', code: gh + 'tictactoe.github.io' },
  { title: 'Creative Minds', text: 'Group project from my time at ALX.', image: 'creative-minds', live: pages + 'alxportfolioproject.github.io/', code: gh + 'alxportfolioproject.github.io' },
  { title: 'Hospital Management', text: 'Desktop system for a hospital, in VB.NET.', image: 'hospital', code: gh + 'hospital_management-system' },
]

export default projects
