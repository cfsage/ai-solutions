import sqlite3
from werkzeug.security import generate_password_hash

def init_db():
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()

    # Create admin table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS admin (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    ''')

    # Create contacts table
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
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # Insert default admin if not exists
    cursor.execute("SELECT * FROM admin WHERE username = 'admin'")
    if not cursor.fetchone():
        hashed_pw = generate_password_hash('password123')
        cursor.execute("INSERT INTO admin (username, password) VALUES (?, ?)", ('admin', hashed_pw))
    
    # Populate fake "dummy" content for demonstration as per constraints
    cursor.execute("SELECT * FROM contacts")
    if not cursor.fetchone():
        dummy_contacts = [
            ("John Doe", "john@example.com", "1234567890", "TechCorp", "USA", "CTO", "Need a custom AI solution for data processing."),
            ("Jane Smith", "jane@innovate.co.uk", "0987654321", "Innovate Ltd", "UK", "Product Manager", "Interested in your NLP services."),
            ("Alice Johnson", "alice@startup.io", "5551234567", "Startup.io", "Canada", "Founder", "Looking for a chatbot integration.")
        ]
        cursor.executemany('''
            INSERT INTO contacts (name, email, phone, company, country, job_title, job_details)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', dummy_contacts)

    conn.commit()
    conn.close()
    print("Database initialized successfully.")

if __name__ == '__main__':
    init_db()
