# Levira Technologies — Multi-Niche Client Demo Engine

Mobile-first React + Vite + Tailwind CSS website preview engine for generating instant custom client previews via URL query parameters and niche-specific routes.

## Hosted Niche Demo URLs

- **Luxury Salon & Spa:** `/salon/` (or `?niche=salon`)
- **Bridal Collections:** `/bridal/` (or `?niche=bridal`)
- **Dental & Clinic:** `/dental/` (or `?niche=dental`)
- **Interiors & Studio:** `/interiors/` (or `?niche=interiors`)

## Dynamic Query Parameters

Override any demo link on the fly:

- `name` — Client business name (e.g. `AURELIA Hair & Skin Lounge`)
- `city` — Client city (e.g. `Tiruchirappalli`)
- `niche` — `salon`, `bridal`, `dental` / `clinic`, or `interiors` / `studio`
- `phone` — WhatsApp number with country code (e.g. `919876543210`)

Example:
```text
/salon/?name=Toni%20Atelier&city=Chennai&phone=919876543210
```

## Local Development

```bash
npm install
npm run dev
npm run build
```
