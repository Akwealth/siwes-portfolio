AKANIMO ESSIEN — PERSONAL PORTFOLIO
===================================

A responsive multi-page portfolio for Akanimo Essien, Design Expert + Tech
Enthusiast. It brings together software engineering learning, web projects,
visual design, professional services and contact information.

FEATURES
--------
- Home page with personal introduction, selected work and areas of practice.
- Projects page featuring web/software projects and a design gallery.
- Six original local SVG gallery visuals marked as placeholders for future work.
- Local portrait image used on the Home and Projects covers.
- Client-side portfolio filters for project and design categories.
- About page with education, experience, skills, services and mentorship details.
- Accessible contact form validation with clear feedback. The form does not send
  or store messages; a backend or form service must be connected for submissions.
- Persistent light/dark theme toggle on every page, following the system theme
  unless a visitor selects a preference.
- Responsive layouts, keyboard-visible focus states and reduced-motion support.

TECHNOLOGIES
------------
- Semantic HTML5
- CSS3 (responsive layout and design system)
- Vanilla JavaScript
- Locally stored SVG placeholder visuals and JPEG portrait image

RUN LOCALLY
-----------
No package installation or build step is required. Open index.html in a modern
browser, or serve this directory with a local static web server, for example:

    python3 -m http.server 8000

Then visit http://localhost:8000. Use the navigation to explore Home, Projects,
About and Contact. Project filtering runs on the Projects page without reloading.

REPLACING DESIGN PLACEHOLDERS
-----------------------------
Replace the matching SVG in images/ with your own visual while keeping its
filename, or update the corresponding image src in projects.html. Gallery
placeholder filenames identify each design category.