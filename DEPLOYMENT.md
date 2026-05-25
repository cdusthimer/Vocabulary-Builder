# 🚀 DEPLOYMENT GUIDE - C.O.R.E. Vocabulary Builder

## 📦 What You Have

Complete CORE Vocabulary Builder with:
- ✅ All 6 stages fully functional
- ✅ AI evaluation (Anthropic API integration)
- ✅ Serverless architecture (Vercel)
- ✅ Complete localStorage persistence
- ✅ Professional UI/UX

---

## 🎯 QUICK START (5 minutes)

### **Prerequisites**
1. Vercel account (free): https://vercel.com/signup
2. Anthropic API key: `sk-ant-api03-kkg_j7E6VPCGq4ky0dLVXg_pLOuYkQ5Lc7JbgmtRWJq8kmpOWMGI1WrH15pQ7yvAb0u8EO7xfY5hG_xp01QAA`

---

## 📋 STEP-BY-STEP DEPLOYMENT

### **OPTION A: Deploy via Web Interface (EASIEST)**

1. **Go to Vercel**
   - Visit: https://vercel.com
   - Click "Login" or "Sign Up"

2. **Create New Project**
   - Click "Add New..." → "Project"
   - Click "Browse All Templates"
   - Scroll down and click "Deploy" without template

3. **Upload Your Files**
   - Drag the entire `core-vocab-builder` folder
   - OR click "Browse" and select the folder
   - Vercel will automatically detect the structure

4. **Configure Project**
   - Project Name: `core-vocab-builder` (or your choice)
   - Framework Preset: "Other" (leave default)
   - Root Directory: `./` (leave default)
   - Click "Deploy"

5. **Add Environment Variable**
   - While deploying or after deployment
   - Go to Project Settings → Environment Variables
   - Add new variable:
     - **Name**: `ANTHROPIC_API_KEY`
     - **Value**: `sk-ant-api03-kkg_j7E6VPCGq4ky0dLVXg_pLOuYkQ5Lc7JbgmtRWJq8kmpOWMGI1WrH15pQ7yvAb0u8EO7xfY5hG_xp01QAA`
     - **Environments**: Check all (Production, Preview, Development)
   - Click "Save"

6. **Redeploy (if needed)**
   - If you added the env variable after deployment
   - Go to Deployments tab
   - Click "..." on latest deployment
   - Click "Redeploy"

7. **Test Your App!**
   - Click "Visit" to open your deployed app
   - URL will be: `https://core-vocab-builder-xxx.vercel.app`

---

### **OPTION B: Deploy via CLI (For developers)**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Navigate to Project**
   ```bash
   cd core-vocab-builder
   ```

4. **Deploy**
   ```bash
   vercel
   ```
   
   Answer prompts:
   - "Set up and deploy?" → `y`
   - "Which scope?" → Press Enter (use default)
   - "Link to existing project?" → `n`
   - "What's your project's name?" → `core-vocab-builder`
   - "In which directory is your code located?" → Press Enter (current directory)
   - "Want to override the settings?" → `n`

5. **Add Environment Variable**
   ```bash
   vercel env add ANTHROPIC_API_KEY
   ```
   
   When prompted:
   - Value: `sk-ant-api03-kkg_j7E6VPCGq4ky0dLVXg_pLOuYkQ5Lc7JbgmtRWJq8kmpOWMGI1WrH15pQ7yvAb0u8EO7xfY5hG_xp01QAA`
   - Environments: Select all (Production, Preview, Development)

6. **Deploy to Production**
   ```bash
   vercel --prod
   ```

---

## 🧪 TESTING YOUR DEPLOYMENT

### **Test Checklist:**

1. **Landing Page**
   - [ ] Page loads correctly
   - [ ] Can select preset vocabulary
   - [ ] Can create custom 15-word vocabulary
   - [ ] "Begin Your Journey" button works

2. **Stage 1 (No AI - should work immediately)**
   - [ ] Level 1 loads questions
   - [ ] Can select verbs
   - [ ] Feedback shows correctly
   - [ ] Progress to Level 2 works
   - [ ] Level 2 multiple selection works

3. **Stage 2 (AI Required - tests serverless function)**
   - [ ] AI generates subject-object pairs
   - [ ] Can type verb
   - [ ] Shows "Evaluating..." message
   - [ ] Returns GREEN/YELLOW/RED classification
   - [ ] Feedback displays correctly

4. **Transition Module**
   - [ ] C.O.R.E. framework displays
   - [ ] Quiz works
   - [ ] Can proceed to Stage 3

