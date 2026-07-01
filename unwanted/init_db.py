import sqlite3
from werkzeug.security import generate_password_hash

def init_db():
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()

    # Create Admin table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS admin (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL
        )
    ''')

    # Create Inquiries table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS inquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT,
            company TEXT,
            country TEXT,
            job_title TEXT,
            message TEXT NOT NULL,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # Insert default admin user if not exists
    cursor.execute('SELECT * FROM admin WHERE username = ?', ('admin',))
    if not cursor.fetchone():
        hashed_pw = generate_password_hash('password123')
        cursor.execute('INSERT INTO admin (username, password_hash) VALUES (?, ?)', ('admin', hashed_pw))
        print("Default admin created: admin / password123")

    # Insert some dummy inquiries to show in the prototype dashboard
    cursor.execute('SELECT COUNT(*) FROM inquiries')
    if cursor.fetchone()[0] == 0:
        dummy_data = [
            ("Jane Doe", "jane@acme.com", "+44 1234 567", "Acme Inc.", "UK", "VP Operations", "Looking for automated customer support."),
            ("Marco Liu", "marco@helio.health", "+49 30 0000 000", "Helio Health", "Germany", "CTO", "Need to integrate AI into our healthcare app."),
            ("Priya R.", "priya@northbank.in", "+91 98765 43210", "NorthBank", "India", "Head of Ops", "Interested in AI for financial forecasting.")
        ]
        cursor.executemany('''
            INSERT INTO inquiries (name, email, phone, company, country, job_title, message)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', dummy_data)
        print("Dummy inquiries populated.")

    conn.commit()
    conn.close()
    print("Database initialized successfully.")

if __name__ == '__main__':
    init_db()
