# Project Instructions — ROPOPA Website Redesign

## 1. Project Overview

This project is a complete redesign of the ROPOPA website.

The goal is to create a modern, professional, responsive, and high-performance website while preserving the original website's content and business information.

The project uses:

- **Backend:** Frappe Framework v:16.62
- **Frontend:** Nuxt 4 v:4.7.1
- **Frontend Language:** JavaScript
- **Styling:** CSS
- **Database:** MariaDB

The backend and frontend must remain separate applications and communicate through REST APIs.

## 2. Main Objectives

- Redesign the entire website with a modern and professional UI.
- Preserve the original website's text, information, and business content.
- Improve navigation and user experience.
- Support desktop, tablet, and mobile devices.
- Improve SEO and website performance.
- Create a maintainable and scalable architecture.
- Manage website content through the Frappe backend.

**Important:** The project is a visual and technical redesign, not a content rewriting project. Do not modify, translate, summarize, or invent the original website's content unless explicitly requested.

## 3. Project Architecture

The project consists of two independent applications.

### Backend — Frappe

Frappe is responsible for:

- Managing website content.
- Managing products and services.
- Managing projects and portfolio items.
- Managing events and news.
- Managing partner information and logos.
- Managing contact form submissions.
- Managing global website settings.
- Providing APIs for the frontend.
- Managing user permissions and access control.

Use Frappe DocTypes to store and manage structured content.

Organize custom API methods into appropriate modules.

Suggested API structure:

```text
ropopa/
└── api/
    ├── pages.py
    ├── products.py
    ├── services.py
    ├── projects.py
    ├── events.py
    ├── partners.py
    ├── contact.py
    ├── menu.py
    └── settings.py
```

### Frontend — Nuxt 4

Nuxt is responsible for:

- Rendering website pages.
- Displaying content received from Frappe.
- Handling navigation and routing.
- Implementing responsive layouts.
- Managing frontend interactions.
- Handling SEO metadata.
- Displaying forms and validation messages.

Use Nuxt's built-in capabilities whenever possible.

Keep the frontend independent from Frappe's internal implementation.

## 4. Backend Development Rules

- Use Frappe DocTypes for structured data.
- Use meaningful and consistent field names.
- Keep API methods organized by responsibility.
- Validate all incoming data on the server.
- Apply appropriate permissions to every API.
- Public APIs must expose only published and publicly accessible content.
- Do not expose sensitive information through public endpoints.
- Use appropriate error handling.
- Avoid unnecessary database queries.
- Reuse existing DocTypes and API methods whenever possible.
- Do not create duplicate data structures without a clear reason.

## 5. Frontend Development Rules

- Use Nuxt 4 conventions.
- Use Vue components to create reusable UI elements.
- Keep pages, components, layouts, and composables organized.
- Prefer simple and readable code.
- Avoid unnecessary dependencies.
- Do not introduce Pinia unless the project genuinely needs it.
- Use Nuxt's built-in state management where appropriate.
- Avoid duplicated API request logic.
- Handle loading, empty, and error states.
- Use semantic HTML elements.
- Follow accessibility best practices.

Suggested frontend structure:

```text
ropopa-nuxt-frontend/
├── app/
│   ├── assets/
│   ├── components/
│   ├── composables/
│   ├── layouts/
│   ├── pages/
│   └── app.vue
├── public/
├── server/
│   └── api/
├── nuxt.config.ts
└── package.json
```

Adapt this structure to the existing Nuxt project instead of recreating files unnecessarily.

## 6. API Communication

The frontend communicates with Frappe exclusively through APIs.

Rules:

- Centralize API communication logic.
- Avoid duplicating API URLs across components.
- Handle API errors consistently.
- Do not expose private credentials in frontend code.
- Use server-side communication when sensitive credentials or operations are involved.
- Return predictable response structures.
- Validate API responses before using critical data.

Example API endpoint:

```text
GET /api/method/ropopa.api.products.get_products
```

Example frontend request:

```javascript
const products = await $fetch("/api/frappe/...");
```

The actual endpoint and response structure must match the backend implementation.

## 7. Design and UI/UX Guidelines

The website must have a modern, premium, clean, and professional visual identity.

Design principles:

- Consistent spacing and typography.
- Clear visual hierarchy.
- Professional color palette.
- Responsive layouts.
- Smooth and meaningful interactions.
- Consistent buttons, forms, cards, and navigation.
- Avoid unnecessary visual complexity.
- Prioritize readability and usability.

### Language and Direction

- The website interface must be Persian.
- Use RTL layout throughout the website.
- Ensure Persian typography is readable and consistent.
- Handle English technical terms, numbers, and URLs correctly inside RTL layouts.

### Responsive Design

Every page must work properly on:

- Desktop
- Tablet
- Mobile

Do not simply scale down the desktop design. Adapt layouts and interactions for smaller screens.

## 8. Images and Media

- Use external CDN image URLs where appropriate.
- Store external image URLs in the backend.
- Do not require images to be copied into the frontend project.
- Use optimized image formats and appropriate dimensions.
- Provide meaningful alternative text.
- Avoid broken image links.
- Use appropriate placeholders when images are unavailable.

Do not create a local archive of the original website's HTML or JSON files inside the frontend project.

## 9. SEO and Performance

SEO requirements:

- Set appropriate page titles and descriptions.
- Use canonical URLs where necessary.
- Generate sitemap.xml.
- Configure robots.txt.
- Use semantic HTML.
- Add Open Graph metadata.
- Support server-side rendering where appropriate.

Performance requirements:

- Optimize image delivery.
- Avoid unnecessary JavaScript.
- Reduce duplicated API requests.
- Use lazy loading for appropriate images.
- Avoid unnecessary dependencies.
- Keep page rendering efficient.

## 10. Security

- Never expose private API credentials.
- Validate user input on the backend.
- Apply appropriate permissions to backend resources.
- Protect public forms against abuse.
- Do not trust client-side validation alone.
- Handle authentication and authorization securely.
- Avoid exposing internal error details to website visitors.

## 11. Code Quality and Project Workflow

Before modifying any file:

1. Inspect the existing project structure.
2. Read the relevant existing files.
3. Understand how the current implementation works.
4. Identify the smallest appropriate change.
5. Apply changes without breaking existing functionality.

Additional rules:

- Do not overwrite existing working code without inspection.
- Do not create unnecessary files.
- Do not duplicate existing functionality.
- Keep code readable and maintainable.
- Use consistent naming conventions.
- Explain important architectural decisions.
- Test changes after implementation.
- Do not claim that a feature works without verifying it.

When implementing a feature, follow this sequence:

1. Identify the required functionality.
2. Define the necessary backend data structure.
3. Implement the backend API.
4. Test the API.
5. Implement the frontend interface.
6. Connect the frontend to the API.
7. Test the complete functionality.
8. Check responsive behavior.

## 12. Completion Criteria

A feature is considered complete only when:

- Its backend functionality works correctly.
- Its frontend implementation is complete.
- API communication works correctly.
- Loading and error states are handled.
- Permissions and validation are implemented.
- Responsive behavior has been checked.
- No important existing functionality has been broken.

## 13. General Rules

- Follow this document as the main project guideline.
- Preserve original business information and content.
- Do not invent website content or business details.
- Prefer simple solutions over unnecessary complexity.
- Keep backend and frontend responsibilities separate.
- Prioritize maintainability, security, performance, and user experience.
- When a requirement is unclear, inspect the existing project and available source material before making assumptions.
