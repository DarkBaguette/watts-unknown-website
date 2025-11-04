# Watts Unknown - Landing Page

A sleek, cinematic landing page for the Watts Unknown podcast exploring innovating entrepreneurs that power our world.

## 🌟 Features

- **Fully Bilingual**: Toggle between English and French
- **Interactive Maps**: 
  - Visited locations with company pins
  - Future sailing route from Netherlands to Mediterranean
- **Responsive Design**: Works on all devices
- **Animated Canvas**: Dynamic particle effects and energy flows
- **Social Integration**: Links to Spotify, YouTube, Instagram, LinkedIn
- **RSS Feed Support**: Automatically updates with new episodes
- **Stats Counter**: Animated statistics display
- **Patreon & Guest Sections**: Support and collaboration opportunities

## 🎨 Design

- **Color Palette**:
  - Teal Green: `#1A9980`
  - White: `#FFFFFF`
  - Black: `#000000`
- **Typography**: Inter font family
- **Style**: Dark theme with glowing teal accents

## 📂 File Structure

```
watts-unknown-website/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # JavaScript for interactivity
├── assets/
│   ├── logo.png        # Main logo
│   └── favicon.png     # Browser favicon
└── README.md           # This file
```

## 🚀 Getting Started

### Option 1: Open Locally
Simply open `index.html` in your web browser.

### Option 2: Local Server
For better performance with maps:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server
```

Then visit `http://localhost:8000`

## 🗺️ Updating the Maps

### Adding/Removing Visited Locations

Edit `script.js`, find the `visitedLocations` array (around line 93):

```javascript
const visitedLocations = [
    {
        name: 'Brussels, Belgium',
        coords: [50.8503, 4.3517],
        info: '<strong>Brussels</strong><br>Starting point of the journey',
        companies: []  // Add company links here
    },
    // Add more locations...
];
```

### Adding Companies to Visited Locations

Add company information to the `companies` array:

```javascript
{
    name: 'Brussels, Belgium',
    coords: [50.8503, 4.3517],
    info: '<strong>Brussels</strong><br>Companies visited:<br><a href="https://company1.com" target="_blank">Company 1</a><br><a href="https://company2.com" target="_blank">Company 2</a>',
    companies: ['Company 1', 'Company 2']
}
```

### Modifying the Future Route

Edit the `futureRoute` array in `script.js` (around line 117):

```javascript
const futureRoute = [
    { 
        name: 'New City, Country', 
        coords: [latitude, longitude], 
        info: '<strong>New City</strong><br>Description' 
    },
    // Add more stops...
];
```

**Note**: The route line is automatically drawn between consecutive points in the array.

## 📻 RSS Feed Integration

Update the RSS feed link in `index.html` (around line 197):

```html
<a href="YOUR_RSS_FEED_URL" class="rss-link" target="_blank">
```

To get your RSS feed URL:
1. Go to your podcast hosting platform (Spotify, Anchor, etc.)
2. Find the RSS feed section
3. Copy the full RSS feed URL
4. Replace `YOUR_RSS_FEED_ID` in the HTML

## 📊 Updating Statistics

Edit the stats in `index.html` (around line 35):

```html
<div class="stat-number">4</div> <!-- Change this number -->
<div class="stat-label" data-en="Countries Explored" data-fr="Pays Explorés">Countries Explored</div>
```

## 🎙️ Adding New Episodes

Edit the episodes section in `index.html` (around line 156):

```html
<div class="episode-card">
    <div class="episode-image">
        <div class="episode-number">05</div>
    </div>
    <div class="episode-content">
        <h3 class="episode-title" data-en="Episode 5" data-fr="Épisode 5">Episode 5</h3>
        <p class="episode-description" data-en="English description" data-fr="French description">
            English description
        </p>
        <a href="EPISODE_LINK" class="btn btn-small" target="_blank">
            <span data-en="Listen Now" data-fr="Écouter">Listen Now</span>
        </a>
    </div>
</div>
```

## 🌐 Adding Translations

All translatable text uses the `data-en` and `data-fr` attributes:

```html
<p data-en="English text" data-fr="French text">English text</p>
```

The language toggle button automatically switches between languages.

## 🎨 Customizing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --teal: #1A9980;
    --white: #FFFFFF;
    --black: #000000;
    --dark-gray: #0a0a0a;
    --teal-glow: rgba(26, 153, 128, 0.3);
}
```

## 📱 Social Links

Update social media links in `index.html` (around line 320):

- Spotify: Already configured
- YouTube: Already configured
- Instagram: Already configured
- LinkedIn: Already configured

## 🎯 Patreon Integration

Update the Patreon link in `index.html` (around line 276):

```html
<a href="https://www.patreon.com/wattsunknown" class="btn btn-primary" target="_blank">
```

## 📧 Newsletter Form

The newsletter form currently shows an alert. To integrate with a real service:

1. Sign up for a service (Mailchimp, ConvertKit, etc.)
2. Get your form action URL
3. Update the form in `script.js` (around line 273)

## 🖼️ Adding Custom Images

Replace the placeholder sections:

1. **About Section Image**: Replace the `.image-placeholder` in `index.html` with:
   ```html
   <img src="assets/your-image.jpg" alt="Description">
   ```

2. **Episode Images**: Add custom images to episode cards:
   ```html
   <div class="episode-image" style="background-image: url('assets/episode1.jpg')">
   ```

## 🚢 Journey Tracking

**Current Stats** (update these in HTML):
- Countries Explored: 4
- Episodes Published: 4
- Interviews Recorded: 10

**Visited Locations**:
1. Brussels, Belgium
2. Lyon, France
3. Bilbao, Spain
4. Porto, Portugal
5. Vigo, Spain

**Future Route**: 35 locations from Netherlands to Lebanon

## 🔧 Technical Details

### Dependencies
- Leaflet.js 1.9.4 (for maps)
- Google Fonts - Inter

### Browser Compatibility
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile responsive

### Performance
- Canvas animations use `requestAnimationFrame`
- Lazy loading for map tiles
- Optimized for smooth scrolling

## 📝 TODO for Production

- [ ] Set up actual RSS feed URL
- [ ] Configure newsletter integration (Mailchimp, etc.)
- [ ] Add real episode cover art images
- [ ] Add photos from travels
- [ ] Set up analytics (Google Analytics, Plausible, etc.)
- [ ] Configure domain and hosting
- [ ] Add structured data for SEO
- [ ] Set up OG tags for social sharing

## 🌍 Deployment

### GitHub Pages
1. Create a GitHub repository
2. Push the files
3. Enable GitHub Pages in settings

### Netlify
1. Drag and drop the folder to Netlify
2. Configure custom domain

### Traditional Hosting
1. Upload all files via FTP
2. Ensure server serves index.html

## 🆘 Support

For questions about the website:
- Check `script.js` for map and interaction code
- Check `styles.css` for styling
- Check `index.html` for content structure

## 📄 License

© 2025 Watts Unknown. All rights reserved.

---

Built with ❤️ for the Watts Unknown podcast expedition.


