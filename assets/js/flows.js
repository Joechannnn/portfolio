(function () {
  "use strict";

  var PROJECTS = {
  "inventory": {
    "title": "Inventory in View",
    "kicker": "Operations · From records to daily work",
    "intro": "As UX Designer at Kolorbox Ltd, I designed BigBigAir’s inventory GUI for allocating stock to pickup, shipping and market events. These recreations show the finished inventory GUI and its reference structure. The operational values, products, suppliers and identifiers are fictional portfolio examples.",
    "back": "inventory.html",
    "accent": "#457aa6",
    "coverage": "3 interface views + 1 reference recreation",
    "layout": "Overview · incomplete journey evidence",
    "groups": [
      {
        "title": "Assess, inspect, replenish",
        "note": "The finished interface with sample data.",
        "items": [
          {
            "src": "../assets/img/inventory/overview.webp",
            "label": "Inventory overview",
            "alt": "Recreated stock overview with sample quantities and grouped products",
            "format": "screen",
            "id": "screen-1",
            "note": "Read availability and replenishment priorities using fictional data.",
            "width": 2160,
            "height": 1875
          },
          {
            "src": "../assets/img/inventory/detail.webp",
            "label": "SKU states and actions",
            "alt": "Recreated product group with healthy, low and out-of-stock examples",
            "format": "screen",
            "id": "screen-2",
            "note": "Expand a product group to inspect SKU states and actions.",
            "width": 2160,
            "height": 1935
          },
          {
            "src": "../assets/img/inventory/restock.webp",
            "label": "Replenishment workflow",
            "alt": "Recreated replenishment orders using fictional supplier and order details",
            "format": "screen",
            "id": "screen-3",
            "note": "Inspect replenishment orders and their current status. Completion is not shown.",
            "width": 2160,
            "height": 1740
          }
        ],
        "id": "evidence-1",
        "kind": "overview"
      },
      {
        "title": "The reference structure",
        "note": "An anonymised recreation of the record-heavy administration view supplied as the starting reference.",
        "items": [
          {
            "src": "../assets/img/inventory/legacy.webp",
            "label": "Reference · Administrative records",
            "alt": "Recreated legacy table using fictional records",
            "format": "screen",
            "id": "screen-1",
            "note": "Compare the record-oriented reference structure with the finished GUI.",
            "width": 2160,
            "height": 1650
          }
        ],
        "id": "evidence-2",
        "kind": "overview"
      }
    ],
    "evidence": "These are selected screens. Completion and recovery states are not included, so they do not show complete journeys."
  },
  "crm": {
    "title": "好大個網 CRM",
    "kicker": "Audience to Action · Decision system",
    "intro": "As UX Designer at Kolorbox Ltd, I designed BigBigAir’s CRM prototype around six RFM segments. A member’s last payment tells us how recently they bought. For frequency and monetary value, we look at purchases, months of paid subscription coverage and spending over the past 365 days.",
    "back": "crm.html",
    "accent": "#c80815",
    "coverage": "6 interface captures",
    "layout": "Overview · incomplete journey evidence",
    "groups": [
      {
        "title": "Audience and campaign overview",
        "note": "The dashboard shows audience health and campaign performance before the user opens an activity.",
        "items": [
          {
            "src": "../assets/img/crm/flows/dashboard-overview.webp",
            "label": "Management dashboard",
            "alt": "CRM dashboard with six member groups, a chart of their share of the audience and a campaign revenue graph",
            "format": "screen",
            "id": "screen-1",
            "note": "The prototype cards use a mix of spending, subscription and activity labels, including High spenders and Newly active. Each card shows the group’s size and how it has changed.",
            "width": 1440,
            "height": 1200
          },
          {
            "src": "../assets/img/crm/flows/campaign-list.webp",
            "label": "Campaign portfolio",
            "alt": "CRM campaign list comparing status, batches, revenue and conversion",
            "format": "screen",
            "id": "screen-2",
            "note": "Compare existing campaign states and results.",
            "width": 1440,
            "height": 1200
          }
        ],
        "id": "evidence-1",
        "kind": "overview"
      },
      {
        "title": "Turn an audience into a campaign",
        "note": "The audience-management concept and builder capture show how an audience feeds into campaign creation. They cover part of the launch process.",
        "items": [
          {
            "src": "../assets/img/crm/flows/member-list-concept.webp",
            "label": "Audience management concept",
            "alt": "CRM member-management interface connecting selection to campaign creation",
            "format": "web",
            "id": "screen-1",
            "note": "Managers can filter the list and select members by hand to build a campaign group across segments. The list uses anonymised details.",
            "width": 1440,
            "height": 1437
          },
          {
            "src": "../assets/img/crm/flows/campaign-builder.webp",
            "label": "Campaign builder",
            "alt": "CRM campaign builder with audience selection, launch steps and live cost estimates",
            "format": "screen",
            "id": "screen-2",
            "note": "Review the available builder state and its estimate. Intermediate steps and launch confirmation are not available.",
            "width": 1440,
            "height": 1200
          }
        ],
        "id": "evidence-2",
        "kind": "overview"
      },
      {
        "title": "Inspect the member behind the segment",
        "note": "A member’s subscription plan and content engagement give managers context alongside their RFM segment. These profiles use mock data.",
        "items": [
          {
            "src": "../assets/img/crm/flows/member-profile-traits.webp",
            "label": "Trait explanation",
            "alt": "CRM member profile with commercial and engagement traits",
            "format": "portrait",
            "id": "screen-1",
            "note": "The profile shows order count and last purchase date alongside engagement scores based on viewing and notification clicks. The coloured badges are example groups.",
            "width": 1161,
            "height": 1600
          },
          {
            "src": "../assets/img/crm/flows/member-profile-spend.webp",
            "label": "Transaction evidence",
            "alt": "CRM member profile showing spending history and transaction evidence",
            "format": "web",
            "id": "screen-2",
            "note": "Dated order amounts show when the member bought products and how much they spent. The profile also lists subscription spending and BBCoins purchases.",
            "width": 1440,
            "height": 1437
          }
        ],
        "id": "evidence-3",
        "kind": "overview"
      }
    ],
    "evidence": "This section includes prototype captures and a labelled audience concept. Intermediate builder steps, launch confirmation and recovery states are not included."
  },
  "scene": {
    "title": "SCENE × Horror Online",
    "kicker": "Crossover launch · UX/UI, delivery and marketing",
    "intro": "As UX Designer at Kolorbox Ltd, I designed the campaign site and the purchase flow, coordinated implementation and managed promotion, including Edmond’s one-day store manager event (Edmond 一日店長). The live screens trace how a visitor discovers the collection, configures a T-shirt and opens checkout.",
    "back": "scene.html",
    "accent": "#c43a32",
    "coverage": "10 live desktop screenshots",
    "groups": [
      {
        "id": "campaign",
        "title": "Discover the collection",
        "shortTitle": "Campaign and styles",
        "kind": "flow",
        "actor": "Shopper",
        "note": "The campaign introduces the two brands and gives each T-shirt a direct route into its own options.",
        "items": [
          {
            "id": "campaign-landing",
            "src": "../assets/img/scene/flows/campaign-landing.jpg",
            "label": "Enter the campaign",
            "alt": "Live SCENE × Horror Online hero showing the phoenix animation, the scroll prompt and the shop action",
            "format": "wide",
            "note": "One frame from the animated entrance. The header gives visitors a way to jump straight to shopping.",
            "width": 1280,
            "height": 720
          },
          {
            "id": "campaign-story",
            "src": "../assets/img/scene/flows/campaign-story.jpg",
            "label": "Read the anniversary story",
            "alt": "Live campaign story with the Chinese anniversary headline and the co-branded garment label",
            "format": "wide",
            "note": "The scroll prompt leads to the anniversary story and the label that carries both identities.",
            "width": 1280,
            "height": 720
          },
          {
            "id": "compare-designs",
            "src": "../assets/img/scene/flows/compare-designs.jpg",
            "label": "Compare the two styles",
            "alt": "Two SCENE T-shirt cards with style names, print descriptions, starting prices and separate customization actions",
            "format": "wide",
            "note": "Each card names the print treatment, shows the starting price and opens that shirt’s selector.",
            "width": 1280,
            "height": 720
          }
        ],
        "resume": {
          "target": "configure",
          "label": "Continue to the shirt selector"
        }
      },
      {
        "id": "configure",
        "title": "Preview the print and choose a size",
        "shortTitle": "Configure a T-shirt",
        "kind": "flow",
        "actor": "Shopper",
        "note": "The garment preview stays next to the size and quantity controls. A size is required before the shirt can be added.",
        "items": [
          {
            "id": "configure-front",
            "src": "../assets/img/scene/flows/configure-front.jpg",
            "label": "Inspect the chest print",
            "alt": "Style 01 front view alongside the chest print, size and quantity controls",
            "format": "wide",
            "note": "The front preview puts the chest mark next to the controls for fit and quantity.",
            "width": 1280,
            "height": 720
          },
          {
            "id": "size-guide",
            "src": "../assets/img/scene/flows/size-guide.jpg",
            "label": "Open the size guide",
            "alt": "Expanded size chart with F to XXL rows and garment measurements in centimetres",
            "format": "wide",
            "note": "The chart opens beneath the size selector so shoppers can compare measurements in place.",
            "width": 1280,
            "height": 720
          },
          {
            "id": "configure-back",
            "src": "../assets/img/scene/flows/configure-back.jpg",
            "label": "Confirm the size and reverse print",
            "alt": "Back preview of Style 01 beside the M-size configuration, HK$550 total and enabled Add to cart button",
            "format": "wide",
            "note": "After size M is chosen, the summary shows the selected size, one shirt and the total. The back preview lets shoppers check the larger print.",
            "width": 1280,
            "height": 720,
            "routes": [
              {
                "target": "checkout:cart-summary",
                "label": "Continue with the T-shirt"
              }
            ]
          },
          {
            "id": "optional-bundle",
            "src": "../assets/img/scene/flows/optional-bundle.jpg",
            "label": "Preview the optional bundle",
            "alt": "Bundle switch selected beside the reverse preview, with the total refreshed to HK$818",
            "format": "wide",
            "note": "The laundry powder and four-leaf water bundle adds HK$268 and refreshes the total on the same screen.",
            "width": 1280,
            "height": 720,
            "state": "Optional add-on"
          }
        ]
      },
      {
        "id": "checkout",
        "title": "Review the basket and delivery",
        "shortTitle": "Cart and checkout",
        "kind": "flow",
        "actor": "Shopper",
        "note": "This checkout example follows the size M shirt on its own.",
        "from": {
          "target": "configure:configure-back",
          "label": "From the selected shirt"
        },
        "items": [
          {
            "id": "cart-summary",
            "src": "../assets/img/scene/flows/cart-summary.webp",
            "label": "Add the selected shirt",
            "alt": "SCENE shirt with size M selected and a fixed cart bar showing one item and HK$550",
            "format": "wide",
            "note": "The fixed bar shows the item count, subtotal and checkout action without losing the product context.",
            "width": 2160,
            "height": 1053
          },
          {
            "id": "checkout-basket",
            "src": "../assets/img/scene/flows/checkout-basket.webp",
            "label": "Review the checkout form",
            "alt": "Basket with the selected size M shirt, blank contact fields, SFHK locker instructions and guest or account purchase options",
            "format": "wide",
            "note": "The basket carries the shirt and size into the delivery form. The shopper can continue as a guest or with an account.",
            "width": 1500,
            "height": 1342
          },
          {
            "id": "checkout-delivery-options",
            "src": "../assets/img/scene/flows/checkout-delivery-options.webp",
            "label": "Compare delivery methods",
            "alt": "Expanded shipping selector for the same SCENE T-shirt basket",
            "format": "wide",
            "note": "The selector lists locker pickup, address delivery, store pickup and international shipping.",
            "width": 1500,
            "height": 1342
          }
        ]
      }
    ],
    "layout": "Desktop capture",
    "evidence": "Live screenshots from the SCENE × Horror Online collection on 8 December 2026. The guest checkout shows blank recipient fields and ends at delivery options. The phoenix illustration is by the collaborating artist."
  },
  "aapoakgy": {
    "title": "AAPOAKGY",
    "kicker": "Concept to launch · Brand and product design",
    "intro": "I led AAPOAKGY from brand and product definition through UX/UI design and developer coordination. The live screens follow one red ammolite specimen from the catalogue to the shopping bag and checkout.",
    "back": "aapoakgy.html",
    "accent": "#38a88c",
    "coverage": "8 live desktop screenshots",
    "groups": [
      {
        "id": "browse",
        "title": "Find a specimen by colour",
        "shortTitle": "Browse by colour",
        "kind": "flow",
        "actor": "Shopper",
        "note": "The homepage leads into the catalogue. This route starts with colour, then narrows the collection to red specimens.",
        "items": [
          {
            "id": "home",
            "src": "../assets/img/aapoakgy/flows/home.jpg",
            "label": "Enter the website",
            "alt": "Live AAPOAKGY homepage with its blue introduction and Browse Ammolite navigation",
            "format": "wide",
            "surface": "light",
            "note": "The homepage introduces the brand and gives visitors a clear entry into the ammolite catalogue.",
            "width": 1280,
            "height": 720
          },
          {
            "id": "discover-colour",
            "src": "../assets/img/aapoakgy/flows/discover-colour.jpg",
            "label": "Choose a colour",
            "alt": "Find Your Ammolite page with colour options from red through purple",
            "format": "wide",
            "surface": "light",
            "note": "The discovery page offers separate routes by colour, product type and application. Red is the route followed here.",
            "width": 1280,
            "height": 720
          },
          {
            "id": "red-results",
            "src": "../assets/img/aapoakgy/flows/red-results.jpg",
            "label": "Compare the red specimens",
            "alt": "Red ammolite results with specimen identifiers, individual photos, prices and a sort control",
            "format": "wide",
            "surface": "light",
            "note": "The result cards identify each specimen and show its own photograph and price. Selecting M001-042 opens the exact item.",
            "width": 1280,
            "height": 720
          }
        ],
        "resume": {
          "target": "specimen:specimen-detail",
          "label": "Open the selected specimen"
        }
      },
      {
        "id": "specimen",
        "title": "Inspect the individual stone",
        "shortTitle": "Specimen detail",
        "kind": "flow",
        "actor": "Shopper",
        "note": "The detail page keeps the photograph, price and colour distribution together for M001-042.",
        "items": [
          {
            "id": "specimen-detail",
            "src": "../assets/img/aapoakgy/flows/specimen-detail.jpg",
            "label": "Read the colour breakdown",
            "alt": "Product page for M001-042 with its photograph, price and a colour-distribution chart",
            "format": "wide",
            "surface": "light",
            "note": "The chart shows the proportions of the colours next to the photograph and specimen ID.",
            "width": 1280,
            "height": 720,
            "routes": [
              {
                "target": "checkout:shopping-bag",
                "label": "Follow this specimen into the shopping bag"
              }
            ]
          },
          {
            "id": "specimen-photo-viewer",
            "src": "../assets/img/aapoakgy/flows/specimen-photo-viewer.jpg",
            "label": "Open another photo at full size",
            "alt": "Photo viewer with an alternate angle of specimen M001-042 and previous, next, zoom and close controls",
            "format": "wide",
            "surface": "light",
            "note": "The photo viewer lets shoppers move through images of the same specimen without leaving its product page.",
            "width": 1280,
            "height": 720
          }
        ]
      },
      {
        "id": "checkout",
        "title": "Review the bag and delivery",
        "shortTitle": "Bag and checkout",
        "kind": "flow",
        "actor": "Shopper",
        "note": "The same specimen ID, photo and price carry through from the product page to the order summary.",
        "from": {
          "target": "specimen:specimen-detail",
          "label": "From the specimen page"
        },
        "items": [
          {
            "id": "shopping-bag",
            "src": "../assets/img/aapoakgy/flows/shopping-bag.jpg",
            "label": "Review the shopping bag",
            "alt": "AAPOAKGY shopping bag with specimen M001-042, its photo and price, and a checkout button",
            "format": "wide",
            "surface": "light",
            "note": "The bag keeps the exact stone visible with its price and the order total.",
            "width": 1280,
            "height": 720
          },
          {
            "id": "checkout-form",
            "src": "../assets/img/aapoakgy/flows/checkout-form.jpg",
            "label": "Open checkout",
            "alt": "Checkout with blank recipient, phone and email inputs, the SFHK locker notice, a payment selector and M001-042 in the order summary",
            "format": "wide",
            "surface": "light",
            "note": "Delivery and payment fields sit alongside the order summary. Selecting an SF locker shows the app notification and freight terms.",
            "width": 1280,
            "height": 720
          },
          {
            "id": "delivery-options",
            "src": "../assets/img/aapoakgy/flows/delivery-options.jpg",
            "label": "Compare delivery choices",
            "alt": "Expanded delivery menu offering SF locker, address delivery, self pickup and overseas delivery",
            "format": "wide",
            "surface": "light",
            "note": "The delivery menu shows the available ways to receive the same order.",
            "width": 1280,
            "height": 720
          }
        ]
      }
    ],
    "layout": "Desktop capture",
    "evidence": "Live screenshots from aapoakgy.com on 8 December 2026. The checkout shows blank recipient fields and ends at the delivery selection."
  },
  "edmondpoon": {
    "title": "edmondpoon.com",
    "kicker": "Programme discovery, playback and shopping",
    "intro": "I lead UX/UI design for edmondpoon.com at Kolorbox Ltd. Follow a viewer from the homepage into Horror Online, through the episode archive and into the player. The shop screens show how a shopper finds a product, adds it to the basket and checks the delivery options.",
    "back": "edmondpoon.html",
    "accent": "#be1522",
    "coverage": "14 live desktop screenshots",
    "groups": [
      {
        "id": "watch",
        "title": "Find and watch an episode",
        "shortTitle": "Watch on demand",
        "kind": "flow",
        "actor": "Viewer",
        "note": "The route starts at the featured programme and ends with a chapter open in the episode player.",
        "items": [
          {
            "id": "home",
            "src": "../assets/img/edmond/flows/home.jpg",
            "label": "Enter from the homepage",
            "alt": "EdmondPoon homepage with the Horror Online feature and its Watch now button below a shop banner",
            "note": "Horror Online has a direct Watch now entry beneath the promotion at the top of the homepage.",
            "format": "wide",
            "width": 1280,
            "height": 720
          },
          {
            "id": "channel-horror",
            "src": "../assets/img/edmond/flows/channel-horror.jpg",
            "label": "Open the Horror Online channel",
            "alt": "Horror Online channel landing with highlights and play buttons, broadcast hours and the Episodes tab",
            "note": "The channel shows highlights, playback, broadcast hours and membership access. Episodes and My List sit just below.",
            "format": "wide",
            "width": 1280,
            "height": 720
          },
          {
            "id": "channel-episodes",
            "src": "../assets/img/edmond/flows/channel-episodes.jpg",
            "label": "Scan the latest episodes",
            "alt": "Horror Online episode rail with dates, numbered segments, save icons and an All episodes link",
            "note": "Each card shows its air date and named segments. All episodes opens the full archive.",
            "format": "wide",
            "width": 1280,
            "height": 720
          },
          {
            "id": "channel-archive",
            "src": "../assets/img/edmond/flows/channel-archive.jpg",
            "label": "Explore the full episode archive",
            "alt": "Horror Online archive with a search box, four episode cards and page navigation along the bottom",
            "note": "Viewers can search the catalogue or jump between pages. Cards retain episode dates and segment names so viewers can choose what to watch.",
            "format": "wide",
            "width": 1280,
            "height": 720
          },
          {
            "id": "vod-player",
            "src": "../assets/img/edmond/flows/vod-player.jpg",
            "label": "Watch on demand",
            "alt": "Horror Online player showing a studio segment beside its chapter list, with playback controls and a video or audio switch",
            "note": "The video stays beside the numbered chapter list. Viewers can seek within the current chapter, pick another chapter or switch to audio.",
            "format": "wide",
            "width": 1280,
            "height": 720,
            "state": "Member playback"
          }
        ]
      },
      {
        "id": "explore",
        "title": "Explore other channels and live times",
        "shortTitle": "Channels and schedule",
        "kind": "overview",
        "note": "The homepage offers more programme formats. The live schedule is available from the site menu.",
        "items": [
          {
            "id": "explore-channels",
            "src": "../assets/img/edmond/flows/explore-channels.jpg",
            "label": "Browse the programme rail",
            "alt": "Homepage rail with cards for 旺來88, 贏到開晒巷 and 情感寶密電波",
            "note": "A horizontal rail lets viewers discover other programmes from the same homepage.",
            "format": "wide",
            "width": 1280,
            "height": 720
          },
          {
            "id": "channel-racing",
            "src": "../assets/img/edmond/flows/channel-racing.jpg",
            "label": "Open another channel",
            "alt": "贏到開晒巷 channel page with playback, a paid-member area, broadcast times and episode entry",
            "note": "贏到開晒巷 uses the same channel layout with its own artwork and an entry to its member area.",
            "format": "wide",
            "width": 1280,
            "height": 720
          },
          {
            "id": "live-schedule",
            "src": "../assets/img/edmond/flows/live-schedule.jpg",
            "label": "Check live broadcast times",
            "alt": "Live schedule dialogue with a day selector and separate time slots for two programmes",
            "note": "The schedule groups broadcasts by day so viewers can check when their programme goes live.",
            "format": "wide",
            "width": 1280,
            "height": 720
          }
        ]
      },
      {
        "id": "shop",
        "title": "Browse the shop and open the basket",
        "shortTitle": "Shop",
        "kind": "flow",
        "actor": "Shopper",
        "note": "This example follows a SCENE product from its collection through the detail view to the checkout button.",
        "items": [
          {
            "id": "shop-overview",
            "src": "../assets/img/edmond/flows/shop-overview.webp",
            "label": "Enter the shop",
            "alt": "EdmondPoon shop homepage with a search bar and featured collection carousel",
            "note": "The shop opens with search and featured collections.",
            "format": "wide",
            "width": 2160,
            "height": 1053
          },
          {
            "id": "shop-list",
            "src": "../assets/img/edmond/flows/shop-list.webp",
            "label": "Browse a collection",
            "alt": "Shop category rail and SCENE product cards showing sellers, prices and buy or preorder buttons",
            "note": "The collection shows seller, price and purchase options on each product card.",
            "format": "wide",
            "width": 2160,
            "height": 1053
          },
          {
            "id": "product-detail",
            "src": "../assets/img/edmond/flows/product-detail.webp",
            "label": "Read the product details",
            "alt": "SCENE Phoenix laundry powder detail with seller, image, price, description and purchase button",
            "note": "The product opens in place, with its seller, price and purchase button above the description.",
            "format": "wide",
            "width": 1800,
            "height": 1404
          },
          {
            "id": "cart-summary",
            "src": "../assets/img/edmond/flows/cart-summary.webp",
            "label": "Review quantity and total",
            "alt": "Product detail with one item selected and a fixed basket bar displaying the HK$98 total and checkout button",
            "note": "The basket bar shows the item count and subtotal together with the checkout action.",
            "format": "wide",
            "width": 2160,
            "height": 1053,
            "routes": [
              {
                "target": "checkout:checkout-basket",
                "label": "Continue to checkout"
              }
            ]
          }
        ]
      },
      {
        "id": "checkout",
        "title": "Review delivery at checkout",
        "shortTitle": "Checkout",
        "kind": "flow",
        "actor": "Shopper",
        "note": "The basket holds the item, recipient fields and delivery settings before the shopper chooses a guest or account checkout.",
        "from": {
          "target": "shop:cart-summary",
          "label": "From the basket bar"
        },
        "items": [
          {
            "id": "checkout-basket",
            "src": "../assets/img/edmond/flows/checkout-basket.webp",
            "label": "Check the basket and locker instructions",
            "alt": "Checkout basket with blank recipient fields, an SF locker selection and an acknowledgement above guest and account buttons",
            "note": "For an SF locker, the form explains that pickup notifications arrive in the SFHK app and that freight is due on delivery. Shoppers acknowledge those details before continuing.",
            "format": "wide",
            "width": 1500,
            "height": 1278,
            "state": "Guest checkout available"
          },
          {
            "id": "checkout-delivery-options",
            "src": "../assets/img/edmond/flows/checkout-delivery-options.webp",
            "label": "Compare delivery methods",
            "alt": "Expanded delivery menu listing locker, mainland China, Hong Kong and Macau address delivery, store pickup, and international shipping",
            "note": "The same menu offers locker pickup, address delivery, store pickup and international shipping.",
            "format": "wide",
            "width": 1500,
            "height": 1278
          }
        ]
      }
    ],
    "layout": "Desktop capture",
    "evidence": "Captured on the live site on 8 December 2026. Playback shows the signed-in member view. The checkout example uses blank recipient fields and ends at the delivery selection."
  },
  "vfit24": {
    "title": "V-FIT24",
    "kicker": "Minutes Pay · Member and staff journeys",
    "intro": "I designed Minutes Pay around two questions the gym had to answer at any hour. Could a member get through the door, and could they see what they owed? Follow a visit from sign-up to checkout, then see how customer service opens a door remotely or reviews a disputed fee.",
    "back": "vfit24.html",
    "accent": "#08b9df",
    "coverage": "3 core journeys · 5 recovery paths · 1 context artifact",
    "groups": [
      {
        "id": "member",
        "title": "Register, enter, settle",
        "kind": "flow",
        "actor": "Member",
        "note": "After phone verification, members can buy minutes for their wallet. Larger top-ups include bonus minutes to encourage members to buy more time in one go. The next screens follow a visit from the entry scan through to checkout.",
        "items": [
          {
            "id": "landing",
            "src": "../assets/img/vfit24/flows/landing.webp",
            "label": "Choose membership",
            "note": "Start registration from the self-service gym entry.",
            "alt": "Choose membership: Start registration from the self-service gym entry.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Start"
          },
          {
            "id": "register",
            "src": "../assets/img/vfit24/flows/register.webp",
            "label": "Create an account",
            "note": "Enter contact details and a member name.",
            "alt": "Create an account: Enter contact details and a member name.",
            "format": "portrait",
            "width": 774,
            "height": 1600
          },
          {
            "id": "otp",
            "src": "../assets/img/vfit24/flows/otp.webp",
            "label": "Verify the phone",
            "note": "Submit the one-time code to establish account access.",
            "alt": "Verify the phone: Submit the one-time code to establish account access.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Decision",
            "routes": [
              {
                "target": "otp-recovery",
                "label": "No code? Follow verification recovery ↗"
              }
            ]
          },
          {
            "id": "home",
            "src": "../assets/img/vfit24/flows/home.webp",
            "label": "Check plans and balance",
            "note": "Before entry, the welcome panel puts the door control within reach. I kept the available minutes and top-up action together at the top so a member can check their balance on the way in.",
            "alt": "Member home with available minutes and a top-up button at the top, followed by a welcome panel with the door control.",
            "format": "portrait",
            "width": 774,
            "height": 1600
          },
          {
            "id": "scan",
            "src": "../assets/img/vfit24/flows/scan.webp",
            "label": "Scan at the door",
            "note": "The QR code at the entrance lets members request access. If the scan fails, they can type the code printed beneath it.",
            "alt": "QR scanner for gym entry with an option to enter the code manually.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Decision",
            "routes": [
              {
                "target": "door-recovery",
                "label": "QR fails? Use a code or get help ↗"
              }
            ]
          },
          {
            "id": "timer",
            "src": "../assets/img/vfit24/flows/timer.webp",
            "label": "See time in use",
            "note": "Once inside, the same panel shows the gym name and a running timer beside the door and checkout button. The wallet balance stays at the top, separate from the time spent on this visit.",
            "alt": "Member home during a visit, with the wallet balance above a session timer, gym name and combined door and checkout button.",
            "format": "portrait",
            "width": 774,
            "height": 1600
          },
          {
            "id": "checkout",
            "src": "../assets/img/vfit24/flows/checkout.webp",
            "label": "Review and unlock",
            "note": "At HK$1 a minute, the hour shown here costs HK$60. A regular visit reaches the HK$120 Day Pass cap at two hours. After testing, I worked with the developer to keep the door button available for five minutes after payment so members had time to leave.",
            "alt": "Checkout showing a 60-minute visit, the HK$60 total, the Day Pass rule and the Confirm and unlock button.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Decision"
          },
          {
            "id": "transaction",
            "src": "../assets/img/vfit24/flows/transaction.webp",
            "label": "Inspect the transaction",
            "note": "I put the appeal link beside the recorded fee so members could ask staff to check this particular visit.",
            "alt": "Member transaction with entry and checkout times, the HK$60 charge, the change in balance and a fee appeal link.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Complete",
            "routes": [
              {
                "target": "appeals",
                "label": "Incorrect charge? Follow the staff appeal path ↗"
              }
            ]
          }
        ],
        "outcome": "The five-minute exit buffer is free. Once the button expires, customer service can open the door remotely during service hours. After hours, members can scan the exit QR code inside the gym to leave. The system records that exit as a HK$120 Day Pass, and the member can request a review."
      },
      {
        "id": "otp-recovery",
        "title": "Restore account access",
        "kind": "recovery",
        "actor": "Member",
        "note": "If the SMS code does not arrive, try the alternative method before contacting staff. Staff take over the unresolved access problem; contacting them does not confirm that access has been restored.",
        "items": [
          {
            "id": "otp",
            "src": "../assets/img/vfit24/flows/otp.webp",
            "label": "Check delivery options",
            "note": "The verification screen offers resend and WhatsApp verification.",
            "alt": "Check delivery options: The verification screen offers resend and WhatsApp verification.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Trigger"
          },
          {
            "id": "otp-options",
            "src": "../assets/img/vfit24/flows/otp-options.webp",
            "label": "Try another method",
            "note": "Use the WhatsApp resend option; continuing failure leads to support.",
            "alt": "Try another method: Use the WhatsApp resend option; continuing failure leads to support.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Decision"
          },
          {
            "id": "support",
            "src": "../assets/img/vfit24/flows/support.webp",
            "label": "Contact support",
            "note": "Ask staff to resolve the account-access problem.",
            "alt": "Contact support: Ask staff to resolve the account-access problem.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Human handoff"
          }
        ],
        "resume": {
          "target": "member:otp",
          "label": "Once resolved, return to phone verification →"
        },
        "outcome": "Exit: support takes ownership if the extra resend fails. The case specifies one additional WhatsApp resend.",
        "from": {
          "target": "member:otp",
          "label": "From member step 03 · code not received"
        }
      },
      {
        "id": "door-recovery",
        "title": "Recover physical access",
        "kind": "recovery",
        "actor": "Member",
        "note": "A failed scan first has a self-service fallback. If the lock still does not respond, the route hands off to staff and asks the member to confirm the physical outcome.",
        "items": [
          {
            "id": "manual-code",
            "src": "../assets/img/vfit24/flows/manual-code.webp",
            "label": "Enter the door code",
            "note": "Use the code printed below the QR code. Contact support if it still cannot unlock.",
            "alt": "Enter the door code: Use the code printed below the QR code. Contact support if it still cannot unlock.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Fallback",
            "routes": [
              {
                "target": "member:timer",
                "label": "Code works → return to the session ↗"
              }
            ]
          },
          {
            "id": "door-error",
            "src": "../assets/img/vfit24/flows/door-error.webp",
            "label": "Retry or contact staff",
            "note": "A lock fault offers retry and a visible customer-service route.",
            "alt": "Retry or contact staff: A lock fault offers retry and a visible customer-service route.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Decision",
            "routes": [
              {
                "target": "door-assist",
                "label": "Staff handoff → open-door request ↗"
              }
            ]
          },
          {
            "id": "door-followup",
            "src": "../assets/img/vfit24/flows/door-followup.webp",
            "label": "Confirm the door opened",
            "note": "After staff process a remote unlock, the member at the door answers “Still locked” or “Unlocked”. If the door is still locked, the request goes back to customer service.",
            "alt": "Follow-up on the member’s phone asking whether the door unlocked, with separate choices for still locked and unlocked.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Confirm",
            "routes": [
              {
                "target": "door-assist",
                "label": "Still locked → return to staff assistance ↗"
              }
            ]
          }
        ],
        "resume": {
          "target": "member:timer",
          "label": "After confirmed entry, resume the timed session →"
        },
        "outcome": "Recovery is complete only when physical access is confirmed; an unanswered or failed unlock stays with support.",
        "from": {
          "target": "member:scan",
          "label": "From member step 05 · QR or lock failure"
        }
      },
      {
        "id": "appeals",
        "title": "Review a disputed charge",
        "kind": "flow",
        "actor": "CS operator",
        "note": "If a member disputes an after-hours Day Pass, customer service compares the access log with CCTV to confirm when they left. Staff can then refund the full HK$120 Day Pass and work out the visit charge using the actual departure time.",
        "items": [
          {
            "id": "operator-queue",
            "src": "../assets/img/vfit24/flows/operator-queue.webp",
            "label": "Open the work queue",
            "note": "Select a fee appeal from the outstanding requests.",
            "alt": "Open the work queue: Select a fee appeal from the outstanding requests.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Start",
            "routes": [
              {
                "target": "new-record",
                "label": "Missing record? Add it in two steps ↗"
              }
            ]
          },
          {
            "id": "appeal",
            "src": "../assets/img/vfit24/flows/appeal.webp",
            "label": "Accept or reject",
            "note": "The record shows when the member arrived, when the door opened twice during the visit and when they checked out. Each event has its own timestamp so staff can match it to the member’s account when reviewing the fee.",
            "alt": "Disputed Day Pass showing the time of arrival, two door openings and checkout, followed by options to accept or reject the appeal.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Decision",
            "routes": [
              {
                "target": "appeal-rejected",
                "label": "Not accepted → retain the original charge ↗"
              }
            ]
          },
          {
            "id": "edit-time",
            "src": "../assets/img/vfit24/flows/edit-time.webp",
            "label": "Correct the timestamps",
            "note": "Enter the justified entry and checkout times.",
            "alt": "Correct the timestamps: Enter the justified entry and checkout times.",
            "format": "portrait",
            "width": 774,
            "height": 1600
          },
          {
            "id": "adjustment",
            "src": "../assets/img/vfit24/flows/adjustment.webp",
            "label": "Review the adjustment",
            "note": "This screen shows a separate example from the design file. Correcting the visit to 119 minutes changes the fee from HK$120 to HK$119 and credits one minute back to the balance.",
            "alt": "Adjustment summary showing a corrected checkout time, a HK$119 fee and the one-minute credit before confirmation.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Confirm"
          },
          {
            "id": "adjusted-record",
            "src": "../assets/img/vfit24/flows/adjusted-record.webp",
            "label": "Inspect the saved record",
            "note": "The record retains the original fee and the adjusted fee for review.",
            "alt": "Inspect the saved record: The record retains the original fee and the adjusted fee for review.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Complete"
          }
        ],
        "outcome": "For example, a member pays HK$60 at 8:00 after an hour in the gym. CCTV confirms they left at 8:10. The five minutes to 8:05 are free, and the next five cost HK$5. Staff refund the Day Pass, leaving HK$60 plus HK$5 for a final visit charge of HK$65.",
        "from": {
          "target": "member:transaction",
          "label": "Handoff from the member’s transaction appeal"
        }
      },
      {
        "id": "appeal-rejected",
        "title": "Keep the original charge",
        "kind": "recovery",
        "actor": "CS operator",
        "note": "The rejected-appeal branch ends separately from the accepted-appeal route.",
        "items": [
          {
            "id": "appeal-rejected",
            "src": "../assets/img/vfit24/flows/appeal-rejected.webp",
            "label": "Appeal not accepted",
            "note": "The rejection status is recorded and the original fee remains visible.",
            "alt": "Appeal not accepted: The rejection status is recorded and the original fee remains visible.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Alternative outcome"
          }
        ],
        "resume": {
          "target": "appeals:operator-queue",
          "label": "Return to the work queue →"
        },
        "outcome": "No fee adjustment is made on this branch.",
        "from": {
          "target": "appeals:appeal",
          "label": "Branch from appeal step 02 · not accepted"
        }
      },
      {
        "id": "door-assist",
        "title": "Resolve an unlock request",
        "kind": "recovery",
        "actor": "CS operator",
        "note": "Choose whether an entry time needs to be recorded, process the door request, and return to the member’s physical confirmation.",
        "items": [
          {
            "id": "door-request",
            "src": "../assets/img/vfit24/flows/door-request.webp",
            "label": "Check entry-time handling",
            "note": "Decide whether a manual entry time is needed before marking the request handled.",
            "alt": "Check entry-time handling: Decide whether a manual entry time is needed before marking the request handled.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Decision"
          },
          {
            "id": "door-success",
            "src": "../assets/img/vfit24/flows/door-success.webp",
            "label": "See processing success",
            "note": "The green check tells staff their unlock request has been processed. The member confirms on their own phone whether the door opened.",
            "alt": "Staff confirmation dialog with a green check, a request processed message and a return button.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Complete"
          }
        ],
        "resume": {
          "target": "door-recovery:door-followup",
          "label": "Return to member confirmation →"
        },
        "outcome": "The success toast belongs to door assistance, not to fee appeals.",
        "from": {
          "target": "door-recovery:door-error",
          "label": "Handoff from the member’s lock fault"
        }
      },
      {
        "id": "new-record",
        "title": "Add a missing record",
        "kind": "recovery",
        "actor": "Management",
        "note": "The supplied record-creation screens are on the management page. They show the two-step correction action; no separate saved-success frame is available.",
        "items": [
          {
            "id": "new-record-member",
            "src": "../assets/img/vfit24/flows/new-record-member.webp",
            "label": "Find the member",
            "note": "Search by phone and select the correct member.",
            "alt": "Find the member: Search by phone and select the correct member.",
            "format": "portrait",
            "width": 838,
            "height": 1600,
            "state": "Step 1"
          },
          {
            "id": "new-record-time",
            "src": "../assets/img/vfit24/flows/new-record-time.webp",
            "label": "Enter the visit times",
            "note": "Review the selected member, enter entry and exit times, then confirm.",
            "alt": "Enter the visit times: Review the selected member, enter entry and exit times, then confirm.",
            "format": "portrait",
            "width": 838,
            "height": 1600,
            "state": "Step 2"
          }
        ],
        "resume": {
          "target": "appeals:operator-queue",
          "label": "After saving, return to outstanding work →"
        },
        "outcome": "Coverage limit: the confirmation action is shown, but its success state is not in the available source.",
        "from": {
          "target": "appeals:operator-queue",
          "label": "Related recovery · a visit record is missing"
        }
      },
      {
        "id": "management",
        "title": "From venue health to revenue",
        "kind": "flow",
        "actor": "Management",
        "note": "A manager starts with the three locations, inspects a venue and its user list, then reviews the income breakdown.",
        "items": [
          {
            "id": "management",
            "src": "../assets/img/vfit24/flows/management.webp",
            "label": "Compare the locations",
            "note": "Read overall attendance and revenue across Kwun Tong, Yuen Long and Kwai Hing.",
            "alt": "Compare the locations: Read overall attendance and revenue across Kwun Tong, Yuen Long and Kwai Hing.",
            "format": "portrait",
            "width": 774,
            "height": 1600,
            "state": "Start"
          },
          {
            "id": "venue",
            "src": "../assets/img/vfit24/flows/venue.webp",
            "label": "Inspect the venue",
            "note": "Open a location to inspect attendance, income and member entry/exit records.",
            "alt": "Inspect the venue: Open a location to inspect attendance, income and member entry/exit records.",
            "format": "portrait",
            "width": 642,
            "height": 1600,
            "state": "Decision"
          },
          {
            "id": "revenue",
            "src": "../assets/img/vfit24/flows/revenue.webp",
            "label": "Review income distribution",
            "note": "Compare minute billing, Day Pass and monthly-plan revenue.",
            "alt": "Review income distribution: Compare minute billing, Day Pass and monthly-plan revenue.",
            "format": "portrait",
            "width": 461,
            "height": 1600,
            "state": "Complete"
          }
        ],
        "outcome": "Completion: the management report provides the breakdown. Venue detail and the user list share one screen."
      },
      {
        "id": "context",
        "title": "The physical service network",
        "kind": "artifacts",
        "actor": "Context",
        "note": "The location graphic supports the case context; it is not a screen transition.",
        "items": [
          {
            "id": "locations",
            "src": "../assets/img/vfit24/flows/locations.webp",
            "label": "Gym locations",
            "note": "The service operates across three physical gym locations.",
            "alt": "Gym locations: The service operates across three physical gym locations.",
            "format": "wide",
            "width": 329,
            "height": 347,
            "surface": "light"
          }
        ]
      }
    ],
    "layout": "Ordered screens · linked decisions",
    "evidence": "Selected Figma states match the case study’s HK$1/minute rule and HK$120 Day Pass cap. Some session examples retain an older Causeway Bay label; the case study’s three-location scope is authoritative. Personal details are replaced with examples."
  },
  "read-tongue": {
    "title": "讀舌在線 · Read Tongue Online",
    "kicker": "Patient and practitioner handoffs",
    "intro": "Patients submit tongue photos, answer questionnaires and read their report in the web app. Registered practitioners review cases, choose preset questionnaires, prepare assessments and compare visits in a separate portal.",
    "back": "read-tongue.html",
    "accent": "#b85b4e",
    "coverage": "4 connected journeys · optional purchase · retake recovery",
    "groups": [
      {
        "id": "intake",
        "title": "Upload a photo and answer the selected questions",
        "kind": "flow",
        "actor": "Patient",
        "note": "The patient uploads a photo for initial practitioner review, then answers the preset questionnaire chosen for the case.",
        "items": [
          {
            "id": "welcome-live",
            "src": "../assets/img/read-tongue/flows/welcome-live.webp",
            "label": "Enter the service",
            "note": "See the current case status and the registered practitioner team.",
            "alt": "Enter the service: See the current case status and the registered practitioner team.",
            "format": "portrait",
            "width": 757,
            "height": 1600,
            "state": "Start"
          },
          {
            "id": "capture-live",
            "src": "../assets/img/read-tongue/flows/capture-live.webp",
            "label": "Capture usable evidence",
            "note": "Follow the lighting and framing guidance before choosing a tongue photo.",
            "alt": "Capture usable evidence: Follow the lighting and framing guidance before choosing a tongue photo.",
            "format": "portrait",
            "width": 757,
            "height": 1600,
            "state": "Patient input"
          },
          {
            "id": "uploaded-live",
            "src": "../assets/img/read-tongue/flows/uploaded-live.webp",
            "label": "Hand the photo to the practitioner",
            "note": "Upload is acknowledged before the registered practitioner reviews the photo and selects a preset questionnaire.",
            "alt": "Hand the photo to the practitioner: Upload is acknowledged before the registered practitioner reviews the photo and selects a preset questionnaire.",
            "format": "portrait",
            "width": 757,
            "height": 1600,
            "state": "Initial review handoff",
            "routes": [
              {
                "target": "practitioner:practitioner-queue",
                "label": "Continue to initial practitioner review ↗"
              }
            ]
          },
          {
            "id": "questionnaire",
            "src": "../assets/img/read-tongue/flows/questionnaire.webp",
            "label": "Answer the selected questionnaire",
            "note": "After initial review, answer the preset questionnaire selected by the practitioner.",
            "alt": "Answer the selected questionnaire: After initial review, answer the preset questionnaire selected by the practitioner.",
            "format": "portrait",
            "width": 740,
            "height": 1600
          },
          {
            "id": "questionnaire-sent",
            "src": "../assets/img/read-tongue/flows/questionnaire-sent.webp",
            "label": "Submit answers for assessment",
            "note": "The confirmation acknowledges the answers and asks the patient to wait for practitioner assessment.",
            "alt": "Submit answers for assessment: The confirmation acknowledges the answers and asks the patient to wait for practitioner assessment.",
            "format": "portrait",
            "width": 740,
            "height": 1600,
            "state": "Assessment handoff",
            "routes": [
              {
                "target": "practitioner:review-answers",
                "label": "Answers submitted → practitioner assessment ↗"
              }
            ]
          }
        ],
        "outcome": "The patient’s photo and questionnaire answers are ready for practitioner assessment. A separate current-style waiting dashboard is not available.",
        "resume": {
          "target": "practitioner:review-answers",
          "label": "Continue to assessment after the answers arrive →"
        },
        "shortTitle": "Photo and answers"
      },
      {
        "id": "practitioner",
        "title": "Review, select questions and prepare the report",
        "kind": "flow",
        "actor": "Practitioner",
        "note": "The registered practitioner reviews the photo, selects a preset questionnaire and assesses the returned answers across the nine constitution types before sending the report and prescription recommendation.",
        "items": [
          {
            "id": "practitioner-queue",
            "src": "../assets/img/read-tongue/flows/practitioner-queue.webp",
            "label": "Open a case for initial review",
            "note": "Choose a newly uploaded photo for initial review, or return to a case with completed questionnaire answers.",
            "alt": "Open a case for initial review: Choose a newly uploaded photo for initial review, or return to a case with completed questionnaire answers.",
            "format": "portrait",
            "width": 740,
            "height": 1600,
            "state": "Initial review"
          },
          {
            "id": "select-questionnaire",
            "src": "../assets/img/read-tongue/flows/select-questionnaire.webp",
            "label": "Review the photo and choose preset questions",
            "note": "Review the tongue photo, choose a relevant preset questionnaire, then wait for the patient’s answers before assessment. Patient-record detail.",
            "alt": "Review the photo and choose preset questions: Review the tongue photo, choose a relevant preset questionnaire, then wait for the patient’s answers before assessment. Patient-record detail.",
            "format": "portrait",
            "width": 607,
            "height": 1600,
            "state": "Patient handoff",
            "routes": [
              {
                "target": "intake:questionnaire",
                "label": "Patient answers the selected questionnaire ↗"
              },
              {
                "target": "retake",
                "label": "Photo cannot be assessed → request a retake ↗"
              }
            ]
          },
          {
            "id": "review-answers",
            "src": "../assets/img/read-tongue/flows/review-answers.webp",
            "label": "Review the submitted answers",
            "note": "Read the patient’s answers alongside the tongue photo before preparing the constitution assessment. Sensitive responses are hidden.",
            "alt": "Review the submitted answers: Read the patient’s answers alongside the tongue photo before preparing the constitution assessment. Sensitive responses are hidden.",
            "format": "portrait",
            "width": 595,
            "height": 1600,
            "state": "Clinical review"
          },
          {
            "id": "edit-analysis",
            "src": "../assets/img/read-tongue/flows/edit-analysis.webp",
            "label": "Prepare the constitution report and recommendation",
            "note": "The practitioner assesses the case across the nine constitution types and edits the report and prescription recommendation. Clinical content is anonymised.",
            "alt": "Prepare the constitution report and recommendation: The practitioner assesses the case across the nine constitution types and edits the report and prescription recommendation. Clinical content is anonymised.",
            "format": "portrait",
            "width": 676,
            "height": 1600,
            "state": "Practitioner assessment"
          },
          {
            "id": "analysis-sent",
            "src": "../assets/img/read-tongue/flows/analysis-sent.webp",
            "label": "Confirm report delivery",
            "note": "The confirmation shows that the report reached the patient account. The practitioner remains responsible for the assessment.",
            "alt": "Report-delivery confirmation after the practitioner sends the assessment",
            "format": "portrait",
            "width": 740,
            "height": 1600,
            "state": "Report sent"
          }
        ],
        "resume": {
          "target": "report:result-notification",
          "label": "Continue to the patient’s report →"
        },
        "outcome": "The practitioner’s report and prescription recommendation have been sent. Full prescription access is a separate paid step.",
        "from": {
          "target": "intake:uploaded-live",
          "label": "Start at photo review. Resume at step 03 after questionnaire submission."
        },
        "shortTitle": "Practitioner review"
      },
      {
        "id": "report",
        "title": "Read the report and prescription recommendation",
        "shortTitle": "Report",
        "kind": "flow",
        "actor": "Patient",
        "note": "The patient receives a constitution report and prescription recommendation. Before payment, the patient sees only partial prescription information and decides whether to purchase.",
        "items": [
          {
            "id": "result-notification",
            "src": "../assets/img/read-tongue/flows/result-notification.webp",
            "label": "Receive the notification",
            "note": "A result-ready notification invites the patient back. Notification excerpt only.",
            "alt": "Receive the notification: A result-ready notification invites the patient back. Notification excerpt only.",
            "format": "portrait",
            "width": 740,
            "height": 430,
            "state": "Start"
          },
          {
            "id": "result",
            "src": "../assets/img/read-tongue/flows/result.webp",
            "label": "Read the constitution report",
            "note": "Open the constitution report prepared by the registered practitioner. Detail from the result page.",
            "alt": "Read the constitution report: Open the constitution report prepared by the registered practitioner. Detail from the result page.",
            "format": "portrait",
            "width": 736,
            "height": 1600
          },
          {
            "id": "prescription",
            "src": "../assets/img/read-tongue/flows/prescription.webp",
            "label": "Review the prescription recommendation",
            "note": "Before payment, the patient sees only partial prescription information. This portfolio example hides clinical details.",
            "alt": "Redacted prescription recommendation with practitioner context and a checkout entry",
            "format": "portrait",
            "width": 828,
            "height": 1230,
            "state": "Optional purchase",
            "routes": [
              {
                "target": "purchase:checkout-live",
                "label": "Optional: buy the two-week prescription ↗"
              },
              {
                "target": "results:followup",
                "label": "View the two-week follow-up path ↗"
              }
            ]
          }
        ],
        "from": {
          "target": "practitioner:analysis-sent",
          "label": "After the practitioner sends the report"
        },
        "outcome": "The report is available with a partial prescription recommendation. The patient decides whether to purchase the two-week prescription."
      },
      {
        "id": "purchase",
        "title": "Choose whether to purchase the prescription",
        "shortTitle": "Optional purchase",
        "kind": "flow",
        "actor": "Patient",
        "note": "The patient may buy a two-week prescription. Payment unlocks the full prescription. The available capture stops at checkout.",
        "items": [
          {
            "id": "checkout-live",
            "src": "../assets/img/read-tongue/flows/checkout-live.webp",
            "label": "Review optional prescription checkout",
            "note": "Review identity verification at checkout before deciding whether to buy the two-week prescription.",
            "alt": "Live prescription checkout explaining patient identity verification before payment",
            "format": "portrait",
            "width": 757,
            "height": 1600,
            "state": "Optional · before payment"
          }
        ],
        "from": {
          "target": "report:prescription",
          "label": "Optional branch from the prescription recommendation"
        },
        "resume": {
          "target": "results:followup",
          "label": "View the documented two-week follow-up →"
        },
        "outcome": "Full prescription information becomes available after payment. No payment-success or unlocked-prescription capture is included."
      },
      {
        "id": "results",
        "title": "Return after two weeks and compare visits",
        "kind": "flow",
        "actor": "Patient → practitioner",
        "note": "The patient returns after two weeks and submits another tongue photo. The practitioner compares it with earlier photos and assessments.",
        "items": [
          {
            "id": "followup",
            "src": "../assets/img/read-tongue/flows/followup.webp",
            "label": "Return for the two-week follow-up",
            "note": "At the two-week return, the patient starts another tongue-photo submission. This detail shows the return prompt.",
            "alt": "Return for the two-week follow-up: At the two-week return, the patient starts another tongue-photo submission. This detail shows the return prompt.",
            "format": "portrait",
            "width": 736,
            "height": 1600,
            "state": "Return visit"
          },
          {
            "id": "repeat-capture",
            "src": "../assets/img/read-tongue/flows/capture-live.webp",
            "label": "Submit another tongue photo",
            "note": "Use the guided capture steps for the new photo, then submit it for practitioner review.",
            "alt": "Shared tongue-photo guidance used to illustrate the repeat-photo submission at follow-up",
            "format": "portrait",
            "width": 757,
            "height": 1600,
            "state": "Shared capture view",
            "routes": [
              {
                "target": "results:history-comparison",
                "label": "After the repeat photo is submitted → practitioner comparison ↗"
              }
            ]
          },
          {
            "id": "history-comparison",
            "src": "../assets/img/read-tongue/flows/history-comparison.webp",
            "label": "Compare the new photo with earlier visits",
            "note": "The practitioner reviews previous and current photos and assessments side by side. Detail from the follow-up record.",
            "alt": "Compare the new photo with earlier visits: The practitioner reviews previous and current photos and assessments side by side. Detail from the follow-up record.",
            "format": "portrait",
            "width": 828,
            "height": 1340,
            "state": "Practitioner comparison"
          },
          {
            "id": "progress-result",
            "src": "../assets/img/read-tongue/flows/progress-result.webp",
            "label": "Review the next assessment",
            "note": "The follow-up result shows comparison with the previous assessment. Sample display, not a claimed clinical outcome.",
            "alt": "Review the next assessment: The follow-up result shows comparison with the previous assessment. Sample display, not a claimed clinical outcome.",
            "format": "portrait",
            "width": 744,
            "height": 1600,
            "state": "Complete"
          }
        ],
        "outcome": "The return photo goes back to practitioner review and comparison. The displayed follow-up assessment is a sample, not a claimed clinical outcome.",
        "from": {
          "target": "report:prescription",
          "label": "Return for follow-up after report delivery"
        },
        "shortTitle": "Two-week follow-up"
      },
      {
        "id": "retake",
        "title": "Recover an unusable photo",
        "kind": "recovery",
        "actor": "Practitioner → patient",
        "note": "The practitioner supplies a reason, the patient sees what needs changing, and a new submission returns to review.",
        "items": [
          {
            "id": "retake-request",
            "src": "../assets/img/read-tongue/flows/retake-request.webp",
            "label": "Explain the problem",
            "note": "Select why the photo cannot be assessed and request a replacement. Dialog detail.",
            "alt": "Explain the problem: Select why the photo cannot be assessed and request a replacement. Dialog detail.",
            "format": "portrait",
            "width": 828,
            "height": 1540,
            "state": "Trigger"
          },
          {
            "id": "retake-status",
            "src": "../assets/img/read-tongue/flows/retake-status.webp",
            "label": "See the retake request",
            "note": "The patient’s status directs them to upload a new tongue image.",
            "alt": "See the retake request: The patient’s status directs them to upload a new tongue image.",
            "format": "portrait",
            "width": 736,
            "height": 1600
          },
          {
            "id": "retake-guidance",
            "src": "../assets/img/read-tongue/flows/retake-guidance.webp",
            "label": "Correct the capture",
            "note": "Use the stated reason and capture guidance to improve the new submission.",
            "alt": "Correct the capture: Use the stated reason and capture guidance to improve the new submission.",
            "format": "portrait",
            "width": 632,
            "height": 1600,
            "state": "Decision"
          },
          {
            "id": "retake-uploaded",
            "src": "../assets/img/read-tongue/flows/retake-uploaded.webp",
            "label": "Confirm the new upload",
            "note": "The repeated-upload confirmation acknowledges the new evidence and explains the next review.",
            "alt": "Confirm the new upload: The repeated-upload confirmation acknowledges the new evidence and explains the next review.",
            "format": "portrait",
            "width": 740,
            "height": 1600,
            "state": "Complete"
          }
        ],
        "resume": {
          "target": "practitioner:practitioner-queue",
          "label": "Return the new evidence to the review queue →"
        },
        "outcome": "The repeated-upload confirmation acknowledges the new evidence. The source has no distinct retake-only success frame.",
        "from": {
          "target": "practitioner:select-questionnaire",
          "label": "Branch from evidence review · photo cannot be assessed"
        }
      }
    ],
    "layout": "Clinical handoffs · optional purchase · two-week follow-up",
    "evidence": "The four published case captures are retained alongside selected Figma states. Figma still shows email in some notifications; the live upload capture uses WhatsApp. The prescription example shows HK$200, while the published checkout shows HK$199; the published case takes precedence. Before payment, the patient sees only partial prescription information; payment unlocks the full prescription, but payment confirmation and the unlocked view are not available here. The guided capture view is reused to illustrate the two-week repeat-photo step; a separate follow-up upload confirmation is not shown. Clinical text, patient identities and prescription details are hidden or replaced. Cropped views are labelled as details."
  },
  "bba": {
    "title": "好大個玄機",
    "kicker": "好大個玄機 · BigBigAir · 師傅平台",
    "intro": "As UX Designer at Kolorbox Ltd, I learn how each practitioner on 好大個玄機 conducts a reading and turn that method into screens and interaction rules. The examples here show how customers find a practitioner, enter a tarot question or provide the details for a BaZi reading.",
    "back": "bba.html",
    "accent": "#c84d3c",
    "coverage": "5 public screens · before paid submission",
    "groups": [
      {
        "id": "tarot-entry",
        "title": "Choose a practitioner and prepare a question",
        "kind": "flow",
        "actor": "Visitor",
        "note": "Browse the practitioner directory, read Chris Tai’s public profile and open the tarot question form.",
        "items": [
          {
            "id": "directory",
            "src": "../assets/img/bbm/practitioner-directory.jpg",
            "label": "Browse practitioners",
            "alt": "好大個玄機 public directory showing practitioner cards and a 師傅回覆 entry",
            "format": "web",
            "note": "Compare practitioners and their listed services.",
            "width": 1280,
            "height": 720,
            "state": "Start"
          },
          {
            "id": "chris-tai-profile",
            "src": "../assets/img/bbm/practitioner-profile.jpg",
            "label": "Read Chris Tai’s profile",
            "alt": "Chris Tai’s public 易經塔羅師 profile with a biography and 立即發問 action",
            "format": "web",
            "note": "Read the practitioner’s introduction, then open 立即發問.",
            "width": 1280,
            "height": 720
          },
          {
            "id": "tarot-question",
            "src": "../assets/img/bbm/question-flow.jpg",
            "label": "Prepare a tarot question",
            "alt": "Chris Tai’s question form showing a 50-character prompt limit and four tarot-card controls",
            "format": "web",
            "note": "Review the 50-character prompt limit and four card controls before the BBCoin 888 action.",
            "width": 1280,
            "height": 720,
            "state": "Before paid submission"
          }
        ],
        "outcome": "This sequence stops before paid submission; no question was sent."
      },
      {
        "id": "bazi-entry",
        "title": "Choose a BaZi service and review its inputs",
        "kind": "flow",
        "actor": "Visitor",
        "note": "唐碧霞’s public profile offers 八字分析 and 幫架車轉色. Choosing 八字分析 opens a form for birth details.",
        "items": [
          {
            "id": "bazi-services",
            "src": "../assets/img/bbm/bazi-profile.jpg",
            "label": "Choose a service",
            "alt": "唐碧霞’s public profile offering 八字分析 and 幫架車轉色",
            "format": "web",
            "note": "Choose 八字分析 from 唐碧霞’s available services.",
            "width": 1280,
            "height": 720,
            "state": "Start"
          },
          {
            "id": "bazi-details",
            "src": "../assets/img/bbm/bazi-form.jpg",
            "label": "Review the BaZi form",
            "alt": "唐碧霞 BaZi input form with an empty name field, default birth date and time, gender selection and an HK$999 action",
            "format": "web",
            "note": "The name field is empty; the birth date and time are platform defaults. Gender and an HK$999 action follow.",
            "width": 1280,
            "height": 720,
            "state": "Before paid submission"
          }
        ],
        "outcome": "This sequence stops at the input form; the HK$999 action was not selected."
      }
    ],
    "layout": "Ordered public screens · incomplete journeys",
    "evidence": "These captures cover public pages on edmondpoon.com/v2/bbm, including Chris Tai and 唐碧霞. No question or BaZi request was submitted. Payment, private practitioner replies, completion and recovery states are not shown. The BaZi form retains the platform’s default birth date and time."
  },
  "divit-miles": {
    "title": "divit Miles",
    "kicker": "divit · Miles conversion",
    "intro": "The member journey from linking an Asia Miles account to checking the transfer receipt, with the wireframes, recovery screens and usability revision behind it.",
    "back": "divit-miles.html",
    "accent": "#f5be22",
    "coverage": "10 conversion screens · 3 wireframe directions",
    "groups": [
      {
        "id": "conversion",
        "title": "Link an account and convert miles",
        "shortTitle": "Conversion",
        "kind": "flow",
        "note": "The ten numbered interface designs follow a member from Home to a transfer receipt.",
        "items": [
          {
            "id": "entry-and-programme",
            "src": "../assets/img/webflow-cases/miles/entry-and-programme.webp",
            "label": "Open Miles and choose Asia Miles",
            "alt": "Four app screens showing the balance, Miles menu and programme selection",
            "format": "wide",
            "width": 2400,
            "height": 1350,
            "note": "Open the central Miles menu, choose Convert and add a reward programme."
          },
          {
            "id": "link-and-amount",
            "src": "../assets/img/webflow-cases/miles/link-and-amount.webp",
            "label": "Link the account and choose an amount",
            "alt": "Four screens showing Asia Miles selection, linking details and the transfer slider",
            "format": "wide",
            "width": 2400,
            "height": 1350,
            "note": "Select Asia Miles, enter matching membership details and choose how much to convert."
          },
          {
            "id": "review-and-receipt",
            "src": "../assets/img/webflow-cases/miles/review-and-receipt.webp",
            "label": "Review and confirm",
            "alt": "Confirmation and success screens showing both accounts, the amount and a receipt",
            "format": "wide",
            "width": 2400,
            "height": 1350,
            "note": "Check the destination and amounts, then see the date and remaining balance."
          }
        ]
      },
      {
        "id": "recovery",
        "title": "When linking or authentication is interrupted",
        "shortTitle": "Recovery",
        "kind": "recovery",
        "note": "These designs cover separate situations during a transfer.",
        "items": [
          {
            "id": "recovery",
            "src": "../assets/img/webflow-cases/miles/recovery.webp",
            "label": "Failed link, cancellation and PIN retry",
            "alt": "Three recovery screens for a failed link, an attempted cancellation and an incorrect PIN",
            "format": "wide",
            "width": 1920,
            "height": 1080,
            "note": "The failed-link state offers Help, the cancellation prompt lets the member return and the PIN screen includes recovery."
          }
        ]
      },
      {
        "id": "testing",
        "title": "Clarify the balance after testing",
        "shortTitle": "Testing",
        "kind": "overview",
        "note": "Three of five participants struggled to distinguish the two balances.",
        "items": [
          {
            "id": "balance-explainer",
            "src": "../assets/img/webflow-cases/miles/balance-explainer.webp",
            "label": "What can be converted?",
            "alt": "Miles explanation with definitions and a table of permitted uses",
            "format": "wide",
            "width": 1732,
            "height": 1732,
            "note": "The table explains that earned divit miles can be spent or converted. Miles brought in from partners can be spent."
          }
        ]
      },
      {
        "id": "mapping",
        "title": "Map the first payment and the member navigation",
        "shortTitle": "Journey maps",
        "kind": "overview",
        "note": "The first transfer can start at a merchant checkout. The navigation also needs to work for someone who is already a member.",
        "items": [
          {
            "id": "new-member-flow",
            "src": "../assets/img/webflow-cases/miles/new-member-flow.webp",
            "label": "New-member journey",
            "alt": "Flowchart of payment, registration, PIN setup, linking and transfer",
            "format": "wide",
            "width": 1920,
            "height": 1125,
            "note": "Follow the successful payment through registration and conversion, with branches for payment failure and choosing not to join."
          },
          {
            "id": "navigation-map",
            "src": "../assets/img/webflow-cases/miles/navigation-map.webp",
            "label": "Navigation map",
            "alt": "Navigation tree for Home, Shop, Miles, Activities and Profile",
            "format": "wide",
            "width": 1920,
            "height": 1065,
            "note": "Convert and Spend share the Miles entry. Account management and transaction history have their own places."
          }
        ]
      },
      {
        "id": "wireframes",
        "title": "Compare three wireframe directions",
        "shortTitle": "Wireframes",
        "kind": "artifacts",
        "note": "All three routes explored linking within divit. Option A was approved for its room to extend the product.",
        "items": [
          {
            "id": "option-a",
            "src": "../assets/img/webflow-cases/miles/option-a.webp",
            "label": "Option A · approved",
            "alt": "Wireframes opening a central Miles menu with Spend and Convert",
            "format": "wide",
            "width": 2400,
            "height": 1350,
            "note": "A central navigation action opens the two uses for miles."
          },
          {
            "id": "option-b",
            "src": "../assets/img/webflow-cases/miles/option-b.webp",
            "label": "Option B",
            "alt": "Wireframes with prominent Convert and Spend actions on Home",
            "format": "wide",
            "width": 2400,
            "height": 1350,
            "note": "The two shortcuts appear above the balance."
          },
          {
            "id": "option-c",
            "src": "../assets/img/webflow-cases/miles/option-c.webp",
            "label": "Option C",
            "alt": "Wireframes with a conversion card and in-place account linking",
            "format": "wide",
            "width": 2400,
            "height": 1350,
            "note": "A home card leads into a programme list with an embedded linking form."
          },
          {
            "id": "component-library",
            "src": "../assets/img/webflow-cases/miles/component-library.webp",
            "label": "Reusable interface components",
            "alt": "Component library covering navigation, feedback, input and buttons",
            "format": "wide",
            "width": 1920,
            "height": 1080,
            "note": "These elements supported repeated states across the wider product."
          }
        ]
      },
      {
        "id": "research",
        "title": "Research and product priorities",
        "shortTitle": "Research",
        "kind": "artifacts",
        "note": "The competitor review, research board and planning exercises informed the design brief.",
        "items": [
          {
            "id": "competitor-matrix",
            "src": "../assets/img/webflow-cases/miles/competitor-matrix.webp",
            "label": "Competitor comparison",
            "alt": "Feature matrix for American Express, HSBC and Standard Chartered",
            "format": "wide",
            "width": 1684,
            "height": 2000,
            "note": "Compare mobile access, amount selection and conversion information as documented during the project."
          },
          {
            "id": "research-board",
            "src": "../assets/img/webflow-cases/miles/research-board.webp",
            "label": "Miro research synthesis",
            "alt": "Research notes organised into Hotjar observations, statistics and desk research",
            "format": "wide",
            "width": 1333,
            "height": 750,
            "note": "The board brought observations and secondary research together for stakeholders."
          },
          {
            "id": "research-questions",
            "src": "../assets/img/webflow-cases/miles/research-questions.webp",
            "label": "From insight to design question",
            "alt": "Research insights, user needs and design questions arranged in columns",
            "format": "wide",
            "width": 1920,
            "height": 1080,
            "note": "The questions examine reward value, sign-up effort and what makes members return."
          },
          {
            "id": "product-goals",
            "src": "../assets/img/webflow-cases/miles/product-goals.webp",
            "label": "Member and business goals",
            "alt": "Diagram relating user and business goals to transfer and trip-goal features",
            "format": "wide",
            "width": 1920,
            "height": 836,
            "note": "The team prioritised conversion, fast rewards and a goal members could work towards."
          }
        ]
      },
      {
        "title": "Miles dashboard entry",
        "note": "The responsive home and mobile balance provide the entry point to the conversion flow.",
        "items": [
          {
            "src": "../assets/img/divit-thumbnails.png",
            "label": "Member balance",
            "alt": "divit mobile member home and miles balance",
            "format": "evidence",
            "id": "screen-1",
            "note": "The member home puts the balance directly below the greeting.",
            "width": 1200,
            "height": 800
          },
          {
            "src": "../assets/img/thumb-mile-conversion.jpg",
            "label": "Responsive system",
            "alt": "divit miles experience shown across phone, tablet and desktop",
            "format": "wide",
            "id": "screen-2",
            "note": "Compare the same entry concept across device sizes.",
            "width": 2400,
            "height": 1350
          }
        ],
        "id": "evidence-1",
        "kind": "overview",
        "shortTitle": "Dashboard"
      }
    ],
    "layout": "Member journey · design iterations",
    "evidence": "The artwork shows product designs, wireframes and research from the project. Balances and membership details in the interface examples are illustrative."
  },
  "divit-website": {
    "title": "divit Website",
    "kicker": "Corporate website · Merchant and member journeys",
    "intro": "Follow the change from one general homepage to two routes through divit. The research boards show why merchants became the primary audience. The sitemaps, wireframes and finished pages show how members could still find places to pay and spend miles.",
    "back": "divit-website.html",
    "accent": "#f5be22",
    "coverage": "10 original project visuals and a responsive overview",
    "groups": [
      {
        "id": "discovery",
        "kind": "artifacts",
        "title": "Defining the audience",
        "shortTitle": "Discovery",
        "note": "Product owners set the priority. Sales, marketing and business development helped me sketch what different visitors would need.",
        "items": [
          {
            "id": "audience-workshop",
            "src": "../assets/img/webflow-cases/corporate/audience-workshop.webp",
            "label": "Priorities workshop",
            "alt": "Workshop board with columns for goals, audiences and messages",
            "format": "web",
            "width": 1800,
            "height": 1586,
            "note": "The workshop linked the business goals to audiences and the messages each needed.",
            "surface": "light"
          },
          {
            "id": "proto-personas",
            "src": "../assets/img/webflow-cases/corporate/proto-personas.webp",
            "label": "Three working profiles",
            "alt": "Three proto-persona cards for an investor, a shopper and a business director",
            "format": "web",
            "width": 2200,
            "height": 1238,
            "note": "The investor, shopper and business director profiles drew on stakeholder experience.",
            "surface": "light"
          }
        ]
      },
      {
        "id": "structure",
        "kind": "artifacts",
        "title": "From the old menu to the new page layouts",
        "shortTitle": "Site structure",
        "note": "The old site described the company. The revised map gives merchants a route to an integration and members a route to payment instructions or shopping.",
        "items": [
          {
            "id": "original-sitemap",
            "src": "../assets/img/webflow-cases/corporate/original-sitemap.webp",
            "label": "The original sitemap",
            "alt": "Original sitemap with how divit works, who we are, careers and contact",
            "format": "panorama",
            "width": 1920,
            "height": 720,
            "note": "Four links sat beneath Home.",
            "surface": "light"
          },
          {
            "id": "revised-sitemap",
            "src": "../assets/img/webflow-cases/corporate/revised-sitemap.webp",
            "label": "Separate Business and Members routes",
            "alt": "Two-branch sitemap with payment integrations, places to pay and shared support, signup and login",
            "format": "panorama",
            "width": 1920,
            "height": 720,
            "note": "The Business menu groups payment solutions. The Members menu groups earning, paying and spending.",
            "surface": "light"
          },
          {
            "id": "wireframes",
            "src": "../assets/img/webflow-cases/corporate/wireframes.webp",
            "label": "Comparing page frameworks",
            "alt": "Greyscale wireframes for a spending page, a homepage and a merchant directory",
            "format": "web",
            "width": 1920,
            "height": 1080,
            "note": "A banner sets the subject, full-width sections explain the products, and grids organise merchants and offers.",
            "surface": "light"
          },
          {
            "id": "page-copy-review",
            "src": "../assets/img/webflow-cases/corporate/page-copy-review.webp",
            "label": "Reviewing the words in place",
            "alt": "Miro board showing the page designs side by side for a content review",
            "format": "panorama",
            "width": 2000,
            "height": 861,
            "note": "I drafted the site copy in Miro and reviewed it with product owners before implementation.",
            "surface": "light"
          }
        ]
      },
      {
        "id": "evidence-1",
        "kind": "overview",
        "title": "Business and member pages",
        "shortTitle": "Website screens",
        "note": "The finished pages cover product evaluation, payment instructions and shopping. Select a board to inspect its layout.",
        "items": [
          {
            "id": "home-before-after",
            "src": "../assets/img/webflow-cases/corporate/home-before-after.webp",
            "label": "Before and after",
            "alt": "Earlier and redesigned homepage heroes side by side",
            "format": "web",
            "width": 1920,
            "height": 1080,
            "note": "The homepage moved from a buy-now-pay-later introduction to a merchant payment proposition.",
            "surface": "light"
          },
          {
            "id": "business-homepage",
            "src": "../assets/img/webflow-cases/corporate/business-homepage.webp",
            "label": "Full business homepage",
            "alt": "Full-length business homepage showing the hero, payment options, partners, newsroom and signup",
            "format": "portrait",
            "width": 1400,
            "height": 4117,
            "note": "The page moves from the merchant proposition to payment options, partner examples and an account action.",
            "surface": "light"
          },
          {
            "id": "business-member-pages",
            "src": "../assets/img/webflow-cases/corporate/business-member-pages.webp",
            "label": "Business, merchant directory and spending pages",
            "alt": "Five final website pages covering the two audiences and their contact options",
            "format": "web",
            "width": 1920,
            "height": 1080,
            "note": "A directory answers where members can pay, while the spending page introduces the shop and gift cards.",
            "surface": "light"
          },
          {
            "id": "campaign-payment-integration",
            "src": "../assets/img/webflow-cases/corporate/campaign-payment-integration.webp",
            "label": "Campaign, payment guide and Shopify integration",
            "alt": "Three finished pages for a miles promotion, FPS instructions and a Shopify payment integration",
            "format": "web",
            "width": 1920,
            "height": 1080,
            "note": "The bank guide covers scanning and importing a QR code. The Shopify page explains the integration and offers ways to contact sales.",
            "surface": "light"
          },
          {
            "id": "screen-1",
            "src": "../assets/img/thumb-website.jpg",
            "label": "Responsive website system",
            "alt": "divit product and shopping pages shown on desktop, tablet and mobile",
            "format": "panorama",
            "width": 2400,
            "height": 1350,
            "note": "The finished website across three screen sizes."
          }
        ]
      }
    ],
    "layout": "Audience research · information architecture · finished website",
    "evidence": "The workshop and proto-personas informed the site structure. The wireframes show layout decisions, and the published page designs show how those decisions carried into WordPress."
  },
  "twgh": {
    "title": "TWGH Temple Culture",
    "kicker": "Guided Worship · Mobile concept",
    "intro": "Explore the two routes in the Digital Experience Hall prototype. One starts with a QR code beside a temple object. The other guides a visitor through preparing for a Tin Hau ceremony.",
    "back": "twgh.html",
    "accent": "#d77c73",
    "coverage": "8 high-fidelity screens · 6 wireframes",
    "groups": [
      {
        "id": "exploration",
        "title": "Explore the objects in a temple",
        "shortTitle": "Exploration",
        "kind": "flow",
        "note": "A visitor scans a code, reads about a ritual object and explores the next point of interest.",
        "items": [
          {
            "id": "exploration-intro",
            "src": "../assets/img/webflow-cases/twgh/exploration-intro.webp",
            "label": "Open the exploration guide",
            "alt": "Temple walk introduction with a QR code illustration and a scan action",
            "format": "portrait",
            "width": 375,
            "height": 812,
            "note": "Start a self-guided visit from the scan prompt."
          },
          {
            "id": "scan-temple-code",
            "src": "../assets/img/webflow-cases/twgh/scan-temple-code.webp",
            "label": "Scan an object",
            "alt": "Phone camera framing a QR code on a wooden temple stand",
            "format": "portrait",
            "width": 375,
            "height": 812,
            "note": "Codes placed beside objects connect the physical visit to its guide."
          },
          {
            "id": "ritual-objects",
            "src": "../assets/img/webflow-cases/twgh/ritual-objects.webp",
            "label": "Learn what the objects are for",
            "alt": "Photograph of fortune sticks and divination blocks above an audio player and a written description",
            "format": "portrait",
            "width": 383,
            "height": 820,
            "note": "Read about the objects, listen to the explanation, or choose the next point of interest."
          },
          {
            "id": "altar-hotspots",
            "src": "../assets/img/webflow-cases/twgh/altar-hotspots.webp",
            "label": "Find a feature on the altar",
            "alt": "Labels on a temple photograph identify statues around the altar",
            "format": "portrait",
            "width": 375,
            "height": 812,
            "note": "The labelled photograph lets visitors match features on screen with the altar in front of them."
          }
        ]
      },
      {
        "id": "ceremony",
        "title": "Follow a Tin Hau ceremony",
        "shortTitle": "Guided ceremony",
        "kind": "flow",
        "note": "The prototype starts with the choice of a mode, then introduces the deity, the offerings and the first instruction.",
        "items": [
          {
            "id": "journey-landing",
            "src": "../assets/img/webflow-cases/twgh/journey-landing.webp",
            "label": "Choose how to visit",
            "alt": "Experience hall home with two illustrated buttons to explore the temple or take part in a ceremony",
            "format": "portrait",
            "width": 375,
            "height": 812,
            "note": "Choose the ceremony route from the home screen."
          },
          {
            "id": "journey-deity",
            "src": "../assets/img/webflow-cases/twgh/journey-deity.webp",
            "label": "Meet Tin Hau",
            "alt": "Deity profile for Tin Hau, also called Mazu, with associations and an action to begin worship",
            "format": "portrait",
            "width": 376,
            "height": 812,
            "note": "The profile explains who the deity is before asking the visitor to begin the ceremony."
          },
          {
            "id": "journey-checklist",
            "src": "../assets/img/webflow-cases/twgh/journey-checklist.webp",
            "label": "Prepare offerings",
            "alt": "Photographed checklist separating recommended offerings with quantities from optional items",
            "format": "portrait",
            "width": 375,
            "height": 812,
            "note": "Check which items to have ready before reaching the altar."
          },
          {
            "id": "first-ceremony-step",
            "src": "../assets/img/webflow-cases/twgh/first-ceremony-step.webp",
            "label": "Follow the first instruction",
            "alt": "Photograph of the altar with a marker on the censer, a written reminder and the first offering instruction",
            "format": "portrait",
            "width": 375,
            "height": 812,
            "note": "Match the censer to the photograph, follow the written instruction, then move to the next step."
          }
        ]
      },
      {
        "id": "fieldwork",
        "title": "Temple context and design decisions",
        "shortTitle": "Research and concepts",
        "kind": "overview",
        "note": "Field visits informed the persona. The team sketched several ideas and mapped the workshop selected by the client.",
        "items": [
          {
            "id": "temple-visit",
            "src": "../assets/img/webflow-cases/twgh/temple-visit.webp",
            "label": "Visit to a Hong Kong temple",
            "alt": "A courtyard facing the open entrance of a Hong Kong temple",
            "format": "wide",
            "width": 1920,
            "height": 1440,
            "note": "The team interviewed visitors on site to understand their worship routines."
          },
          {
            "id": "visitor-persona",
            "src": "../assets/img/webflow-cases/twgh/visitor-persona.webp",
            "label": "Sean Chan, a fictional visitor",
            "alt": "Research persona showing a business owner who is unfamiliar with worship and worried about incorrect steps",
            "format": "wide",
            "width": 1920,
            "height": 1079,
            "note": "The persona brought together concerns about time, trustworthy guidance and the order of a ceremony."
          },
          {
            "id": "workshop-sketches",
            "src": "../assets/img/webflow-cases/twgh/workshop-sketches.webp",
            "label": "Sketch possible services",
            "alt": "Pencil sketches of possible temple experiences, objects and interface layouts",
            "format": "wide",
            "width": 1920,
            "height": 1179,
            "note": "The Crazy Eights session explored several ways TWGH could offer guidance."
          },
          {
            "id": "service-map",
            "src": "../assets/img/webflow-cases/twgh/service-map.webp",
            "label": "Map both workshop modes",
            "alt": "Information architecture branching into a scan and suggested stops for exploration and deity selection and ritual preparation for a ceremony",
            "format": "panorama",
            "width": 1636,
            "height": 611,
            "note": "The two branches distinguish discovering an object from working through a particular ritual."
          }
        ]
      },
      {
        "id": "wireframes",
        "title": "Early layouts for exploration and worship",
        "shortTitle": "Wireframes",
        "kind": "overview",
        "note": "These wireframes tested the structure of each mode before temple photography and branded interface elements were introduced.",
        "items": [
          {
            "id": "wireframe-home",
            "src": "../assets/img/webflow-cases/twgh/wireframe-home.webp",
            "label": "Home and mode selection",
            "alt": "Low-fidelity home screen with two mode descriptions and entry buttons",
            "format": "portrait",
            "width": 393,
            "height": 852,
            "note": "The two actions lead to different kinds of visit."
          },
          {
            "id": "wireframe-exploration",
            "src": "../assets/img/webflow-cases/twgh/wireframe-exploration.webp",
            "label": "Suggested stops or scan",
            "alt": "Exploration wireframe with separate suggestion and scan controls",
            "format": "portrait",
            "width": 393,
            "height": 852,
            "note": "The design offers a starting place for visitors who have no object in mind."
          },
          {
            "id": "wireframe-scan",
            "src": "../assets/img/webflow-cases/twgh/wireframe-scan.webp",
            "label": "Object information",
            "alt": "Wireframe for a scanned object with descriptive text, audio controls and a new scan action",
            "format": "portrait",
            "width": 393,
            "height": 852,
            "note": "After reading, visitors can carry on exploring."
          },
          {
            "id": "wireframe-deities",
            "src": "../assets/img/webflow-cases/twgh/wireframe-deities.webp",
            "label": "Choose a deity",
            "alt": "Wireframe for a grid of deities for the ceremony route",
            "format": "portrait",
            "width": 393,
            "height": 852,
            "note": "Visitors choose which ceremony to follow."
          },
          {
            "id": "wireframe-checklist",
            "src": "../assets/img/webflow-cases/twgh/wireframe-checklist.webp",
            "label": "Prepare a checklist",
            "alt": "Wireframe for offering items and checkboxes",
            "format": "portrait",
            "width": 393,
            "height": 852,
            "note": "Preparation has a separate screen before the ritual starts."
          },
          {
            "id": "wireframe-journey",
            "src": "../assets/img/webflow-cases/twgh/wireframe-journey.webp",
            "label": "Read a ceremony step",
            "alt": "Wireframe showing Step One with instruction, image placeholder and Next control",
            "format": "portrait",
            "width": 393,
            "height": 852,
            "note": "Each step pairs short instructions with space for an image."
          }
        ]
      },
      {
        "title": "Overview and temple context",
        "note": "The presentation board brings together the starting point, deity profile and preparation checklist.",
        "items": [
          {
            "src": "../assets/img/thumb-twgh.jpg",
            "label": "Choose · understand · prepare",
            "alt": "TWGH temple culture mobile concept showing entry, deity detail and offering preparation",
            "format": "panorama",
            "id": "screen-1",
            "note": "See how the entry screen, deity profile and offering checklist fit together.",
            "width": 2400,
            "height": 1350
          },
          {
            "src": "../assets/img/twgh-blended.jpeg",
            "label": "Temple context",
            "alt": "Temple exterior and interior context for the TWGH digital experience",
            "format": "wide",
            "id": "screen-2",
            "note": "See the physical temple context behind the design.",
            "width": 1600,
            "height": 1066
          }
        ],
        "id": "evidence-1",
        "kind": "overview",
        "shortTitle": "Overview"
      }
    ],
    "layout": "Two visitor routes · research · early layouts",
    "evidence": "The high-fidelity screens and wireframes come from the design prototype. The guided ceremony examples end at the first ritual step."
  },
  "aldi": {
    "title": "ALDI E-commerce",
    "kicker": "Online grocery · Research and prototype",
    "intro": "Follow our research from shopper interviews through the two personas, then see how we mapped the basket, delivery choices and payment.",
    "back": "aldi.html",
    "accent": "#27a9df",
    "coverage": "Research, service flow and prototype",
    "groups": [
      {
        "id": "research",
        "title": "Price, convenience and shopping habits",
        "kind": "artifacts",
        "note": "We compared retailers and synthesised 30 shopper interviews. The two personas reflect different shopping routines.",
        "items": [
          {
            "id": "competitor-features",
            "src": "../assets/img/webflow-cases/aldi/competitor-features.webp",
            "label": "Competitor feature inventory",
            "alt": "Feature matrix comparing ALDI with Woolworths, Coles, Costco and other grocery services.",
            "format": "wide",
            "surface": "light",
            "note": "Online ordering, delivery, click and collect and loyalty schemes were among the features we compared.",
            "width": 1668,
            "height": 692
          },
          {
            "id": "affinity-map",
            "src": "../assets/img/webflow-cases/aldi/affinity-map.webp",
            "label": "Interview synthesis",
            "alt": "Interview notes grouped around reasons for choosing ALDI, grocery prices and discounts.",
            "format": "wide",
            "surface": "light",
            "note": "The notes connect shoppers’ loyalty to particular products with the price of a weekly shop.",
            "width": 665,
            "height": 448
          },
          {
            "id": "peter-persona",
            "src": "../assets/img/webflow-cases/aldi/peter-persona.webp",
            "label": "Peter, the weekly shopper",
            "alt": "Peter persona with goals for saving time and money and concerns about delivery, range and quality.",
            "format": "wide",
            "surface": "light",
            "note": "Peter buys a weekly basket and wants to finish the shop quickly.",
            "width": 1444,
            "height": 852
          },
          {
            "id": "secondary-persona",
            "src": "../assets/img/webflow-cases/aldi/secondary-persona.png",
            "label": "Sammy, the small-batch shopper",
            "alt": "Sammy persona contrasting enjoyment of in-store discovery with concerns about online product information.",
            "format": "wide",
            "surface": "light",
            "note": "Sammy prefers buying small amounts and judging food in person.",
            "width": 1563,
            "height": 900
          }
        ]
      },
      {
        "id": "design",
        "title": "Designing the order",
        "kind": "artifacts",
        "note": "Early service ideas, the proposed shopping journey and the bundle comparison.",
        "items": [
          {
            "id": "crazy-eights",
            "src": "../assets/img/webflow-cases/aldi/crazy-eights.webp",
            "label": "Early service ideas",
            "alt": "Hand-drawn concepts for click and collect, online orders, longer opening hours and collection parking.",
            "format": "wide",
            "surface": "light",
            "note": "We compared changes to the store visit with ways to avoid making the trip.",
            "width": 917,
            "height": 594
          },
          {
            "id": "shopping-flow",
            "src": "../assets/img/webflow-cases/aldi/shopping-flow.webp",
            "label": "Order and fulfilment flow",
            "alt": "User flow from registration and the product catalogue through a basket, delivery or collection, payment and confirmation.",
            "format": "wide",
            "surface": "light",
            "note": "Home delivery asks for an address and time. Click and collect asks for a pickup location and time before checkout.",
            "width": 2396,
            "height": 1324
          },
          {
            "id": "payment-options",
            "src": "../assets/img/webflow-cases/aldi/payment-options.webp",
            "label": "Grocery bundle concept",
            "alt": "A comparison table showing which grocery staples are included in four proposed subscription bundles.",
            "format": "wide",
            "surface": "light",
            "note": "The prototype used sample prices to explore how to compare bundles. Testing showed the payment terms still needed explanation.",
            "width": 882,
            "height": 487
          }
        ]
      },
      {
        "title": "From retail context to online concept",
        "note": "The store that informed the brief and the online concept we prototyped.",
        "items": [
          {
            "src": "../assets/img/aldi-hero.jpg",
            "label": "Retail context",
            "alt": "ALDI storefront and shopping-cart context",
            "format": "wide",
            "id": "screen-1",
            "note": "See the retail context that informed the prototype.",
            "width": 1600,
            "height": 1066
          },
          {
            "src": "../assets/img/thumb-aldi.jpg",
            "label": "Online shopping direction",
            "alt": "ALDI online shopping prototype shown on a laptop",
            "format": "panorama",
            "id": "screen-2",
            "note": "The desktop concept brings prices and products into a single shopping journey.",
            "width": 2400,
            "height": 1350
          }
        ],
        "id": "evidence-1",
        "kind": "overview"
      }
    ],
    "layout": "Research · service design · prototype",
    "evidence": "The service, payment and fulfilment options are proposals from the ALDI Australia concept project."
  }
};

  var ORDER = ["inventory", "crm", "vfit24", "divit-miles", "scene", "aapoakgy", "edmondpoon", "read-tongue", "bba", "divit-website", "twgh", "aldi"];

  var params = new URLSearchParams(window.location.search);
  var slug = params.get("case");
  if (!PROJECTS[slug] || ORDER.indexOf(slug) === -1) slug = "edmondpoon";
  var project = PROJECTS[slug];
  var flowRoot = document.getElementById("flow-root");
  var toolbar = document.getElementById("flow-toolbar");
  var dialog = document.getElementById("flow-dialog");
  var dialogImage = document.getElementById("flow-dialog-image");
  var dialogCaption = document.getElementById("flow-dialog-caption");
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var opener;

  document.title = project.title + " | Screen Flow Library · Joe Chan";
  document.querySelector(".flow-page").style.setProperty("--flow-accent", project.accent);
  document.getElementById("flow-title").textContent = project.title;
  document.getElementById("flow-kicker").textContent = project.kicker;
  document.getElementById("flow-intro").textContent = project.intro;
  document.getElementById("flow-coverage").textContent = project.coverage;
  document.getElementById("flow-layout").textContent = project.layout || "Selected artifacts";
  document.getElementById("flow-back").href = project.back;
  document.getElementById("flow-back-nav").href = project.back;
  var evidence = document.getElementById("flow-evidence");
  evidence.textContent = project.evidence || "";
  evidence.hidden = !project.evidence;

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function targetId(ref) { return "flow-" + slug + "-" + ref.replace(":", "-"); }
  function follow(ref) {
    var target = document.getElementById(targetId(ref));
    if (!target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: motion.matches ? "auto" : "smooth", block: "start", inline: "center" });
  }
  function routeLink(route, className) {
    var link = make("a", className, route.label);
    link.href = "#" + targetId(route.target);
    link.addEventListener("click", function (event) {
      event.preventDefault();
      history.replaceState(null, "", link.getAttribute("href"));
      follow(route.target);
    });
    return link;
  }
  function renderProjectNav() {
    var list = make("ul", "flow-case-list");
    ORDER.forEach(function (key) {
      var item = make("li");
      var link = make("a", key === slug ? "is-current" : "", PROJECTS[key].title);
      link.href = "flows.html?case=" + encodeURIComponent(key);
      if (key === slug) link.setAttribute("aria-current", "page");
      item.appendChild(link); list.appendChild(item);
    });
    document.getElementById("flow-case-nav").appendChild(list);
    var current = list.querySelector(".is-current");
    if (current) list.scrollLeft = Math.max(0, current.offsetLeft - list.clientWidth / 2 + current.offsetWidth / 2);
  }
  function openScreen(item, button) {
    opener = button;
    dialogImage.width = item.width;
    dialogImage.height = item.height;
    dialogImage.src = item.src;
    dialogImage.alt = item.alt;
    dialogImage.dataset.surface = item.surface || "dark";
    dialogCaption.textContent = item.label + ": " + item.note;
    dialog.showModal();
  }
  function stripControls(list, title) {
    var controls = make("div", "flow-strip-controls");
    var hint = make("span", "flow-strip-hint", "Scroll to follow the steps →");
    var actions = make("div", "flow-strip-actions");
    var prev = make("button", "", "←");
    var next = make("button", "", "→");
    prev.type = next.type = "button";
    prev.setAttribute("aria-label", "Previous steps: " + title);
    next.setAttribute("aria-label", "Next steps: " + title);
    prev.setAttribute("aria-controls", list.id); next.setAttribute("aria-controls", list.id);
    function update() {
      var overflow = list.scrollWidth > list.clientWidth + 2;
      controls.hidden = !overflow;
      prev.disabled = list.scrollLeft < 2;
      next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
    }
    function advance(direction) {
      var card = list.firstElementChild;
      var distance = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(list).columnGap) : list.clientWidth;
      list.scrollBy({ left: distance * direction, behavior: motion.matches ? "auto" : "smooth" });
    }
    prev.addEventListener("click", function () { advance(-1); });
    next.addEventListener("click", function () { advance(1); });
    actions.append(prev, next); controls.append(hint, actions);
    list.addEventListener("scroll", update, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(update).observe(list);
    requestAnimationFrame(update);
    return controls;
  }
  function renderGroups() {
    var flowNumber = 0, recoveryNumber = 0, artifactNumber = 0;
    project.groups.forEach(function (group) {
      var kind = group.kind || "artifacts";
      var connected = kind === "flow" || kind === "recovery";
      var section = make("section", "flow-group flow-group--" + kind);
      section.id = targetId(group.id);
      section.tabIndex = -1;
      var headingId = section.id + "-title";
      section.setAttribute("aria-labelledby", headingId);
      var head = make("div", "flow-group-head");
      var identity = make("div", "flow-group-identity");
      var count = kind === "flow" ? ++flowNumber : kind === "recovery" ? ++recoveryNumber : ++artifactNumber;
      var kindLabel = kind === "flow" ? "Flow" : kind === "recovery" ? "Recovery" : kind === "overview" ? "Overview" : "Artifacts";
      identity.appendChild(make("p", "flow-group-index", kindLabel + " " + String(count).padStart(2, "0") + (group.actor ? " / " + group.actor : "")));
      var title = make("h2", "", group.title); title.id = headingId; identity.appendChild(title);
      head.append(identity, make("p", "flow-group-note", group.note)); section.appendChild(head);
      if (group.from) section.appendChild(routeLink(group.from, "flow-route-origin"));
      var list = make("ol", "flow-grid" + (connected ? " flow-grid--sequence" : " flow-grid--artifacts"));
      list.id = section.id + "-screens";
      list.style.setProperty("--flow-columns", Math.min(group.items.length, group.items.some(function (item) { return item.format !== "portrait"; }) ? 3 : 4));
      if (connected) {
        list.tabIndex = 0;
        list.setAttribute("aria-label", group.title + ": ordered screens; scroll horizontally for more");
      }
      group.items.forEach(function (item, index) {
        var card = make("li", "flow-card flow-card--" + item.format);
        card.id = targetId(group.id + ":" + item.id); card.tabIndex = -1;
        var button = make("button", "flow-screen-open"); button.type = "button";
        button.setAttribute("aria-label", "Enlarge " + item.label);
        button.addEventListener("click", function () { openScreen(item, button); });
        var media = make("span", "flow-card-media");
        media.dataset.surface = item.surface || "dark";
        var img = document.createElement("img");
        img.width = item.width; img.height = item.height;
        img.src = item.src; img.alt = item.alt;
        img.loading = "lazy"; img.decoding = "async";
        media.appendChild(img); button.appendChild(media);
        var caption = make("span", "flow-card-caption");
        caption.appendChild(make("span", "flow-card-step", String(index + 1).padStart(2, "0")));
        var copy = make("span", "flow-card-copy");
        if (item.state) copy.appendChild(make("span", "flow-card-state", item.state));
        copy.appendChild(make("strong", "", item.label));
        copy.appendChild(make("span", "flow-card-note", item.note));
        caption.appendChild(copy); button.appendChild(caption); card.appendChild(button);
        if (item.routes) {
          var routes = make("div", "flow-card-routes");
          item.routes.forEach(function (route) { routes.appendChild(routeLink(route, "flow-branch-link")); });
          card.appendChild(routes);
        }
        if (connected && index < group.items.length - 1) {
          var arrow = make("span", "flow-connector", "→"); arrow.setAttribute("aria-hidden", "true"); card.appendChild(arrow);
        }
        list.appendChild(card);
      });
      section.appendChild(list);
      if (connected) section.appendChild(stripControls(list, group.title));
      if (group.outcome || group.resume) {
        var ending = make("div", "flow-outcome");
        if (group.outcome) ending.appendChild(make("p", "", group.outcome));
        if (group.resume) ending.appendChild(routeLink(group.resume, "flow-resume"));
        section.appendChild(ending);
      }
      flowRoot.appendChild(section);
    });
  }
  function renderToolbar() {
    if (project.groups.length < 2) return;
    toolbar.appendChild(make("span", "flow-toolbar-label", "Jump to"));
    project.groups.forEach(function (group) {
      var button = make("button", "", group.shortTitle || group.title); button.type = "button";
      button.addEventListener("click", function () { follow(group.id); });
      toolbar.appendChild(button);
    });
  }
  function enableCircuitSignal() {
    var page = document.querySelector(".flow-page");
    if (motion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    page.addEventListener("pointermove", function (event) {
      if (motion.matches) return;
      var bounds = page.getBoundingClientRect();
      page.style.setProperty("--flow-signal-x", event.clientX - bounds.left + "px");
      page.style.setProperty("--flow-signal-y", event.clientY - bounds.top + "px");
      page.classList.add("is-signal-awake");
    });
    page.addEventListener("pointerleave", function () { page.classList.remove("is-signal-awake"); });
  }
  dialog.querySelector(".flow-dialog-close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", function () { if (opener) opener.focus({ preventScroll: true }); });
  renderProjectNav(); renderGroups(); renderToolbar(); enableCircuitSignal();
  if (location.hash.indexOf("#flow-" + slug + "-") === 0) {
    requestAnimationFrame(function () {
      var target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ block: "start", inline: "center" });
    });
  }
})();
