🚀 Resume Parser API

A powerful Resume Parser API built with Node.js and Express that automatically extracts candidate information from PDF and DOCX resumes. The system analyzes resumes and returns structured data including candidate details, skills, and an ATS score.

---

 📌 Features
 Resume Processing

* Upload resumes in PDF format
* Upload resumes in DOCX format
* Extract raw text from resumes

 Candidate Information Extraction

* Candidate Name
* Email Address
* Phone Number

### Skill Detection

Detects technical skills such as:

* JavaScript
* React
* Node.js
* Express.js
* MongoDB
* SQL
* Python
* HTML
* CSS
* Power BI
* Machine Learning

### ATS Score Calculation

* Calculates an ATS score based on detected skills
* Provides a quick overview of resume strength

### REST API

* Upload endpoint
* JSON response format
* Easy integration with frontend applications

---

## 🛠️ Tech Stack

### Backend

* Node.js
* Express.js

### File Handling

* Multer

### Resume Parsing

* pdf-parse
* Mammoth

### Language

* JavaScript (ES6)

---

## 📂 Project Structure

```text
Resume-Parser
│
├── uploads/
│
├── parser.js
├── server.js
│
├── package.json
├── package-lock.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Sarthak05G/Resume-Parser.git
```

### Navigate to Project

```bash
cd Resume-Parser
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Run Production Server

```bash
npm start
```

---

## 🚀 API Documentation

### Upload Resume

#### Endpoint

```http
POST /upload
```

#### Content Type

```text
multipart/form-data
```

#### Parameters

| Parameter | Type | Description        |
| --------- | ---- | ------------------ |
| resume    | File | PDF or DOCX Resume |

---

## 📤 Sample Request

Using cURL:

```bash
curl.exe -X POST http://localhost:5000/upload -F "resume=@resume.docx"
```

---

## 📥 Sample Response

```json
{
  "name": "SARTHAK GONDWAL",
  "email": "sarthak9456@gmail.com",
  "phone": "9456077514",
  "skills": [
    "javascript",
    "react",
    "sql",
    "python",
    "html",
    "css",
    "power bi",
    "machine learning"
  ],
  "atsScore": 80
}
```

---

## 🧠 ATS Scoring Logic

The ATS score is calculated based on the number of recognized skills found within the resume.

Example:

```text
Detected Skills: 8
Total Skills Considered: 10

ATS Score = (8 / 10) × 100
ATS Score = 80
```

---

## 🔒 Error Handling

Returns structured error responses when:

* Invalid file uploaded
* Unsupported file format
* Parsing failure
* Server errors

Example:

```json
{
  "error": "Parsing failed"
}
```

---

## 📈 Future Enhancements

### Phase 2

* React Frontend
* Drag & Drop Resume Upload
* Responsive Dashboard

### Phase 3

* Resume vs Job Description Matching
* Missing Skill Detection
* Advanced ATS Analysis

### Phase 4

* MongoDB Integration
* Resume History Storage
* User Authentication

### Phase 5

* AI-Based Resume Suggestions
* Resume Improvement Recommendations
* Recruiter Dashboard

---

## 🎯 Use Cases

* Resume Screening
* ATS Systems
* Recruitment Platforms
* HR Automation
* Job Portals
* Resume Analytics

---

## 👨‍💻 Author

**Sarthak Gondwal**

Computer Science Engineer | Full Stack Developer | Data Analytics Enthusiast

GitHub: https://github.com/Sarthak05G
