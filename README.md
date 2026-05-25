# 🎓 C.O.R.E. Vocabulary Builder

An AI-powered educational web application that teaches vocabulary mastery through creative expression.

---

## 🌟 What is This?

The C.O.R.E. Vocabulary Builder is a **6-stage educational journey** that helps students:
- Master 15 vocabulary words through progressive exercises
- Develop creative thinking skills
- Learn the C.O.R.E. framework (Cognitive Flexibility, Originality, Resonance, Elaboration)
- Create and refine Subject-Verb-Object (SVO) statements
- Receive AI-powered feedback on their creativity

---

## 🎯 Learning Stages

### **Stage 1: Vocabulary Familiarization** (20 questions)
- **Level 1:** Select single correct verb (10 questions)
- **Level 2:** Select multiple correct verbs (10 questions)
- **Goal:** Build basic comprehension

### **Stage 2: Building Proficiency** (40 questions across 4 levels)
- **Level 3:** Type your own verb with AI evaluation
- **Level 4:** Mixed practice with reinforcement
- **Level 5:** Predict GREEN/YELLOW/RED classification
- **Level 6:** Create dual SVOs (logical + creative)
- **Goal:** Develop classification understanding

### **Transition Module: C.O.R.E. Framework**
- Learn the 4 dimensions of creativity
- Interactive quiz
- **Goal:** Prepare for free creativity

### **Stage 3: Free Creativity** (5-12 SVOs)
- Create original SVOs using vocabulary
- Receive full C.O.R.E. scores (1-10 on each dimension)
- View detailed feedback
- **Goal:** Express creativity freely

### **Stage 4: Revision & Mastery** (3+ revisions)
- Select previous SVOs to improve
- Create enhanced versions
- See before/after comparison
- Track improvement
- **Goal:** Develop revision skills

---

## 🏗️ Technical Architecture

### **Frontend**
- Pure HTML/CSS/JavaScript (no frameworks)
- Single-page application
- localStorage for data persistence
- Responsive design

### **Backend**
- Vercel serverless functions
- Anthropic Claude API for AI evaluation
- No database (Phase 1 - testing only)

### **AI Integration Points**
1. **Stage 2:** Generate subject-object pairs + evaluate SVOs
2. **Stage 3:** Full C.O.R.E. evaluation (4 dimensions)
3. **Stage 4:** Revision evaluation + comparison

---

## 📊 Cost Analysis

**Per Student Journey:**
- ~50-60 AI API calls
- **$0.05-0.08 per student**

**Scaling:**
- 100 students: $5-8
- 1,000 students: $50-80

Extremely affordable for educational use!

---

## 🚀 Quick Start

### **1. Deploy to Vercel**
See [DEPLOYMENT.md](DEPLOYMENT.md) for complete instructions.

**TL;DR:**
1. Create free Vercel account
2. Upload this folder
3. Add `ANTHROPIC_API_KEY` environment variable
4. Deploy!

### **2. Test Locally (Optional)**
```bash
# Install Vercel CLI
npm install -g vercel

# Run dev server
cd core-vocab-builder
vercel dev
```

Open: http://localhost:3000

---

## 📁 Project Structure

```
core-vocab-builder/
├── index.html              # Main HTML structure (all stages)
├── app.js                  # Complete JavaScript logic
├── api/
│   └── anthropic-proxy.js  # Vercel serverless function
├── package.json            # Dependencies
├── vercel.json            # Vercel configuration
├── DEPLOYMENT.md          # Deployment guide
└── README.md              # This file
```

---

## 🎨 Features

### **Pedagogical Design**
- ✅ Progressive difficulty (guided → free)
- ✅ Immediate feedback
- ✅ Multiple evaluation dimensions
- ✅ Revision and improvement focus
- ✅ Gamified progress tracking

### **Technical Features**
- ✅ Serverless architecture (scales automatically)
- ✅ No database needed (localStorage Phase 1)
- ✅ Mobile responsive
- ✅ Works offline after initial load
- ✅ Single HTML file deployment

### **AI-Powered**
- ✅ Semantic word pair generation
- ✅ GREEN/YELLOW/RED classification
- ✅ 4-dimensional creativity scoring
- ✅ Contextual feedback
- ✅ Improvement tracking

---

## 🧪 Testing Checklist

**Before sharing with users:**

- [ ] Deploy to Vercel successfully
- [ ] Add API key environment variable
- [ ] Test complete user journey
- [ ] Verify all 6 stages work
- [ ] Test on mobile device
- [ ] Check API costs in Anthropic dashboard
- [ ] Gather 3-5 beta testers
- [ ] Collect feedback

---

## 📈 Future Enhancements (Phase 2)

**Planned for Rumple Integration:**

- [ ] User authentication (Supabase Auth)
- [ ] Persistent database storage (Supabase)
- [ ] Analytics dashboard
- [ ] Progress tracking across sessions
- [ ] Teacher/admin view
- [ ] Multiple vocabulary domains
- [ ] Leaderboards
- [ ] Certificates
- [ ] Export results

---

## 🔧 Configuration

### **Environment Variables**

**Required:**
- `ANTHROPIC_API_KEY` - Your Anthropic API key

**How to add in Vercel:**
1. Dashboard → Project → Settings
2. Environment Variables
3. Add new variable
4. Redeploy

---

## 📊 Data Structure

### **localStorage Schema**

```javascript
{
  "vocabulary": ["word1", "word2", ...],  // 15 words
  "stage3SVOs": [                         // Stage 3 creations
    {
      "id": 1234567890,
      "subject": "student",
      "verb": "devours",
      "object": "knowledge",
      "scores": {
        "cognitive": 7,
        "originality": 8,
        "resonance": 9,
        "elaboration": 7,
        "overall": 7.8,
        "feedback": {...}
      },
      "timestamp": "2026-02-21T..."
    }
  ],
  "stage4Revisions": [                    // Stage 4 improvements
    {
      "originalId": 1234567890,
      "original": {...},
      "revised": {...},
      "improvement": 2.1
    }
  ]
}
```

---

## 🤝 Contributing

**This is a Phase 1 testing version.**

Feedback welcome on:
- Pedagogical effectiveness
- User experience
- Technical performance
- Feature requests

---

## 📄 License

MIT License - Feel free to use and modify for educational purposes.

---

## 🎯 Goals

**Phase 1 (Current):**
- ✅ Validate pedagogy
- ✅ Gather user feedback
- ✅ Test AI evaluation quality
- ✅ Measure completion rates

**Phase 2 (Future):**
- Integrate with Rumple
- Add persistent storage
- Build analytics
- Scale to production

---

## 🙏 Credits

**Built with:**
- Anthropic Claude API (Sonnet 4)
- Vercel (Serverless hosting)
- Modern web standards (HTML/CSS/JS)

**Designed for:**
- Vocabulary mastery
- Creative thinking development
- AI-enhanced education

---

**Ready to deploy and start testing!** 🚀

See [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step instructions.
