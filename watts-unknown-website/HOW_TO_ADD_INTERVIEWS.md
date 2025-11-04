# How to Add New Interviews

## 📝 Simple Method: Edit the JSON File

The easiest way to add new interviews is to edit the `data/interviews.json` file.

### Step 1: Open the JSON file
Open `/Volumes/T7/2025/watts-unknown-website/data/interviews.json` in any text editor.

### Step 2: Add your new interview
Copy this template and add it to the array:

```json
{
  "id": 4,
  "name": "Guest Name",
  "company": "Company Name",
  "title": "Job Title (e.g., CEO, Founder)",
  "episode": "Episode 5",
  "date": "November 15, 2025",
  "location": "City, Country",
  "description": "A brief description of what you talked about in this interview. Keep it engaging and 2-3 sentences.",
  "videoUrl": "https://www.youtube.com/embed/YOUR_VIDEO_ID",
  "topics": ["Topic 1", "Topic 2", "Topic 3"],
  "companyUrl": "https://company-website.com",
  "thumbnail": "assets/interviews/thumbnail.jpg"
}
```

### Step 3: Make sure to add a comma
If you're adding to the end, add a comma after the previous interview:

```json
[
  {
    "id": 1,
    ...
  },
  {
    "id": 2,
    ...
  },
  {
    "id": 3,
    ...
  },  ← Make sure there's a comma here
  {
    "id": 4,  ← Your new interview
    ...
  }
]
```

### Step 4: Get your YouTube video ID

To embed a YouTube video:
1. Go to your video on YouTube
2. Click "Share" → "Embed"
3. Copy the URL from the iframe src
4. Example: If the embed code shows `src="https://www.youtube.com/embed/dQw4w9WgXcQ"`, 
   then your videoUrl is: `"https://www.youtube.com/embed/dQw4w9WgXcQ"`

### Step 5: Save and refresh

Save the file and refresh your browser. The new interview will appear automatically!

---

## 🎨 Optional: Add a Custom Thumbnail

1. Save your thumbnail image as `.jpg` or `.png`
2. Place it in `/watts-unknown-website/assets/interviews/`
3. Reference it in the JSON: `"thumbnail": "assets/interviews/your-image.jpg"`

Note: Thumbnails are optional. If you're using YouTube embeds, they'll show automatically.

---

## 🚀 Advanced Method: Upload Tool (Coming Soon)

For an even easier experience, you can set up one of these options:

### Option A: Simple Web Form (Recommended)
I can create a simple HTML form where you:
1. Fill in the interview details
2. Upload the video link
3. Click "Add Interview"
4. It automatically updates the JSON file

**Would you like me to create this for you?**

### Option B: Use a Headless CMS

For a more professional setup:

#### **Netlify CMS** (Free & Easy)
- Visual editor in your browser
- No coding needed to add interviews
- Automatic deployment
- Setup time: ~30 minutes

#### **Sanity.io** (Free tier available)
- Professional CMS
- Real-time collaboration
- Rich media handling
- Setup time: ~1 hour

#### **Airtable + API** (Free tier available)
- Spreadsheet-like interface
- Easy to use
- Can sync with website automatically
- Setup time: ~45 minutes

---

## 📊 Example: Complete Interview Entry

Here's a real example based on your Gridbrid interview:

```json
{
  "id": 3,
  "name": "Karina Yamamoto",
  "company": "Gridbrid",
  "title": "Co-Founder & CEO",
  "episode": "Episode 4",
  "date": "October 24, 2025",
  "location": "Spain",
  "description": "Forbes 30 Under 30 entrepreneur making complexity accessible in the energy world. Karina shares how data modeling, simulation, and collaboration are reshaping how we plan, build, and finance renewable projects.",
  "videoUrl": "https://www.youtube.com/embed/YOUR_ACTUAL_VIDEO_ID",
  "topics": ["Energy Modeling", "Clean Tech", "Software Innovation"],
  "companyUrl": "https://gridbrid.com/",
  "thumbnail": "assets/interviews/gridbrid-thumb.jpg"
}
```

---

## ⚠️ Common Mistakes to Avoid

1. **Missing comma** between interviews
2. **Forgetting quotes** around text values
3. **Using wrong video URL** (use embed URL, not watch URL)
4. **Duplicate IDs** (each interview needs a unique ID)

---

## 🔍 Quick Reference

**JSON Structure:**
- `id`: Unique number (increment by 1 for each new interview)
- `name`: Full name of the guest
- `company`: Company or organization name
- `title`: Job title
- `episode`: Episode number/name
- `date`: Interview date
- `location`: Where the interview took place
- `description`: 2-3 sentence summary
- `videoUrl`: YouTube embed URL
- `topics`: Array of 2-4 topic tags
- `companyUrl`: Website URL (optional)
- `thumbnail`: Image path (optional)

---

## 🆘 Need Help?

If you want me to:
- Create a simple upload form
- Set up a CMS system
- Automate the process
- Fix any errors

Just let me know! I can make it as simple as filling out a form. 🎯




