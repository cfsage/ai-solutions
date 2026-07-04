import unittest
import sqlite3
import os
import time
from concurrent.futures import ThreadPoolExecutor
from app import app

class PerformanceTestCase(unittest.TestCase):
    def setUp(self):
        self.db_path = 'test_perf_database.db'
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
        
        # Populate 10 fake entries to simulate load
        for i in range(10):
            cursor.execute('''
                INSERT INTO contacts (name, email, phone, company, country, job_title, job_details, tags, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (f'User {i}', f'user{i}@example.com', '12345678', 'Company', 'UK', 'Manager', 'Details', 'priority', 'new'))
            
        conn.commit()
        conn.close()

    def test_page_latencies(self):
        """Verify that pages load with low response latency (under 100ms average)"""
        pages = ['/', '/solutions', '/cases', '/contact']
        latencies = []
        
        for page in pages:
            start_time = time.time()
            response = self.client.get(page)
            latency = time.time() - start_time
            latencies.append(latency)
            self.assertEqual(response.status_code, 200)
            
        avg_latency = sum(latencies) / len(latencies)
        print(f"\n[Perf Test] Average Page Latency: {avg_latency*1000:.2f} ms")
        self.assertLess(avg_latency, 0.100, "Average page latency is higher than 100ms")

    def test_concurrency_load(self):
        """Simulate concurrent requests to verify stability and page response rates under load"""
        num_requests = 50
        pages_to_request = ['/', '/solutions', '/cases', '/contact']
        
        def make_request(idx):
            page = pages_to_request[idx % len(pages_to_request)]
            start_time = time.time()
            response = self.client.get(page)
            latency = time.time() - start_time
            return response.status_code, latency

        start_load_time = time.time()
        # Run 50 concurrent requests
        with ThreadPoolExecutor(max_workers=10) as executor:
            results = list(executor.map(make_request, range(num_requests)))
        
        total_time = time.time() - start_load_time
        
        status_codes = [r[0] for r in results]
        latencies = [r[1] for r in results]
        
        success_count = status_codes.count(200)
        avg_latency = sum(latencies) / len(latencies)
        
        print(f"\n[Perf Test] Concurrent requests: {num_requests}")
        print(f"[Perf Test] Success Rate: {success_count}/{num_requests} ({(success_count/num_requests)*100:.1f}%)")
        print(f"[Perf Test] Average Latency: {avg_latency*1000:.2f} ms")
        print(f"[Perf Test] Total Time Taken: {total_time*1000:.2f} ms")
        
        self.assertEqual(success_count, num_requests, "Not all concurrent requests completed successfully")
        self.assertLess(avg_latency, 0.150, "Average latency under load is too high (> 150ms)")

if __name__ == '__main__':
    unittest.main()