5. **Stage 3 (AI C.O.R.E. Evaluation)**
   - [ ] Dropdowns populated with vocabulary
   - [ ] Can create SVO
   - [ ] Shows "Evaluating..." message
   - [ ] Returns all 4 C.O.R.E. scores
   - [ ] Click SVO to see detailed feedback
   - [ ] Can create minimum 5 SVOs

6. **Stage 4 (Revision)**
   - [ ] Shows Stage 3 SVOs
   - [ ] Can select SVO to revise
   - [ ] Can create improved version
   - [ ] Shows comparison with improvement delta
   - [ ] Can complete minimum 3 revisions

---

## 🔧 TROUBLESHOOTING

### **Problem: "Failed to fetch" or API errors**

**Cause:** Environment variable not set or incorrect

**Solution:**
1. Go to Vercel Dashboard → Your Project
2. Click "Settings" → "Environment Variables"
3. Verify `ANTHROPIC_API_KEY` exists and is correct
4. If missing or wrong, add/update it
5. Redeploy: Deployments → Latest → "..." → "Redeploy"

---

### **Problem: Stage 2+ don't load (AI stages fail)**

**Cause:** Serverless function not working

**Solution:**
1. Check browser console (F12) for errors
2. Verify `/api/anthropic-proxy` is accessible
3. Check Vercel function logs:
   - Dashboard → Your Project → Functions
   - Click on `anthropic-proxy`
   - View logs for errors

---

### **Problem: "Unexpected token" or JSON parsing errors**

**Cause:** AI response format issue

**Solution:**
- This is usually temporary
- Try the action again
- If persistent, check Vercel function logs
- May need to adjust prompt or parsing logic

---

### **Problem: Slow AI responses**

**Cause:** Normal - AI evaluation takes 2-5 seconds

**Expected behavior:**
- Stage 2: 2-3 seconds per evaluation
- Stage 3: 3-5 seconds per C.O.R.E. evaluation
- Stage 4: 3-5 seconds per revision evaluation

**Not a bug** - this is how long AI processing takes!

---

## 📊 COST ESTIMATE

**Per Student (Complete Journey):**
- Stage 1: $0 (no AI)
- Stage 2: 10 evaluations × $0.003 = $0.03
- Transition: $0 (no AI)
- Stage 3: 5-12 evaluations × $0.003 = $0.015-0.036
- Stage 4: 3-5 evaluations × $0.003 = $0.009-0.015

**Total: ~$0.05-0.08 per student**

**At Scale:**
- 10 students: $0.50-0.80
- 100 students: $5-8
- 1,000 students: $50-80

Very affordable for educational use!

---

## 🔄 UPDATING YOUR APP

**When you make changes to the code:**

### **Via Web:**
1. Go to Vercel Dashboard
2. Click your project
3. Click "Deployments" tab
4. Drag updated files OR connect to Git

### **Via CLI:**
```bash
cd core-vocab-builder
vercel --prod
```

**Vercel automatically:**
- Detects changes
- Rebuilds the app
- Deploys new version
- Updates the URL (same URL, new deployment)

---

## 📱 SHARING YOUR APP

**Your app URL will be:**
```
https://core-vocab-builder-[random].vercel.app
```

**To customize URL:**
1. Vercel Dashboard → Your Project
2. Settings → Domains
3. Add custom domain (requires domain ownership)

**For beta testing:**
- Just share the `.vercel.app` URL
- Works perfectly for testing
- Free tier is fine

---

## 🎯 NEXT STEPS FOR RUMPLE INTEGRATION

**Once pedagogy is validated:**

1. **Gather Feedback**
   - How many students completed all stages?
   - Where do they drop off?
   - What scores are typical?
   - User testimonials

2. **Prepare for Integration**
   - Document Rumple's architecture
   - Map Rumple's auth system
   - Plan database schema for Supabase
   - Design user dashboard

3. **Migration Plan**
   - Keep this version live for reference
   - Build new version within Rumple
   - Migrate localStorage → Supabase
   - Add user authentication
   - Integrate with Rumple's UI

---

## ✅ YOU'RE READY!

**Everything is set up for:**
- ✅ Immediate deployment
- ✅ Beta testing with real users
- ✅ Gathering pedagogical feedback
- ✅ Future Rumple integration

**Deploy now and start testing!** 🚀

---

## 📞 SUPPORT

**If you encounter issues:**
1. Check browser console (F12) for errors
2. Check Vercel function logs
3. Verify environment variables
4. Try redeploying

**Common solutions fix 90% of issues:**
- Redeploy after adding env variable
- Hard refresh browser (Cmd+Shift+R)
- Clear localStorage: `localStorage.clear()`

Good luck with your deployment! 🎉
