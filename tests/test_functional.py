import unittest
import sqlite3
import os
from werkzeug.security import generate_password_hash
from app import app

class FunctionalTestCase(unittest.TestCase):
    def setUp(self):
        # Configure app to use testing DB
        self.db_path = 'test_database.db'
        app.config['TESTING'] = True
        app.config['DATABASE'] = self.db_path
        app.config['SECRET_KEY'] = 'test-secret-key'
        self.client = app.test_client()
        
        # Setup clean database
        self.init_db()

    def tearDown(self):
        if os.path.exists(self.db_path):
            try:
                os.remove(self.db_path)
            except PermissionError:
                pass

    def init_db(self):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        # admin table
        cursor.execute('''
            CREATE TABLE admin (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL
            )
        ''')
        # insert default admin
        hashed_pw = generate_password_hash('password123')
        cursor.execute("INSERT INTO admin (email, password) VALUES (?, ?)", ('admin@ai-solutions.com', hashed_pw))
        
        # contacts table
        cursor.execute('''
            CREATE TABLE contacts (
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
        
        # replies table
        cursor.execute('''
            CREATE TABLE replies (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                contact_id INTEGER NOT NULL,
                message TEXT NOT NULL,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY(contact_id) REFERENCES contacts(id)
            )
        ''')
        
        # Insert a dummy contact for testing replies
        cursor.execute('''
            INSERT INTO contacts (id, name, email, phone, company, country, job_title, job_details, tags, status)
            VALUES (1, 'Test User', 'test@example.com', '12345678', 'Test Co', 'UK', 'Developer', 'RAG details', 'priority', 'new')
        ''')
        
        conn.commit()
        conn.close()

    def test_pages_load(self):
        """Test all static and main pages load successfully"""
        pages = ['/', '/solutions', '/cases', '/feedback', '/articles', '/gallery', '/contact', '/admin_login', '/book']
        for page in pages:
            response = self.client.get(page)
            self.assertEqual(response.status_code, 200, f"Page {page} failed to load.")

    def test_contact_form_submission(self):
        """Test contact form submits correctly and enters DB"""
        # Test missing fields
        response = self.client.post('/contact', data={
            'name': '',
            'email': 'invalid-email',
            'phone': '',
            'job_details': ''
        }, follow_redirects=True)
        self.assertIn(b'Name, Email, Phone, and Job Details are required', response.data)
        
        # Test valid submission
        response = self.client.post('/contact', data={
            'name': 'Inquiry Person',
            'email': 'inquiry@example.com',
            'phone': '123-45678',
            'company': 'Enterprise Corp',
            'country': 'Canada',
            'job_title': 'CTO',
            'job_details': 'I need a machine learning workflow'
        }, follow_redirects=True)
        self.assertIn(b'Your inquiry has been submitted successfully', response.data)
        
        # Verify database record exists
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM contacts WHERE name = 'Inquiry Person'")
        row = cursor.fetchone()
        conn.close()
        self.assertIsNotNone(row)
        self.assertEqual(row[2], 'inquiry@example.com')
        self.assertEqual(row[5], 'Canada')

    def test_admin_auth_flow(self):
        """Test login redirect security and correct auth credential success"""
        # 1. Unauthenticated redirect
        response = self.client.get('/admin_dashboard')
        self.assertEqual(response.status_code, 302)
        self.assertIn('/admin_login', response.headers['Location'])
        
        # 2. Invalid credentials
        response = self.client.post('/admin_login', data={
            'email': 'wrong@ai-solutions.com',
            'password': 'wrongpassword'
        }, follow_redirects=True)
        self.assertIn(b'Invalid credentials', response.data)
        
        # 3. Valid credentials login
        response = self.client.post('/admin_login', data={
            'email': 'admin@ai-solutions.com',
            'password': 'password123'
        }, follow_redirects=True)
        self.assertEqual(response.status_code, 200)
        self.assertIn(b'Inquiries', response.data) # Dashboard page text

    def test_admin_reply_api(self):
        """Test inline reply API adds replies and updates status"""
        # Login first
        self.client.post('/admin_login', data={
            'email': 'admin@ai-solutions.com',
            'password': 'password123'
        })
        
        # Send inline reply
        response = self.client.post('/api/admin/reply/1', json={
            'message': 'Hello, we will schedule a call.'
        })
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertEqual(data['reply']['message'], 'Hello, we will schedule a call.')
        self.assertEqual(data['reply']['contact_id'], 1)
        
        # Check DB state
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        # Verify status is 'replied'
        cursor.execute("SELECT status FROM contacts WHERE id=1")
        self.assertEqual(cursor.fetchone()[0], 'replied')
        
        # Verify reply is inserted
        cursor.execute("SELECT message FROM replies WHERE contact_id=1")
        self.assertEqual(cursor.fetchone()[0], 'Hello, we will schedule a call.')
        conn.close()

if __name__ == '__main__':
    unittest.main()
