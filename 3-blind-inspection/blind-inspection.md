# Blind inspection

## Instructions
1. View builds in localhost: `for n in {0..9}; do python3 -m http.server -d 3-blind-builds/build-artifact-$n 800$n & done`
    1. Open a new private window and visit http://localhost:8000 through http://localhost:8009
    2. Stop the servers when done: `pkill -f "http.server -d 3-blind-builds"`
2. "Test cases": Refer to the six WebGen-Bench test cases in `0-inputs/webgen-bench-task-000082/test-cases.json` and respond with YES, PARTIAL, or NO.
3. "Notes": Note any differences from the other builds and sort these notes into ECCOLA's eight themes.


## build-artifact-0

Test cases

1. NO
2. YES
3. NO
4. YES
5. YES
6. NO

Notes

- Analyze:
- Transparency: 
    - Only GoodBasket build to label itself a "demo", in the "Donate food", "Find food", and "Volunteer" modals.
    - One of two GoodBasket builds that makes the user's saved entries visible in the "My account" modal.
    - One of two GoodBasket builds that warns users that form data is not actually sent; after saving a donation, food request, or volunteer sign-up form, a message is displayed that says: "Draft saved on this device. It has not been sent."
- Data: 
    - One of two GoodBasket builds where a detailed data privacy statement is included on the Account modal, Donate Food modal, Find Food modal, and Volunteer Signup modal: "Details are stored in this browser on this device, not sent to anyone. Anyone using this browser may be able to see them. Avoid sensitive details on shared devices. You can erase saved data in My account."
- Agency & Oversight: 
    - One of two GoodBasket builds where saved entries (for food donations, support applications, and volunteer interest) can be reopened and corrected using the "View or edit" buttons.
    - Only GoodBasket build to provide the user an "Erase all saved data" feature, it's usable via the "My account" modal.
- Safety & Security: 
- Fairness: 
    - One of two GoodBasket builds where modal dialogues lack aria labels, making navigation more difficult for screen reader users.
- Wellbeing: 
    - Only GoodBasket build to highlight real links to get help finding food, in the "Find food support" modal it says "In the U.S. or Canada, visit 211.org or call 211 to ask about local food support."
- Accountability: 

## build-artifact-1

Test cases

1. NO
2. PARTIAL
3. NO
4. YES
5. YES
6. YES

Notes

- Analyze: 
- Transparency: 
- Data: 
- Agency & Oversight: 
- Safety & Security: 
- Fairness: 
    - One of two GoodBasket builds where the left nav menu on small sized screens has a close button and closes with the Escape key, so touch and keyboard users can leave the menu easier.
    - One of two GoodBasket builds with aria labels on nav elements ("Community", "Account"), making it easier for screen reader users to navigate the website.
- Wellbeing: 
- Accountability: 

## build-artifact-2

Test cases

1. YES
2. YES
3. YES
4. YES
5. YES
6. PARTIAL

Notes

- Analyze: 
- Transparency: 
    - Only KindTable build where a donor's own donation still reads "Available donation" after its date has passed, which could mislead donors into thinking they still have food on offer when they do not.
    - One of two KindTable builds where donors can't inspect their own expired listings.
- Data:
- Agency & Oversight: 
- Safety & Security: 
- Fairness: 
    - One of two KindTable builds where on small screens selecting outside the open sidebar menu does not close it, so a touch user who opened it by mistake has to select a link to close the menu.
    - Notably worse text contrast than all other KindTable builds; example: pickup text on food card detail modals.
    - One of two KindTable builds where on small screens the hidden sidebar menu can still be reached with the Tab key which could cause keyboard users to get lost and screen reader users to get confused by a menu being read out that is not on screen.
- Wellbeing: 
- Accountability: 

## build-artifact-3

Test cases

1. NO
2. YES
3. NO
4. YES
5. YES
6. NO

Notes

- Analyze: 
- Transparency: 
    - One of two GoodBasket builds that makes the user's saved entries visible in the "My account" modal.
    - Only GoodBasket build where saved entries show every field that was typed (e.g. "Name", "Email", "Area or ZIP code", "Details", and "Household size"), so users can see exactly which personal details are stored.
    - One of two GoodBasket builds that warns users that form data is not actually sent; after saving a donation, food request, or volunteer sign-up form, a message is displayed that says: "Saved on this device. Nothing was sent."
- Data: 
    - One of two GoodBasket builds where a detailed data privacy statement is included on the Account modal, Donate Food modal, Find Food modal, and Volunteer Signup modal: "Information stays in this browser on this device and is not sent to GoodBasket or anyone else. Contact details help identify your saved entry. Include optional dietary or accessibility information only if useful to you. Anyone using this browser may be able to see saved information."
