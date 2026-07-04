import unittest
import sqlite3
import os
from werkzeug.security import generate_password_hash
from app import app

class SecurityTestCase(unittest.TestCase):
    def setUp(self):
        self.db_path = 'test_security_database.db'
        app.config['TESTING'] = True
        app.config['DATABASE'] = self.db_path
        self.client = app.test_client()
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
        cursor.execute('''
            CREATE TABLE admin (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL
            )
        ''')
        hashed_pw = generate_password_hash('password123')
        cursor.execute("INSERT INTO admin (email, password) VALUES (?, ?)", ('admin@ai-solutions.com', hashed_pw))
        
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
        conn.commit()
        conn.close()

    def test_sql_injection_login(self):
        """Verify that SQL injection payloads do not bypass login security"""
        sql_injection_payloads = [
            "' OR '1'='1",
            "admin@ai-solutions.com' --",
            "' OR 1=1 --",
            "admin@ai-solutions.com' OR '1'='1",
            "'; DROP TABLE admin; --"
        ]
        
        for payload in sql_injection_payloads:
            response = self.client.post('/admin_login', data={
                'email': payload,
                'password': 'anypassword'
            }, follow_redirects=True)
            # Ensure they did not get to the dashboard
            self.assertIn(b'Invalid credentials', response.data)
            
        # Ensure database table 'admin' was not dropped
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT count(*) FROM admin")
        self.assertEqual(cursor.fetchone()[0], 1)
        conn.close()

    def test_sql_injection_inquiry(self):
        """Verify that SQL injection payloads in contact inquiries do not compromise DB"""
        response = self.client.post('/contact', data={
            'name': "Hacker'; DROP TABLE contacts; --",
            'email': "hack@example.com",
            'phone': "000-000",
            'job_details': "payload injection"
        }, follow_redirects=True)
        
        # Verify the contacts table still exists
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT count(*) FROM contacts")
        self.assertEqual(cursor.fetchone()[0], 1)
        conn.close()

    def test_unauthorized_dashboard_access(self):
        """Verify that admin dashboard endpoints block unauthenticated requests"""
        protected_routes = ['/admin_dashboard', '/admin_analytics']
        for route in protected_routes:
            response = self.client.get(route)
            self.assertEqual(response.status_code, 302, f"Unauthenticated access allowed for {route}")
            self.assertIn('/admin_login', response.headers['Location'])

    def test_unauthorized_reply_api(self):
        """Verify that inline reply API rejects requests when unauthorized"""
        response = self.client.post('/api/admin/reply/1', json={
            'message': 'Sneaky reply attempt'
        })
        self.assertEqual(response.status_code, 401)
        self.assertIn(b'Unauthorized', response.data)

if __name__ == '__main__':
    unittest.main()
