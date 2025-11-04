# Quick Guide - Common Updates

## 🔗 RSS Feed Link

✅ **Already configured!** Your RSS feed is connected:
- URL: `https://anchor.fm/s/109f8b308/podcast/rss`

This means your podcast episodes will be accessible via RSS readers and the website automatically links to your feed.

## 🗺️ How to Change the Maps

### Adding Companies to Visited Locations

1. Open `script.js`
2. Find the `visitedLocations` array (line ~93)
3. Update the `info` field with company links:

```javascript
{
    name: 'Brussels, Belgium',
    coords: [50.8503, 4.3517],
    info: '<strong>Brussels</strong><br>Exploring innovation<br><br><strong>Companies:</strong><br>• <a href="https://company1.com" target="_blank" style="color: #1A9980;">Company Name 1</a><br>• <a href="https://company2.com" target="_blank" style="color: #1A9980;">Company Name 2</a>'
}
```

### Updating the Future Route

1. Open `script.js`
2. Find the `futureRoute` array (line ~117)
3. The route is already complete with all locations you specified
4. To modify a location:

```javascript
{ 
    name: 'Barcelona, Spain', 
    coords: [41.3851, 2.1734], 
    info: '<strong>Barcelona</strong><br>Your custom description' 
}
```

5. To add a new location, insert it at the desired position in the array
6. To remove a location, delete its entry

**The route line automatically connects all points in order!**

## 📊 Updating Statistics

Open `index.html` and find the Stats Bar section (line ~35):

```html
<div class="stat">
    <div class="stat-number">4</div>  <!-- Change this -->
    <div class="stat-label" data-en="Countries Explored" data-fr="Pays Explorés">Countries Explored</div>
</div>
```

Current stats to update:
- **Countries Explored**: 4 → Update as you visit new countries
- **Episodes Published**: 4 → Update when you publish new episodes
- **Interviews Recorded**: 10 → Update when you record new interviews

## 🎙️ Adding New Episodes

1. Open `index.html`
2. Find the Episodes section (line ~156)
3. Copy an existing episode card and modify:

```html
<div class="episode-card">
    <div class="episode-image">
        <div class="episode-number">05</div>  <!-- Change number -->
    </div>
    <div class="episode-content">
        <h3 class="episode-title" data-en="Episode 5: Title" data-fr="Épisode 5: Titre">Episode 5: Title</h3>
        <p class="episode-description" data-en="English description here" data-fr="Description française ici">
            English description here
        </p>
        <a href="https://open.spotify.com/episode/YOUR_EPISODE_ID" class="btn btn-small" target="_blank">
            <span data-en="Listen Now" data-fr="Écouter">Listen Now</span>
        </a>
    </div>
</div>
```

## 💰 Patreon Setup

1. Create your Patreon page at https://www.patreon.com
2. Open `index.html`
3. Find line 276 (Support Section)
4. Update the link:
   ```html
   <a href="https://www.patreon.com/YOUR_USERNAME" class="btn btn-primary" target="_blank">
   ```

## 📍 Where You'll Be (Guest Feature)

The "Be a Guest" section automatically links to the Future Route map where people can see your upcoming locations. 

To highlight specific dates:
1. Open `script.js`
2. Update the location info to include dates:

```javascript
{ 
    name: 'Barcelona, Spain', 
    coords: [41.3851, 2.1734], 
    info: '<strong>Barcelona</strong><br>📅 Expected: June 2025<br>Recording opportunities available!' 
}
```

## 🌐 Language Support

All text uses bilingual attributes. To add/edit translations:

```html
<p data-en="English text here" data-fr="Texte français ici">
    English text here
</p>
```

The language toggle button (top right) switches everything automatically.

## 🎨 Adding Your Own Images

Replace the placeholder sections:

### About Section Image
```html
<!-- Find this in index.html around line 124 -->
<div class="about-image">
    <img src="assets/sailing-photo.jpg" alt="Sailing journey" style="width: 100%; height: 100%; object-fit: cover; border-radius: 20px;">
</div>
```

### Episode Cover Art
```html
<div class="episode-image" style="background-image: url('assets/episode1-cover.jpg'); background-size: cover; background-position: center;">
    <div class="episode-number">01</div>
</div>
```

## 🚀 Testing Locally

Open `index.html` in your browser to test changes immediately!

For better map performance, run a local server:
```bash
# Using Python
python -m http.server 8000

# Then visit: http://localhost:8000
```

## 📝 Getting Coordinates for New Locations

1. Go to Google Maps
2. Right-click on the location
3. Click the coordinates (they'll copy automatically)
4. Format: `[latitude, longitude]`
5. Example: `[41.3851, 2.1734]`

## ⚠️ Common Issues

**Maps not showing?**
- Check your internet connection (Leaflet loads tiles online)
- Make sure you're viewing via HTTP (not file://)

**Language toggle not working?**
- Ensure all text has both `data-en` and `data-fr` attributes

**Route line not updating?**
- The route connects points in array order
- Make sure coordinates are correct: [latitude, longitude]

---

**Quick tip**: Save the file, refresh your browser, and changes appear instantly! 🎉


