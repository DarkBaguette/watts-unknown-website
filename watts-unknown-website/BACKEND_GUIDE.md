# Backend System for Managing Interviews

## 🎯 Three Ways to Add New Interviews

### ⭐ **Method 1: Simple Admin Form (EASIEST!)**

I've created a super simple admin page where you can add interviews without touching any code!

**How to use it:**

1. **Open the admin page:**
   - Go to: `/Volumes/T7/2025/watts-unknown-website/admin.html`
   - Or visit: `http://localhost:8000/admin.html` (if running local server)

2. **Fill in the form:**
   - Guest name, company, title
   - Episode number and date
   - Description of the conversation
   - YouTube embed URL
   - Topics (click "Add" for each one)
   - Company website (optional)

3. **Click "Generate Interview Code"**
   - The system creates the proper JSON code for you

4. **Copy and paste:**
   - Click "Copy to Clipboard"
   - Open `data/interviews.json`
   - Add a comma after the last interview
   - Paste the new code before the closing `]`
   - Save the file

5. **Refresh your website** - Done! ✨

---

### 📝 **Method 2: Edit JSON Directly**

If you're comfortable with text editors:

1. Open `/Volumes/T7/2025/watts-unknown-website/data/interviews.json`
2. Add your interview using this template:

```json
{
  "id": 4,
  "name": "Guest Name",
  "company": "Company Name",
  "title": "Job Title",
  "episode": "Episode 5",
  "date": "November 15, 2025",
  "location": "City, Country",
  "description": "Your description here...",
  "videoUrl": "https://www.youtube.com/embed/VIDEO_ID",
  "topics": ["Topic 1", "Topic 2"],
  "companyUrl": "https://website.com",
  "thumbnail": ""
}
```

3. Save and refresh!

See `HOW_TO_ADD_INTERVIEWS.md` for detailed instructions.

---

### 🚀 **Method 3: Advanced CMS Integration** (Future)

For a more professional setup, I can integrate:

#### **Option A: Netlify CMS** (Recommended)
- Visual editor in your browser
- No coding needed
- Free forever
- Automatic deployment

#### **Option B: Sanity.io**
- Professional headless CMS
- Real-time collaboration
- Rich media handling
- Free tier available

#### **Option C: Airtable + Automation**
- Manage interviews in a spreadsheet
- Automatic sync to website
- Super easy to use
- Free tier available

**Want me to set one of these up? Just ask!**

---

## 📹 Getting Your YouTube Embed URL

### Quick Method:

1. Go to your video on YouTube
2. Click **"Share"**
3. Click **"Embed"**
4. Copy the URL from the `src=` part
5. Example: `https://www.youtube.com/embed/dQw4w9WgXcQ`

### Converting from Watch URL:

If your URL looks like:
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

Change it to:
```
https://www.youtube.com/embed/dQw4w9WgXcQ
```

Just replace `/watch?v=` with `/embed/`

---

## 🖼️ Adding Video Thumbnails (Optional)

If you want custom thumbnails instead of YouTube's:

1. Save your thumbnail image (JPG or PNG)
2. Place it in: `/Volumes/T7/2025/watts-unknown-website/assets/interviews/`
3. Name it something like: `guest-name-thumb.jpg`
4. Reference it in the JSON:
   ```json
   "thumbnail": "assets/interviews/guest-name-thumb.jpg"
   ```

**Note:** If you don't provide a thumbnail, the YouTube embed will show automatically (which is fine!).

---

## 📊 Current Interview Structure

Your interviews are stored in: `/Volumes/T7/2025/watts-unknown-website/data/interviews.json`

**Current interviews:**
1. David Carrascosa - Saitec Offshore Technologies
2. Alejandro Márquez - Magallanes Renovables  
3. Karina Yamamoto - Gridbrid

---

## 🔧 Troubleshooting

### Interview not showing up?
1. Check that you added a comma after the previous interview
2. Make sure all quotes are in the right places
3. Verify the JSON is valid at: https://jsonlint.com
4. Hard refresh your browser (Cmd+Shift+R)

### Video not embedding?
1. Make sure you're using the `/embed/` URL format
2. Check that the video is public or unlisted (not private)
3. Verify the video ID is correct

### Topics not displaying?
1. Make sure topics are in square brackets: `["Topic 1", "Topic 2"]`
2. Each topic needs quotes around it

---

## 💡 Future Enhancements

Want to make it even easier? I can:

1. **Auto-sync with YouTube**
   - Automatically pull new videos from your channel
   - No manual entry needed

2. **Create a full CMS**
   - Upload videos directly
   - Drag-and-drop interface
   - No file editing ever

3. **Email notifications**
   - Get notified when someone wants to be a guest
   - Track where you'll be for podcast bookings

4. **Analytics dashboard**
   - See which interviews are most popular
   - Track engagement

Just let me know what you'd like! 🎯

---

## 📝 Quick Reference

**Admin Form:** `admin.html`  
**Interview Data:** `data/interviews.json`  
**Interview Page:** `interviews.html`  
**Interview Assets:** `assets/interviews/`

**Need help?** Check `HOW_TO_ADD_INTERVIEWS.md` for step-by-step instructions!




