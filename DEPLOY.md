# 🚀 Pragya Singh — Portfolio Deployment Guide
> From zero to live at `pragya.in` — estimated time: 30 minutes

---

## 📁 FOLDER STRUCTURE
Your project should look exactly like this:

```
pragya-portfolio/
├── app/
│   ├── layout.jsx       ✅ (included)
│   └── page.jsx         ✅ (included)
├── .gitignore           ✅ (included)
├── next.config.mjs      ✅ (included)
├── package.json         ✅ (included)
└── DEPLOY.md            ✅ this file
```

---

## STEP 1 — SET UP PROJECT LOCALLY

Open your terminal and run these commands one by one:

```bash
# 1. Move into the project folder you downloaded
cd pragya-portfolio

# 2. Install dependencies
npm install

# 3. Run dev server to preview locally
npm run dev
```

Then open http://localhost:3000 in your browser.
Your portfolio should be fully visible. ✅

---

## STEP 2 — PUSH TO GITHUB

```bash
# 1. Initialize git (inside pragya-portfolio folder)
git init

# 2. Add all files
git add .

# 3. First commit
git commit -m "initial portfolio commit"

# 4. Go to github.com → New Repository
#    Name it: pragya-portfolio
#    Set it to: Public
#    Do NOT initialize with README

# 5. Connect and push (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/pragya-portfolio.git
git branch -M main
git push -u origin main
```

---

## STEP 3 — DEPLOY TO VERCEL (Free)

1. Go to → https://vercel.com
2. Click **"Sign Up"** → choose **"Continue with GitHub"**
3. Click **"Add New Project"**
4. Import your `pragya-portfolio` repository
5. Vercel auto-detects Next.js — leave all settings as default
6. Click **"Deploy"**

⏱️ Takes ~60 seconds. You'll get a free URL like:
`pragya-portfolio.vercel.app` ✅

Every time you push to GitHub → Vercel auto-redeploys. 🔁

---

## STEP 4 — BUY YOUR DOMAIN (pragya.in)

### 🏆 RECOMMENDED: Namecheap
→ https://www.namecheap.com

**Why Namecheap over GoDaddy?**
| Feature         | Namecheap     | GoDaddy       |
|-----------------|---------------|---------------|
| .in price/year  | ~₹500–650     | ~₹700–900     |
| Renewal price   | Same as promo | Jumps up      |
| Free WhoisGuard | ✅ Yes         | ❌ No (paid)  |
| UI              | Clean, simple | Pushy upsells |

**Steps on Namecheap:**
1. Go to namecheap.com
2. Search: `pragya.in`
3. Add to cart → Checkout
4. Create account → Pay (~₹500–650/year)
5. No need to buy any extras (hosting, SSL, etc.) — Vercel handles all of that free

---

## STEP 5 — CONNECT DOMAIN TO VERCEL

### In Vercel:
1. Go to your project dashboard
2. Click **Settings → Domains**
3. Type `pragya.in` → click **Add**
4. Vercel will show you DNS records to add

### In Namecheap:
1. Go to **Dashboard → Manage** next to pragya.in
2. Click **Advanced DNS**
3. Delete any existing A records
4. Add these records from Vercel:

| Type  | Host | Value                | TTL       |
|-------|------|----------------------|-----------|
| A     | @    | 76.76.21.21          | Automatic |
| CNAME | www  | cname.vercel-dns.com | Automatic |

5. Save changes

⏱️ DNS propagates in 5–30 minutes. After that:
- `pragya.in` → your portfolio ✅
- `www.pragya.in` → redirects automatically ✅
- HTTPS/SSL → enabled automatically by Vercel ✅

---

## STEP 6 — UPDATE FOOTER DOMAIN (optional)

Once your domain is live, open `app/page.jsx` and find this line near the bottom:

```
pragya.in · built by Pragya Singh · 2025
```

It's already set correctly! No changes needed. ✅

---

## 🎯 TOTAL COST SUMMARY

| Item              | Cost         |
|-------------------|--------------|
| Next.js framework | Free         |
| GitHub hosting    | Free         |
| Vercel deployment | Free         |
| SSL certificate   | Free (Vercel)|
| `pragya.in` domain| ~₹500–650/yr |
| **TOTAL**         | **~₹500–650/year** |

---

## ✅ FINAL CHECKLIST

- [ ] `npm install` ran successfully
- [ ] `npm run dev` shows portfolio at localhost:3000
- [ ] Pushed to GitHub
- [ ] Deployed on Vercel — got `.vercel.app` URL
- [ ] Bought `pragya.in` on Namecheap
- [ ] Added DNS records in Namecheap
- [ ] `pragya.in` loads your portfolio
- [ ] HTTPS lock icon shows in browser

---

## 🔧 FUTURE UPDATES

To update your portfolio after deployment:
```bash
# Make your changes in page.jsx, then:
git add .
git commit -m "update: added new project"
git push
```
Vercel automatically redeploys in ~30 seconds. 🔁

---

*Built with Next.js 14 · Deployed on Vercel · Domain on Namecheap*
