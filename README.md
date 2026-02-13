# Multi-Language Documentation Portal (Next.js)

## Project Overview

This project is a high-performance, multi-language documentation portal built using Next.js (App Router).  
It demonstrates modern documentation architecture by combining static site performance with dynamic content updates through Incremental Static Regeneration (ISR).

The portal supports multiple languages, multiple documentation versions, client-side search, API reference rendering, and is fully containerized using Docker.

---

## Features

- Incremental Static Regeneration (ISR) with 60-second revalidation
- Internationalization (i18n) using locale-based sub-path routing
- Supported languages:
  - English (en)
  - Spanish (es)
  - French (fr)
  - German (de)
- Versioned documentation:
  - v1
  - v2
  - v3
- Markdown-based documentation content
- Sidebar navigation for documentation pages
- Table of Contents (TOC) with active section highlighting
- Client-side full-text search using FlexSearch
- Light and Dark theme toggle
- API Reference page rendered using Swagger UI
- Health check endpoint for container monitoring
- Fully containerized using Docker and Docker Compose

---

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- FlexSearch
- Swagger UI React
- Docker
- Docker Compose

---

## Project Structure

```

docs-portal/
├── _docs/                     
│   ├── en/v1/
│   ├── en/v2/
│   ├── en/v3/
│   ├── es/v1/
│   ├── fr/v1/
│   └── de/v1/
├── public/
│   └── openapi.json         
├── src/
│   ├── app/
│   │   ├── [locale]/docs/[version]/[slug]/page.tsx
│   │   ├── api/health/route.ts
│   │   └── api-reference/page.tsx
│   ├── components/
│   ├── lib/
│   └── types/
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md

```

---

## Routes

### Documentation Pages



- /en/docs/v1/introduction
- /es/docs/v1/introduction
- /fr/docs/v1/introduction
- /de/docs/v1/introduction



### API Reference



- /api-reference



### Health Check



- /api/health



---

## Incremental Static Regeneration (ISR)

- All documentation pages are statically generated
- Pages revalidate every 60 seconds
- Ensures fast performance while allowing content updates without a full rebuild

---

## Search Functionality

- Client-side full-text search implemented using FlexSearch
- Searches documentation titles and content
- Preserves the current language context
- Displays relevant results or a "No results found" message

---

## API Reference

- API documentation is rendered using Swagger UI
- OpenAPI specification is loaded from:
public/openapi.json



---

## Docker Setup

### Environment Variables

- Create a `.env` file from the example:

- cp .env.example .env



### Run with Docker Compose



- docker-compose up --build



- The application will be available at:



[http://localhost:3000](http://localhost:3000)



### Health Check

- Docker uses the following endpoint to verify container health:



[http://localhost:3000/api/health](http://localhost:3000/api/health)



---

## Local Development



- npm install
- npm run dev



Open:



[http://localhost:3000/en/docs/v1/introduction](http://localhost:3000/en/docs/v1/introduction)


---

## Build for Production



- npm run build
- npm run start



---

## Summary

This project demonstrates how to build a modern documentation portal using Next.js with:

- High performance through static generation
- Dynamic freshness using ISR
- Multi-language and multi-version support
- Search, API documentation, and containerized deployment

It is designed to reflect real-world documentation systems used in production environments.



---
