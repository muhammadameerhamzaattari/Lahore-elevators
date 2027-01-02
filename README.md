# Lahore Elevators Website + Admin Panel (Next.js, MongoDB, Cloudinary, Framer Motion)

## 1. Start
1. Install Node.js LTS (18.18 or newer): https://nodejs.org
2. Open this folder in VS Code, open the terminal, run `npm install`
3. Copy `.env.example` to `.env.local` and fill it (steps 2 and 3 below)
4. `npm run create-admin` (creates your admin login, once)
5. Optional: `npm run seed-demo` (puts the demo services, elevators, projects and maintenance plans into your database so you can edit them)
6. `npm run dev` then open http://localhost:3000
7. Admin panel: http://localhost:3000/admin (there is no link to it on the public website; it is blocked for Google)

Without `MONGODB_URI` the public website still shows the demo content, but the contact form, reviews and admin need the database.

## 2. MongoDB Atlas
1. Create a free account and cluster at https://www.mongodb.com/atlas
2. Database Access: add a database user (username + password).
3. Network Access: add IP `0.0.0.0/0` so your website host can connect.
4. Connect > Drivers: copy the connection string, put your password in it and add a database name:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/lahore-elevators?retryWrites=true&w=majority`
5. Paste it as `MONGODB_URI` in `.env.local`.

## 3. Cloudinary (image upload in admin)
Create a free account at https://cloudinary.com and copy Cloud name, API Key and API Secret into `.env.local`. Without it you can paste image links in the admin forms.

## 4. .env.local
- `JWT_SECRET`: long random text (32+ characters). Keep it secret.
- `ADMIN_EMAIL`, `ADMIN_PASSWORD` (8+ characters), `ADMIN_NAME`: used only by `npm run create-admin`. Change the password later in Admin > Profile.
- `NEXT_PUBLIC_SITE_URL`: your real domain (needed for SEO, sitemap, canonical links).
- Phone, email, WhatsApp, address, hours: you can set them in Admin > Settings. The values in `.env.local` are only the first defaults.
- Restart `npm run dev` after editing `.env.local`.

## 5. Photos (important)
The website needs real elevator photos. See `IMAGES-GUIDE.md`: it lists every file name, size and the words to search on Unsplash, Pexels or Pixabay.
1. Save photos in the `my-photos` folder with the names from the guide (or save any photos and run `npm run name-photos -- my-photos` to name them automatically).
2. Run `npm run fit-images`. It crops and resizes every photo and puts it in `public/images`.
3. Refresh the browser (Ctrl + F5).
Until photos exist, a dark placeholder picture is shown. Photos for projects you add in the admin panel are uploaded there.

## 6. What the admin can do (all with add, edit, delete)
Projects (6 gallery photos, SEO, featured, publish), Services (all 30), Elevator Solutions, Maintenance Plans, Client Reviews (approve / reject), Messages (status, search, reply on WhatsApp), Website Settings (company details, WhatsApp, cities, social links, SEO), Profile (password).

## 7. SEO included
Unique title and description on every page, canonical links, Open Graph and Twitter tags, sitemap.xml, robots.txt, JSON-LD (Organization, WebSite, LocalBusiness when an address is set, Service, FAQPage, BreadcrumbList), alt text, breadcrumbs, 404 page, Urdu text for local visitors. Service cities are "areas we serve", not branch offices.
After deploying, add the site to Google Search Console and submit `https://yourdomain.com/sitemap.xml`.

## 8. Security
Passwords hashed (bcrypt), JWT in a secure HTTP-only cookie, every admin page and API route is checked on the server, Zod validation, rate limiting on login and public forms, spam trap field.

## 9. Deploy (example: Vercel)
Push to GitHub, import on https://vercel.com, add every variable from `.env.local` in Project Settings > Environment Variables, deploy, then set `NEXT_PUBLIC_SITE_URL` to your domain and redeploy.
Production: `npm run build` then `npm run start`.
