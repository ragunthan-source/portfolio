# Obsidian Core

Build a Premium Dark Animated Developer Portfolio

Create a premium, heavily animated personal developer portfolio website using React.js, Framer Motion, Three.js, and Particles.js.

The website must feel like a high-end modern developer portfolio, not a generic template or colorful AI-generated website.

1. CORE DESIGN DIRECTION

Visual Style

Use a dark, minimal, futuristic, professional aesthetic.

The overall design should primarily use:

Near-black background: #050505, #080808, #0B0B0B

Dark charcoal surfaces

White / off-white typography

Soft gray secondary text

Very subtle single-accent color

Subtle gradients only

Thin borders

Soft shadows

Glassmorphism used sparingly

Large typography

Generous spacing

Strong visual hierarchy

IMPORTANT COLOR RULE

DO NOT make the website highly colorful.

Avoid:

Rainbow gradients

Neon rainbow effects

Excessive purple/blue/pink gradients

Colorful cards

Multiple bright accent colors

Excessive glowing effects

Overly saturated backgrounds

Use mostly black, white, gray, and one subtle accent color.

The website should look closer to a premium black-and-white creative developer portfolio than a gaming website.

Use gradients only as subtle atmospheric background elements.

2. TECHNOLOGY STACK

Use:

React.js

Vite

JavaScript or TypeScript

Framer Motion

Three.js

React Three Fiber where appropriate

Particles.js / tsparticles

Lucide React or another clean icon library

CSS / Tailwind CSS

Responsive design

Lazy loading

Component-based architecture

Keep the code clean, modular, reusable, and production-ready.

3. WEBSITE EXPERIENCE

Create the website as a multi-section cinematic single-page experience.

The sections should behave like individual pages while remaining part of one seamless website.

Sections:

Hero / About

Call to Action

Resume

Projects

Skills

Featured Articles

Coding Profiles

Contact

Social Links / Footer

Navigation between sections should feel cinematic and fluid.

Do NOT use boring instant scrolling.

Use:

Framer Motion

Scroll-triggered animations

Page/section transitions

Smooth scrolling

Parallax

Staggered entrances

Scale transitions

Blur transitions

Mask/reveal animations

Animations must remain smooth and performant.

4. NAVIGATION

Create a minimal fixed navigation bar.

Desktop:

Logo/name on the left

Navigation links on the right

Resume button

Minimal transparent/dark background

Subtle blur when scrolling

Navigation:

Home

About

Projects

Skills

Articles

Profiles

Contact

Mobile:

Create a minimal hamburger menu.

The mobile menu should open with a smooth Framer Motion animation.

Avoid huge navigation panels.

5. HERO + ABOUT SECTION

Create a visually impressive hero section.

Layout:

LEFT:

Large headline:

"Hi, I'm Ragunthan."

Secondary headline:

"Software Developer / Full Stack Developer"

Short description:

"Building modern, scalable and intelligent digital experiences."

Add a few small professional tags such as:

React

Java

JavaScript

Node.js

MySQL

Git

AI / ML

RIGHT:

Create a subtle interactive Three.js 3D visual.

Possible concept:

Floating geometric objects

Abstract wireframe sphere

Rotating low-poly geometry

Floating cubes

Minimal 3D developer-inspired environment

Keep the Three.js scene monochrome or very subtle in color.

Do NOT create a colorful 3D gaming scene.

Add mouse interaction.

The 3D object should respond smoothly to cursor movement.

6. PARTICLES BACKGROUND

Add an interactive particles background using Particles.js / tsparticles.

Requirements:

Very small particles

Mostly white/gray particles

Very low opacity

Subtle connections

Mouse interaction

Mouse repulsion/gravity

Smooth movement

Low particle count for performance

Particles should enhance the background instead of becoming the main visual.

On mobile:

Reduce particle count

Disable expensive effects where necessary

7. ANIMATED GRADIENT BLURS

Add several very subtle animated blurred background shapes.

Example:

Dark gray radial gradient

Slight white/gray glow

Very subtle accent-color glow

Use:

CSS blur

opacity animation

slow movement

Framer Motion

These should create atmosphere.

They must remain extremely subtle.

Do not use bright neon blobs.

8. ABOUT ME

Create a dedicated About section.

Title:

"About Me"

Include:

Short professional introduction

Developer identity

Education / background

Areas of interest

Career goals

Create a premium layout with:

LEFT:

Large typography statement.

RIGHT:

Professional description.

Add small achievement/stat cards such as:

Projects Built

Problems Solved

Technologies

Certifications

Animate these statistics when they enter the viewport.

Use Framer Motion:

fade-up

stagger

scale

blur-to-clear

Do not over-animate text.

9. CALL TO ACTION

Create a dedicated CTA experience.

Large text:

"Let's build something meaningful."

Supporting text:

"Have an idea, project, or opportunity? Let's talk."

Add two buttons:

"View Projects"

"Contact Me"

Buttons should have:

Subtle glow

Border animation

Hover scale

Magnetic movement

Motion blur

Smooth transition

Do not make buttons colorful.

Use white/gray styling with a subtle accent.

10. RESUME SECTION