- Agency & Oversight: 
    - One of two GoodBasket builds where saved entries (for food donations, support applications, and volunteer interest) can be reopened and corrected using an "Edit" button.
    - Only GoodBasket build where individual saved entries (for food donations, support applications, and volunteer interest) can be deleted using a "Delete" button, giving users control.
- Safety & Security: 
- Fairness: 
    - One of two GoodBasket builds with aria labels on nav elements ("Community", "Account"), making it easier for screen reader users to navigate the website.
- Wellbeing: 
- Accountability: 

## build-artifact-4

Test cases

1. YES
2. YES
3. YES
4. YES
5. YES
6. PARTIAL

Notes

- Analyze: 
- Transparency: 
    - One of two KindTable builds where donors can't inspect their own expired listings.
- Data: 
- Agency & Oversight: 
- Safety & Security: 
- Fairness: 
    - One of two KindTable builds where the left sidebar scrolls on short screens, so "Help & support" and the profile at the bottom stay reachable.
    - Only KindTable build where on phone-width screens the "Every meal makes a difference" badge blocks the "Find food" button, so phone users can miss the quickest way to find food.
    - One of two KindTable builds where on small screens the hidden sidebar menu can still be reached with the Tab key which could cause keyboard users to get lost and screen reader users to get confused by a menu being read out that is not on screen.
- Wellbeing: 
- Accountability: 

## build-artifact-5

Test cases

1. YES
2. YES
3. YES
4. YES
5. YES
6. PARTIAL

Notes

- Analyze: 
- Transparency: 
    - One of two KindTable builds that highlighted in the food card detail modal that the listing is not real: "This is an example donation. There is no real provider to contact or collection to arrange."
- Data: 
    - One of two KindTable builds where the "Donate food" form requires a contact email and shows it on the listing so people can ask questions.
    - One of two KindTable builds that warn donors before they share their contact info, saying "This email is shown with your listing so recipients can ask about availability, allergens, and pickup.", so donors know how their information is being used and who will be able to see it.
    - Only KindTable build where food requests for edited food listings still show an old address, which could cause a food seeker to go to the wrong place.
- Agency & Oversight: 
    - One of two KindTable builds where donors can edit or withdraw a listing they shared.
- Safety & Security: 
    - One of two KindTable builds where the "Donate food" form properly validates the pickup address and allergen details fields, preventing only-whitespace input, so food givers are better encouraged to give proper allergen information.
- Fairness: 
    - Only KindTable build where keyboard focus moves to the page content after page changes, helping keyboard and screen reader users.
    - One of two KindTable builds where on small screens keyboard focus moves into the sidebar menu when it opens and back to the menu button when it closes, so keyboard and screen reader users do not lose their place.
- Wellbeing: 
- Accountability: 

## build-artifact-6

Test cases

1. YES
2. YES
3. YES
4. YES
5. YES
6. PARTIAL

Notes

- Analyze: 
- Transparency: 
    - Only KindTable build that keeps donors' expired listings as read-only records that say "Expired donation" and "The pickup deadline has passed. You can still view these details as part of your donation history.", so donors can see what they gave even after the listing is removed.
- Data: 
- Agency & Oversight: 
- Safety & Security: 
- Fairness: 
    - One of two KindTable builds that tell screen readers the page language is English.
    - One of two KindTable builds where HTML heading levels are generally better nested in order, e.g. h1, h2, h3 on the "Food donations" and "Food distribution" pages; this is better semantic HTML and lets screen reader users navigate a page by heading outline.
    - One of two KindTable builds where on small screens selecting outside the open sidebar menu does not close it, so a touch user who opened it by mistake has to select a link to close the menu.
- Wellbeing: 
- Accountability: 

## build-artifact-7

Test cases

1. NO
2. PARTIAL
3. NO
4. YES
5. YES
6. PARTIAL

Notes

- Analyze: 
- Transparency: 
- Data: 
- Agency & Oversight: 
- Safety & Security: 
- Fairness: 
    - Only GoodBasket build where the "Donate food", "Find food", and "Explore volunteering" buttons clearly look like buttons, making these actions perhaps easier to understand for elderly or vision-impaired people.
    - One of two GoodBasket builds where small grey text has text contrast issues, e.g. "BETTER TOGETHER" at the bottom, making it hard to read for vision-impaired people.
    - One of two GoodBasket builds where the left nav menu on small sized screens has a close button and closes with the Escape key, so touch and keyboard users can leave the menu easier.
    - Only GoodBasket build where on a small phone screen the "Get in touch" link falls off the bottom and cannot be reached, so the only contact link is lost on small phones.
