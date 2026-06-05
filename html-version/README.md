# Pick My Trips - Plain HTML/CSS/JavaScript Version

## 📁 File Structure
```
html-version/
├── index.html          (Home page)
├── himachal.html       (Himachal packages)
├── contact.html        (Contact form)
├── css/
│   ├── style.css       (Main styles)
│   ├── packages.css    (Package card styles)
│   └── contact.css     (Contact form styles)
└── js/
    ├── main.js         (Core functionality)
    ├── packages.js     (Package loading)
    └── contact.js      (Contact form handler)
```

## 🚀 How to Use

### Option 1: Open Locally
Simply open `index.html` in your browser:
- Double click `index.html`
- Or right-click → Open with → Chrome/Firefox

### Option 2: Serve with Python
```bash
cd /app/html-version
python3 -m http.server 8080
# Visit: http://localhost:8080
```

### Option 3: Deploy to Any Hosting
Upload all files to:
- GitHub Pages
- Netlify
- Vercel  
- Any web hosting service

## ✨ Features

✅ **Pure HTML/CSS/JS** - No build process required
✅ **Fully Responsive** - Works on mobile, tablet, desktop
✅ **API Integration** - Connects to your backend
✅ **Package Cards** - Beautiful design with images
✅ **Contact Form** - Functional inquiry submission
✅ **Fast Loading** - Optimized static files
✅ **SEO Friendly** - Clean HTML structure

## 📝 Pages Created

1. **index.html** - Home with hero, destinations, features
2. **himachal.html** - Himachal packages page
3. **contact.html** - Contact form with info
4. **More pages** - Create leh.html, kashmir.html, goa.html similarly

## 🎨 Customization

### Colors (in style.css):
- Primary Blue: #0F4C81
- Gold: #F4B400
- Text: #334155

### Images:
Replace image URLs in HTML files with your own

### API:
Update API_BASE in js/main.js to your backend URL
