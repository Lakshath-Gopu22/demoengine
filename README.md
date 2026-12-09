# Levira Technologies — Multi-Niche Client Demo Engine

Mobile-first React + Vite + Tailwind CSS website preview engine for generating instant custom client previews via URL query parameters and niche-specific routes.

## Hosted Niche Demo URLs (GitHub Pages)

- **Bridal / Salon:** `/bridal/` (or `?niche=bridal`)
- **Dental / Clinic:** `/dental/` (or `?niche=dental`)
- **Interiors / Studio:** `/interiors/` (or `?niche=interiors`)

## Dynamic Query Parameters

Override any demo link on the fly:

- `name` — Client business name (e.g. `RATNAS Bridal Collections`)
- `city` — Client city (e.g. `Tiruchirappalli`)
- `niche` — `bridal` / `salon`, `dental` / `clinic`, or `interiors` / `studio`
- `phone` — Agency WhatsApp number with country code (e.g. `919876543210`)

Example:
```text
?name=Apollo%20Smile%20Care&city=Coimbatore&niche=dental&phone=919876543210
```

## Local Development

```bash
npm install
npm run dev
npm run build
```
