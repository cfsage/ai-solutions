# AI Solutions

A modern Flask web application for an AI solutions company, featuring a responsive website, AI-powered chatbot, admin dashboard with analytics, and a contact management system.

## Features

- **Company Website** — Landing page, solutions overview, case studies, articles, gallery, and booking page
- **AI Chatbot** — Integrated chatbot powered by NVIDIA NIM API with RAG-style context from site content
- **Contact Form** — Inquiry submission with database storage
- **Admin Dashboard** — Secure admin panel to view, manage, and reply to contact inquiries
- **Admin Analytics** — Visual analytics dashboard with country distribution, job title breakdown, and submission trends
- **Article Hub** — Blog-style articles covering NLP, Machine Learning, Computer Vision, Compliance, and Product topics
- **Responsive Design** — Fully responsive UI with mobile navigation and scroll animations

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Python, Flask |
| Frontend | HTML5, CSS3, JavaScript |
| Database | SQLite |
| AI/Chat | NVIDIA NIM API (via OpenAI client) |
| Templating | Jinja2 |
| Auth | Werkzeug password hashing, Flask sessions |

## Project Structure

```
ai_solutions/
├── app.py                  # Main Flask application (routes, chatbot, admin)
├── init_db.py              # Database schema setup and seed data
├── requirements.txt        # Python dependencies
├── .env.example            # Environment variable template
├── .gitignore              # Git ignore rules
├── static/
│   ├── css/
│   │   └── style.css       # Main stylesheet
│   ├── js/
│   │   └── script.js       # Frontend JavaScript (nav, chatbot, animations)
│   └── images/             # UI images, hero illustrations, brand logos
├── templates/
│   ├── base.html           # Base template with navbar, footer, chatbot
│   ├── index.html          # Landing page
│   ├── solutions.html      # Solutions overview with tabs
│   ├── cases.html          # Case studies
│   ├── articles.html       # Article listing with category filters
│   ├── article_*.html      # Individual article pages (NLP, ML, CV, etc.)
│   ├── book.html           # Booking / demo request page
│   ├── gallery.html        # Photo gallery
│   ├── contact.html        # Contact inquiry form
│   ├── feedback.html       # Feedback page
│   ├── admin_login.html    # Admin login page
│   ├── admin_dashboard.html # Admin inquiry management dashboard
│   └── admin_analytics.html # Admin analytics dashboard
└── tests/
    ├── test_functional.py  # Functional tests (pages, forms, auth, API)
    ├── test_security.py    # Security tests (SQL injection, auth bypass)
    └── test_performance.py # Performance tests (latency, concurrency)
```

## Getting Started

### Prerequisites

- Python 3.10 or higher
- pip (Python package manager)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/cfsage/ai-solutions.git
   cd ai-solutions
   ```

2. **Create a virtual environment** (recommended)
   ```bash
   python -m venv venv
   source venv/bin/activate        # Linux/Mac
   venv\Scripts\activate           # Windows
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your NVIDIA NIM API key (get one at [build.nvidia.com](https://build.nvidia.com/)):
   ```
   NVIDIA_API_KEY=your-api-key-here
   FLASK_SECRET_KEY=your-random-secret-key
   ```

5. **Run the application**
   ```bash
   python app.py
   ```
   The app will initialize the database on first run and start at `http://localhost:5000`.

### Admin Access

After running the app for the first time, you can log in to the admin panel:

- **URL**: `http://localhost:5000/admin_login`
- **Email**: `admin@ai-solutions.com`
- **Password**: `password123`

> ⚠️ Change these credentials before deploying to production.

## Running Tests

```bash
# Run all tests
python -m pytest tests/ -v

# Run individual test suites
python -m pytest tests/test_functional.py -v
python -m pytest tests/test_security.py -v
python -m pytest tests/test_performance.py -v
```

## Pages & Routes

| Route | Page |
|-------|------|
| `/` | Home / Landing page |
| `/solutions` | AI Solutions overview |
| `/cases` | Case studies |
| `/articles` | Article listing |
| `/article/<topic>` | Individual articles (nlp, ml, cv, nlp2, ml2, cv2, compliance, product) |
| `/book` | Book a demo |
| `/gallery` | Photo gallery |
| `/contact` | Contact inquiry form |
| `/feedback` | Feedback page |
| `/admin_login` | Admin login |
| `/admin_dashboard` | Admin inquiry management |
| `/admin_analytics` | Admin analytics |
| `/api/chat` | Chatbot API endpoint (POST) |
| `/api/admin/reply/<id>` | Admin reply API (POST) |

## License

This project is developed for educational purposes.
