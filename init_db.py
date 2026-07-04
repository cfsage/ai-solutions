import sqlite3
from werkzeug.security import generate_password_hash
from datetime import datetime, timedelta
import random

def init_db():
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()

    # Drop existing tables to apply new schema cleanly
    cursor.execute('DROP TABLE IF EXISTS admin')
    cursor.execute('DROP TABLE IF EXISTS contacts')
    cursor.execute('DROP TABLE IF EXISTS replies')

    # Create admin table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS admin (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    ''')

    # Create contacts table with tags and status
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            company TEXT,
            country TEXT,
            job_title TEXT,
            job_details TEXT,
            tags TEXT DEFAULT '',
            status TEXT DEFAULT 'new',
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # Create replies table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS replies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            contact_id INTEGER NOT NULL,
            message TEXT NOT NULL,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(contact_id) REFERENCES contacts(id)
        )
    ''')

    # Insert default admin if not exists
    cursor.execute("SELECT * FROM admin WHERE email = 'admin@ai-solutions.com'")
    if not cursor.fetchone():
        hashed_pw = generate_password_hash('password123')
        cursor.execute("INSERT INTO admin (email, password) VALUES (?, ?)", ('admin@ai-solutions.com', hashed_pw))
    
    # Populate fake "dummy" content
    now = datetime.now()
    countries = ["UK", "USA", "Germany", "France", "India", "Canada", "Other"]
    jobs = ["CTO", "CIO", "PM", "Founder", "Director", "Manager", "Head", "Eng Lead", "CEO"]
    
    dummy_contacts = []
    
    # Generate 50 realistic random contacts for the last 30 days
    for i in range(1, 51):
        days_ago = random.randint(0, 30)
        dt = now - timedelta(days=days_ago, hours=random.randint(0, 23), minutes=random.randint(0, 59))
        dt_str = dt.strftime("%Y-%m-%d %H:%M:%S")
        
        country = random.choice(countries)
        if country == "UK" and random.random() < 0.3: country = "UK" # skew towards UK
        job = random.choice(jobs)
        
        tags = random.choice(["new", "priority", "contacted", "demo", "priority,healthcare", "demo,follow-up", ""])
        status = "new" if "new" in tags else "contacted"
        
        dummy_contacts.append((
            f"User {i}", f"user{i}@example.com", "555-0100", 
            f"Company {i}", country, job, 
            "Looking for AI solutions.", tags, status, dt_str
        ))
        
    cursor.executemany('''
        INSERT INTO contacts (name, email, phone, company, country, job_title, job_details, tags, status, timestamp)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', dummy_contacts)

    conn.commit()
    conn.close()
    print("Database initialized successfully with new schema and dummy data.")

if __name__ == '__main__':
    init_db()