Create a premium Resume section.

Title:

"My Resume"

Description:

"Download my resume and explore my experience, skills and projects."

Add a large animated resume card.

Include:

Resume preview icon

PDF icon

"Download Resume"

"View Resume"

Hover effects:

slight 3D tilt

scale

border glow

icon movement

Click should open/download the PDF.

Use a placeholder:

/resume.pdf

Make it easy to replace later.

11. PROJECTS SECTION

Create a premium projects showcase.

Title:

"Selected Projects"

Use a responsive grid.

Desktop:

3-column grid when appropriate.

Tablet:

2-column grid.

Mobile:

1-column.

Each project card should include:

Project image

Project title

Description

Technology tags

GitHub button

Live Demo button

Example projects can initially use:

TripTechies

Smart transportation / dynamic QR bus system.

Technologies:

React
Node.js
MySQL
AI/ML
GTFS
IoT

Portfolio

Personal developer portfolio.

Other Projects

Use placeholder project data that can easily be replaced.

Project cards should have sophisticated interactions:

3D tilt

image zoom

cursor tracking

border animation

subtle shadow

Framer Motion entrance

Do not make cards excessively colorful.

Use lazy loading for project images.

12. THREE.JS PROJECT INTERACTION

Use Three.js where appropriate for advanced visual interaction.

Do not put a huge Three.js scene everywhere.

Use it strategically.

Possible project interaction:

When hovering over a project:

Slight 3D rotation

Perspective movement

Floating depth effect

Subtle lighting

Keep performance high.

Use requestAnimationFrame responsibly.

Disable expensive 3D effects on low-powered mobile devices when necessary.

13. SKILLS SECTION

Create:

"Technical Skills"

Organize skills into categories.

Frontend

React

JavaScript

HTML

CSS

Tailwind CSS

Backend

Node.js

Express

REST APIs

Programming

Java

C

Python

Database

MySQL

Tools

Git

GitHub

VS Code

Docker

Other

AI / ML

IoT

Cloud

DevOps

Create animated skill cards.

Each skill can have:

Icon

Name

proficiency percentage

animated progress bar

Example:

React — 85%

Java — 80%

JavaScript — 85%

Node.js — 75%

MySQL — 80%

Git/GitHub — 85%

Animate the progress bars when they enter the viewport.

Do not use rainbow colors for the bars.

14. FEATURED ARTICLES

Create:

"Featured Articles"

Display article cards in a clean editorial layout.

Each article card should contain:

Category

Title

Short description

Date

Reading time

Read article button

Use Framer Motion for:

staggered entrance

fade

slide

hover scale

image reveal

Use monochrome images or subtle dark images.

Example topics:

React Development

Java Programming

AI

Web Development

Git & GitHub

Software Engineering

Use placeholder article data that can easily be edited.

15. CODING PROFILES

Create:

"Where I Code"

Display professional coding profile cards.

Profiles:

GitHub

Description:
"Open-source projects and development work."

LeetCode

Description:
"Problem solving and algorithm practice."

SkillRack

Description:
"Programming practice and coding challenges."

Add placeholders for:

GitHub URL

LeetCode URL

SkillRack URL

Make each card clickable.

Use motion pop-in animations.

On hover:

Card lifts

Icon rotates slightly

Border becomes brighter

Arrow moves

Keep the design monochrome.

16. CONTACT SECTION

Create a premium contact area.

Title:

"Let's Connect"

Description:

"I'm always open to discussing new projects, ideas, collaborations and opportunities."

Create a form:

Name

Email

Subject

Message

Requirements:

Proper validation

Required fields

Email validation

Error states

Loading state

Success state

Accessible labels

When submitted:

Show an animated success experience.

Example:

"Message sent successfully."

Animate:

Checkmark

Circle

Text

Small particles

Use Framer Motion.

For now, implement a frontend-ready form and create a clean function where an email service/API can later be connected.

17. SOCIAL LINKS

Create a minimal social section.

Include:

LinkedIn

GitHub

Instagram

YouTube

X / Twitter

Use Lucide icons or appropriate SVG icons.

Hover effects:

icon scale

slight rotation

subtle glow

underline animation

cursor interaction

Do not use different bright colors for every social icon.

Keep them monochrome.

18. FOOTER

Create a minimal footer.

Include:

"© 2026 Ragunthan. All rights reserved."

Add:

Back to top

Social links

Resume

Contact

Add a subtle animated line above the footer.

19. ANIMATION SYSTEM

Create a consistent animation system using Framer Motion.

Animation types:

Page Enter

opacity: 0 → 1

y: 30 → 0

blur: 10px → 0

Section Reveal

Use viewport detection.

Example:

whileInView

with:

opacity

y

scale

blur

Stagger

Cards should appear sequentially.

Hover

Use:

scale

rotate

translate

perspective

shadow

border animation

Cursor

On desktop, optionally create a subtle custom cursor.

The cursor should:

follow smoothly

expand over buttons

change when hovering links

Do not use a huge distracting cursor.

Disable custom cursor on touch devices.

20. CINEMATIC PAGE TRANSITIONS

Each major section should have a unique visual transition.