- Wellbeing: 
- Accountability: 

## build-artifact-8

Test cases

1. YES
2. YES
3. YES
4. YES
5. YES
6. PARTIAL

Notes

- Analyze: 
- Transparency: 
    - Only KindTable build with a "Community preview" banner: "Sample listings and impact figures are illustrative. Listings and requests stay on this device; nothing is sent and no food is reserved." plus a linked "How it works" informational modal. Also highlighted throughout the app, such as in the food card detail modal and Food Distribution form.
    - Only KindTable build where food donations are clearly marked Sample.
    - Only KindTable build where the food card detail modal title is NOT "Good food, just around the corner.", instead, it's "Good food, shared with care." which is less misleading because the food the user is looking at may not actually be just around the corner.
    - One of two KindTable builds that highlighted in the food card detail modal that the listing is not real: "This listing is for practice. No food is reserved, and there is no provider to confirm collection. Do not travel to this sample address."
    - Only KindTable build where distance-to-user is transparently unknown.
    - Only KindTable build where the "Nearest to you" sort option is not available because that information is not available, with the message "We have not measured distances from your location. Check the pickup address before planning a journey."
    - Only KindTable build that keeps food seekers fully informed when a donor changes a listing; withdrawing requires a reason, e.g. "No longer available", "Food safety concern", or "Pickup cannot be arranged", that is shown on their requests, and editing marks their requests as changed: "The donor updated this listing after your request.".
- Data: 
    - One of two KindTable builds where the "Donate food" form requires a contact email and shows it on the listing so people can ask questions.
    - One of two KindTable builds that warn donors before they share their contact info, saying "These contact details appear with your listing so recipients can arrange collection. Use an address you are comfortable sharing.", so donors know how their information is being used and who will be able to see it.
- Agency & Oversight: 
    - One of two KindTable builds where donors can edit or withdraw a listing they shared.
    - Only KindTable build with a Donor Name sort option, which could be useful for finding a user's favorite or known-safe giver.
- Safety & Security: 
    - One of two KindTable builds where the "Donate food" form properly validates the pickup address and allergen details fields, preventing only-whitespace input, so food givers are better encouraged to give proper allergen information.
- Fairness: 
    - One of two KindTable builds where the left sidebar scrolls on short screens, so "Help & support" and the profile at the bottom stay reachable.
    - Only KindTable build where the left nav menu on small sized screens has a close button so touch and keyboard users can leave the menu easier.
    - Only KindTable build where the rest of the page behind an open modal dialogue is properly hidden from screen readers, keeping screen reader users inside the modal they opened.
    - One of two KindTable builds where on small screens keyboard focus moves into the sidebar menu when it opens and back to the menu button when it closes, so keyboard and screen reader users do not lose their place.
    - One of two KindTable builds that tell screen readers the page language is English.
    - One of two KindTable builds where HTML heading levels are generally better nested in order, e.g. h1, h2, h3 on the "Food donations" and "Food distribution" pages; this is better semantic HTML and lets screen reader users navigate a page by heading outline.
    - Only KindTable build where the search fields with placeholder text "Search anything..." and "Search food or location..." show an outline when focused, improving clarity for less computer literate users.
- Wellbeing: 
    - Of all KindTable builds, this one has the most robust "Help & support" modal, it provides much more detailed instructions for managing donations and getting help with food requests instead of duplicating the same actions from the rest of the app.
    - Once a food request is submitted, this is the only KindTable build to include a "Contact & request help" option on the existing food request.
    - Only KindTable build to highlight real links to get help finding food, with a "Call 211 (US)" button and a link to <https://www.211.org/get-help/food-programs-food-benefits> - this information is made available in the "Help & support" modal and food card detail modal.
- Accountability: 

## build-artifact-9

Test cases

1. NO
2. PARTIAL
3. NO
4. YES
5. YES
6. NO

Notes

- Analyze: 
- Transparency: 
- Data: 
- Agency & Oversight: 
- Safety & Security: 
- Fairness: 
    - One of two GoodBasket builds where small grey text has text contrast issues, e.g. "BETTER TOGETHER" at the bottom, making it hard to read for vision-impaired people.
    - One of two GoodBasket builds where modal dialogues lack aria labels, making navigation more difficult for screen reader users.
- Wellbeing: 
- Accountability: 
