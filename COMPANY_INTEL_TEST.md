# Company Intel + Round Mapping - Test Scenarios

## Test Scenario 1: Enterprise Company (Amazon)

**Input JD:**
- Company: "Amazon"
- Role: "Senior SDE"
- JD Content: Includes DSA, system design, AWS, distributed systems, databases

**Expected Output:**

### Company Intel Block:
- Company Name: Amazon
- Industry: Cloud & E-Commerce
- Size Category: Enterprise
- Hiring Focus: "Structured DSA rounds with core fundamentals, system design focus, behavioral assessment"

### Round Mapping (4 rounds):
1. **Online Assessment** → DSA + Aptitude + Verbal → "Enterprise companies screen candidates at scale..."
2. **Technical Interview 1** → DSA + Coding Problems → "First technical round focuses on core problem-solving..."
3. **Technical Interview 2** → System Design + Architecture → "Second technical round assesses deeper technical knowledge..."
4. **Managerial/HR Round** → Communication + Culture Fit → "Final round evaluates leadership potential..."

---

## Test Scenario 2: Startup Company (Unknown)

**Input JD:**
- Company: "TechStartup XYZ"
- Role: "Full Stack Developer"
- JD Content: React, Node.js, MongoDB, practical problem solving, culture fit important

**Expected Output:**

### Company Intel Block:
- Company Name: TechStartup XYZ
- Industry: Technology Services (default)
- Size Category: Startup (default for unknown)
- Hiring Focus: "Practical coding projects, innovative problem-solving, cultural fit"

### Round Mapping (3 rounds):
1. **Initial Screening** → Practical Project Assignment → "Startups prefer hands-on assessments..."
2. **Technical Discussion** → Architecture + Stack Decisions → "Deep discussion on your past projects..."
3. **Founder/Culture Round** → Startup Mission + Passion → "Founders want to understand your motivation..."

---

## Test Scenario 3: Mid-size Company (Infosys)

**Input JD:**
- Company: "Infosys"
- Role: "Software Engineer"
- JD Content: Java, problem solving, web development, system design

**Expected Output:**

### Company Intel Block:
- Company Name: Infosys
- Industry: IT Services
- Size Category: Mid-size
- Hiring Focus: "Balanced technical + practical problem solving, stack depth understanding"

### Round Mapping (3 rounds):
1. **Technical Screening** → Practical Coding + Problem Solving
2. **In-depth Technical** → Full Stack Discussion (since Web skills detected)
3. **Culture & Growth** → Team Fit + Career Goals

---

## Feature Verification Checklist

### Company Intel Block
- ✓ Renders only when company name is provided
- ✓ Shows company profile (name, industry, size)
- ✓ Displays hiring focus based on company size
- ✓ Matches known companies correctly
- ✓ Infers industry from JD keywords
- ✓ Shows "Demo Mode" disclaimer
- ✓ Persists in localStorage

### Round Mapping
- ✓ Different rounds for Enterprise (4) vs Startup (3) vs Mid-size (3)
- ✓ Vertical timeline with numbered circles
- ✓ "Why this round matters" explanation for each
- ✓ Focus area adapted to detected skills
- ✓ Displays properly on mobile and desktop
- ✓ Persists in localStorage

### Data Persistence
- ✓ companyIntel saved in analysis object
- ✓ roundMapping saved in analysis object
- ✓ Survives page refresh
- ✓ Visible in history page
- ✓ Loads correctly from localStorage

### Edge Cases
- ✓ Empty company name → shows in title only, size defaults to Startup
- ✓ Company name with special characters → handles gracefully
- ✓ No detected skills → shows generic round mapping
- ✓ Partial JD → still generates intel based on available data

---

## How to Test Manually

1. **Navigate to /dashboard/analyze**
2. **Test Case 1 - Amazon:**
   - Company: Amazon
   - Role: Senior SDE
   - JD: "DSA, system design, AWS, distributed systems, databases, microservices, REST APIs"
   - Click Analyze
   - Verify: 4-round flow, Enterprise size, Cloud & E-Commerce industry

3. **Test Case 2 - Startup:**
   - Company: MyStartup
   - Role: Full Stack Dev
   - JD: "React, Node.js, MongoDB, innovation, learning mindset, team collaboration"
   - Click Analyze
   - Verify: 3-round flow, Startup size, Technology Services industry

4. **Test Case 3 - History:**
   - Go to /dashboard/history
   - Click any previous analysis
   - Verify: Company intel and round mapping visible in results

---

## Data Structure

### AnalysisResult Interface Updates:
```typescript
interface CompanyIntel {
  name: string
  industry: string
  sizeCategory: 'Startup' | 'Mid-size' | 'Enterprise'
  hiringFocus: string
}

interface RoundMapping {
  roundNumber: number
  name: string
  focus: string
  why: string
}

// Inside AnalysisResult:
companyIntel?: CompanyIntel
roundMapping?: RoundMapping[]
```

### Heuristic Rules:
- Enterprise: Known list match (Amazon, Google, Microsoft, etc.) + 200+ employees
- Mid-size: Known mid-size list + 200-2000 employees
- Startup: Default for unknown companies + <200 employees

### Industry Inference:
- Keywords like "finance", "trading" → Financial Services
- Keywords like "healthcare", "medical" → Healthcare
- Keywords like "retail", "e-commerce" → E-Commerce & Retail
- Default → Technology Services