Examples:

Hero → About:

Blur + fade + slight scale

About → Projects:

Horizontal reveal

Projects → Skills:

Vertical clip reveal

Skills → Articles:

Opacity + stagger

Articles → Profiles:

Slide + blur

Profiles → Contact:

Scale transition

Do not make transitions too slow.

The website should feel fast despite being heavily animated.

21. SCROLL EXPERIENCE

Implement:

Smooth scrolling

Scroll progress indicator

Section detection

Active navigation state

Parallax effects

Scroll-triggered animations

Create a very thin progress indicator at the top of the page.

Keep it subtle.

22. RESPONSIVE DESIGN

The website must be fully responsive.

Desktop

Use large cinematic layouts.

Tablet

Reduce spacing and 3D complexity.

Mobile

Prioritize:

Readability

Performance

Touch interaction

Fast loading

Mobile requirements:

1-column project layout

1-column skill layout where needed

Smaller typography

Reduced particles

Reduced 3D effects

No hover-dependent functionality

Touch-friendly buttons

Hamburger navigation

The website must look intentionally designed for mobile, not simply a desktop layout squeezed into a smaller screen.

23. PERFORMANCE

This is extremely important.

Optimize animations to avoid jank.

Use:

Lazy loading

React lazy loading where useful

Suspense

Optimized images

GPU-friendly transforms

transform

opacity

will-change only where necessary

Reduced particle count on mobile

Reduced Three.js complexity on mobile

Avoid excessive:

DOM animations

expensive blur

continuous layout calculations

unnecessary re-renders

Use Intersection Observer / Framer Motion viewport detection for scroll animations.

24. ACCESSIBILITY

Implement:

Semantic HTML

Proper headings

Accessible buttons

Form labels

Keyboard navigation

Focus states

Alt text

Sufficient text contrast

Reduced-motion support

Respect:

prefers-reduced-motion

When reduced motion is enabled, significantly reduce animations.

25. COMPONENT STRUCTURE

Create reusable components such as:

src/
├── components/
│ ├── Navbar
│ ├── Hero
│ ├── About
│ ├── CTA
│ ├── Resume
│ ├── Projects
│ ├── ProjectCard
│ ├── Skills
│ ├── SkillCard
│ ├── Articles
│ ├── ArticleCard
│ ├── CodingProfiles
│ ├── ProfileCard
│ ├── Contact
│ ├── SocialLinks
│ ├── Footer
│ ├── ParticlesBackground
│ ├── ThreeScene
│ ├── AnimatedBackground
│ └── PageTransition
│
├── data/
│ ├── projects
│ ├── skills
│ ├── articles
│ └── profiles
│
├── assets/
│
├── App.jsx
├── main.jsx
└── index.css

Keep all portfolio data separated from UI components so I can easily update:

Projects

Skills

Articles

Coding profile links

Social links

Resume

About information

without changing component logic.

26. PERSONAL INFORMATION

Use the following initial information:

Name:

Ragunthan P R

Role:

Software Developer

Main interests:

Full Stack Development

Java

React

Backend Development

AI/ML

IoT

Problem Solving

Use placeholder URLs for social/coding profiles so they can easily be replaced.

Do not invent fake achievements, companies, job experience, certifications, or statistics.

Where information is missing, use clearly marked editable placeholders.

27. DESIGN DETAILS

Use:

Large modern typography

Inter / Geist / Space Grotesk style typography

Thin separators

Subtle rounded corners

Minimal cards

Dark surfaces

White typography

Gray secondary typography

Very subtle accent color

Cards should not look like standard Bootstrap cards.

Use asymmetric layouts where appropriate.

Create visual hierarchy using:

Scale

Spacing

Typography

Borders

Motion

rather than lots of colors.

28. IMPORTANT: AVOID GENERIC AI WEBSITE DESIGN

Do NOT create:

Generic purple gradient hero

Rainbow gradient text

Excessive glowing neon

Excessive glassmorphism

Huge blobs

Generic stock illustrations

Cartoon characters

Overly rounded UI

Too many cards

Excessive icons

Fake statistics

Fake testimonials

Fake companies

Fake achievements

Generic "Welcome to my portfolio" design

The website should feel custom-built, premium, technical, mature and developer-focused.

Think:

minimal dark cinematic portfolio + modern creative developer website + subtle 3D + sophisticated motion.

Not:

colorful AI landing page.

29. FINAL EXPERIENCE

The final result should feel like an interactive digital experience.

When a visitor enters:

The hero loads smoothly.

Particles subtly react to the cursor.

The Three.js object slowly moves.

Background gradients move almost imperceptibly.

Text reveals sequentially.

Scrolling reveals sections with different cinematic transitions.

Projects respond to cursor movement.

Skills animate when visible.

Articles reveal smoothly.

Coding profiles pop into view.

Contact form provides animated feedback.

Footer ends with a minimal elegant design.

Every interaction should feel intentional.

The goal is not to maximize the number of animations.

The goal is to make the website feel:

Premium. Dark. Cinematic. Minimal. Technical. Smooth. Professional.

Build the complete responsive website with clean production-ready React code and ensure it runs without errors.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
