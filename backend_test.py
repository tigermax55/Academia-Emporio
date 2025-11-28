#!/usr/bin/env python3
"""
Backend API Testing for Academia Emporio
Tests all backend endpoints as documented in test_result.md
"""

import requests
import json
import sys
import os
from datetime import datetime, timezone, timedelta

# Get backend URL from frontend .env
BACKEND_URL = "https://payment-loop-fix-1.preview.emergentagent.com/api"

def test_health_check():
    """Test health check endpoint"""
    print("🔍 Testing Health Check API...")
    try:
        response = requests.get(f"{BACKEND_URL}/health", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: {json.dumps(data, indent=2)}")
            
            # Check expected fields
            if "status" in data and data["status"] == "healthy":
                print("✅ Health check API working correctly")
                return True
            else:
                print("❌ Health check response missing expected fields")
                return False
        else:
            print(f"❌ Health check failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Health check error: {e}")
        return False


def test_categories_api():
    """Test categories API endpoint"""
    print("\n🔍 Testing Categories API...")
    try:
        response = requests.get(f"{BACKEND_URL}/categories", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response structure: {list(data.keys())}")
            
            if "categories" in data:
                categories = data["categories"]
                print(f"Number of categories: {len(categories)}")
                
                # Check if we have 23 categories as expected
                if len(categories) == 23:
                    print("✅ Correct number of categories (23)")
                    
                    # Check structure of first category
                    if categories:
                        first_cat = categories[0]
                        required_fields = ["id", "name", "icon", "course_count"]
                        missing_fields = [field for field in required_fields if field not in first_cat]
                        
                        if not missing_fields:
                            print("✅ Categories have correct structure")
                            print(f"Sample category: {json.dumps(first_cat, indent=2)}")
                            return True
                        else:
                            print(f"❌ Categories missing fields: {missing_fields}")
                            return False
                else:
                    print(f"❌ Expected 23 categories, got {len(categories)}")
                    return False
            else:
                print("❌ Response missing 'categories' field")
                return False
        else:
            print(f"❌ Categories API failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Categories API error: {e}")
        return False


def test_courses_api():
    """Test courses API endpoint (without auth - should show locked courses)"""
    print("\n🔍 Testing Courses API (no auth)...")
    try:
        response = requests.get(f"{BACKEND_URL}/courses", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response structure: {list(data.keys())}")
            
            if "courses" in data:
                courses = data["courses"]
                print(f"Number of courses: {len(courses)}")
                
                # Check if we have 20 courses as expected
                if len(courses) == 20:
                    print("✅ Correct number of courses (20)")
                    
                    # Check that all courses are locked (no auth)
                    locked_courses = [c for c in courses if c.get("is_locked", False)]
                    print(f"Locked courses: {len(locked_courses)}")
                    
                    if len(locked_courses) == len(courses):
                        print("✅ All courses are locked without authentication")
                        
                        # Check structure of first course
                        if courses:
                            first_course = courses[0]
                            required_fields = ["id", "title", "instructor", "category", "is_locked"]
                            missing_fields = [field for field in required_fields if field not in first_course]
                            
                            if not missing_fields:
                                print("✅ Courses have correct structure")
                                print(f"Sample course: {json.dumps(first_course, indent=2)}")
                                return True
                            else:
                                print(f"❌ Courses missing fields: {missing_fields}")
                                return False
                    else:
                        print(f"❌ Expected all courses to be locked, but {len(courses) - len(locked_courses)} are unlocked")
                        return False
                else:
                    print(f"❌ Expected 20 courses, got {len(courses)}")
                    return False
            else:
                print("❌ Response missing 'courses' field")
                return False
        else:
            print(f"❌ Courses API failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Courses API error: {e}")
        return False


def test_featured_courses_api():
    """Test featured courses API endpoint"""
    print("\n🔍 Testing Featured Courses API...")
    try:
        response = requests.get(f"{BACKEND_URL}/courses/featured", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response structure: {list(data.keys())}")
            
            if "courses" in data:
                courses = data["courses"]
                print(f"Number of featured courses: {len(courses)}")
                
                # Check that all returned courses are featured
                featured_courses = [c for c in courses if c.get("featured", False)]
                print(f"Actually featured courses: {len(featured_courses)}")
                
                if len(featured_courses) == len(courses) and len(courses) > 0:
                    print("✅ Featured courses API working correctly")
                    
                    # Check that all are locked (no auth)
                    locked_courses = [c for c in courses if c.get("is_locked", False)]
                    if len(locked_courses) == len(courses):
                        print("✅ All featured courses are locked without authentication")
                        return True
                    else:
                        print(f"❌ Expected all featured courses to be locked, but {len(courses) - len(locked_courses)} are unlocked")
                        return False
                else:
                    print(f"❌ Featured courses filter not working correctly")
                    return False
            else:
                print("❌ Response missing 'courses' field")
                return False
        else:
            print(f"❌ Featured courses API failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Featured courses API error: {e}")
        return False


def test_subscription_plans_api():
    """Test subscription plans API endpoint"""
    print("\n🔍 Testing Subscription Plans API...")
    try:
        response = requests.get(f"{BACKEND_URL}/subscriptions/plans", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response structure: {list(data.keys())}")
            
            if "plans" in data:
                plans = data["plans"]
                print(f"Number of plans: {len(plans)}")
                
                # Check if we have 2 plans as expected
                if len(plans) == 2:
                    print("✅ Correct number of plans (2)")
                    
                    # Check for category and complete plans with correct prices
                    category_plan = next((p for p in plans if p["id"] == "category"), None)
                    complete_plan = next((p for p in plans if p["id"] == "complete"), None)
                    
                    if category_plan and complete_plan:
                        print("✅ Both category and complete plans found")
                        
                        # Check prices
                        if category_plan["price"] == 18.0 and complete_plan["price"] == 27.0:
                            print("✅ Correct prices: category (18€), complete (27€)")
                            print(f"Category plan: {json.dumps(category_plan, indent=2)}")
                            print(f"Complete plan: {json.dumps(complete_plan, indent=2)}")
                            return True
                        else:
                            print(f"❌ Incorrect prices: category ({category_plan['price']}€), complete ({complete_plan['price']}€)")
                            return False
                    else:
                        print("❌ Missing category or complete plan")
                        return False
                else:
                    print(f"❌ Expected 2 plans, got {len(plans)}")
                    return False
            else:
                print("❌ Response missing 'plans' field")
                return False
        else:
            print(f"❌ Subscription plans API failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Subscription plans API error: {e}")
        return False


def create_test_user_and_session():
    """Create a test user with active subscription in MongoDB"""
    print("\n🔍 Creating test user with subscription...")
    
    import subprocess
    
    # Generate unique IDs
    timestamp = int(datetime.now().timestamp())
    user_id = f"test-user-{timestamp}"
    session_token = f"test_session_{timestamp}"
    
    # MongoDB command to create test user
    mongo_command = f"""
    use('test_database');
    var userId = '{user_id}';
    var sessionToken = '{session_token}';
    db.users.insertOne({{
      id: userId,
      email: 'test@example.com',
      name: 'Test User',
      subscription: {{
        status: 'active',
        plan: 'complete',
        category_access: 'all',
        current_period_end: new Date(Date.now() + 30*24*60*60*1000)
      }},
      created_at: new Date(),
      updated_at: new Date()
    }});
    db.user_sessions.insertOne({{
      user_id: userId,
      session_token: sessionToken,
      expires_at: new Date(Date.now() + 7*24*60*60*1000)
    }});
    print('Session token: ' + sessionToken);
    """
    
    try:
        result = subprocess.run(
            ["mongosh", "--eval", mongo_command],
            capture_output=True,
            text=True,
            timeout=30
        )
        
        if result.returncode == 0:
            print("✅ Test user and session created successfully")
            print(f"User ID: {user_id}")
            print(f"Session Token: {session_token}")
            return session_token
        else:
            print(f"❌ Failed to create test user: {result.stderr}")
            return None
            
    except Exception as e:
        print(f"❌ Error creating test user: {e}")
        return None


def test_authenticated_courses_api(session_token):
    """Test courses API with authentication (should show unlocked courses)"""
    print("\n🔍 Testing Courses API (with auth)...")
    
    headers = {"Authorization": f"Bearer {session_token}"}
    
    try:
        response = requests.get(f"{BACKEND_URL}/courses", headers=headers, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            
            if "courses" in data:
                courses = data["courses"]
                print(f"Number of courses: {len(courses)}")
                
                # Check that courses are unlocked (with auth)
                unlocked_courses = [c for c in courses if not c.get("is_locked", True)]
                locked_courses = [c for c in courses if c.get("is_locked", False)]
                
                print(f"Unlocked courses: {len(unlocked_courses)}")
                print(f"Locked courses: {len(locked_courses)}")
                
                if len(unlocked_courses) == len(courses):
                    print("✅ All courses are unlocked with complete subscription")
                    return True
                else:
                    print(f"❌ Expected all courses to be unlocked, but {len(locked_courses)} are still locked")
                    return False
            else:
                print("❌ Response missing 'courses' field")
                return False
        else:
            print(f"❌ Authenticated courses API failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Authenticated courses API error: {e}")
        return False


def test_auth_me_endpoint(session_token):
    """Test /auth/me endpoint with session token"""
    print("\n🔍 Testing Auth Me API...")
    
    headers = {"Authorization": f"Bearer {session_token}"}
    
    try:
        response = requests.get(f"{BACKEND_URL}/auth/me", headers=headers, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: {json.dumps(data, indent=2)}")
            
            # Check expected fields
            required_fields = ["id", "email", "name", "subscription"]
            missing_fields = [field for field in required_fields if field not in data]
            
            if not missing_fields:
                subscription = data.get("subscription", {})
                if subscription.get("status") == "active" and subscription.get("plan") == "complete":
                    print("✅ Auth me API working correctly with active subscription")
                    return True
                else:
                    print("❌ Subscription status or plan incorrect")
                    return False
            else:
                print(f"❌ Auth me response missing fields: {missing_fields}")
                return False
        else:
            print(f"❌ Auth me API failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Auth me API error: {e}")
        return False


def cleanup_test_user(session_token):
    """Clean up test user and session from MongoDB"""
    print("\n🧹 Cleaning up test user...")
    
    import subprocess
    
    mongo_command = f"""
    use('test_database');
    db.user_sessions.deleteMany({{"session_token": "{session_token}"}});
    var session = db.user_sessions.findOne({{"session_token": "{session_token}"}});
    if (session) {{
        db.users.deleteMany({{"id": session.user_id}});
    }}
    print('Cleanup completed');
    """
    
    try:
        result = subprocess.run(
            ["mongosh", "--eval", mongo_command],
            capture_output=True,
            text=True,
            timeout=30
        )
        
        if result.returncode == 0:
            print("✅ Test user cleaned up successfully")
        else:
            print(f"⚠️ Cleanup warning: {result.stderr}")
            
    except Exception as e:
        print(f"⚠️ Cleanup error: {e}")


def main():
    """Run all backend API tests"""
    print("🚀 Starting Academia Emporio Backend API Tests")
    print(f"Backend URL: {BACKEND_URL}")
    print("=" * 60)
    
    results = {}
    
    # Test public endpoints
    results["health_check"] = test_health_check()
    results["categories"] = test_categories_api()
    results["courses_no_auth"] = test_courses_api()
    results["featured_courses"] = test_featured_courses_api()
    results["subscription_plans"] = test_subscription_plans_api()
    
    # Test authenticated endpoints
    session_token = create_test_user_and_session()
    if session_token:
        results["auth_me"] = test_auth_me_endpoint(session_token)
        results["courses_with_auth"] = test_authenticated_courses_api(session_token)
        cleanup_test_user(session_token)
    else:
        results["auth_me"] = False
        results["courses_with_auth"] = False
        print("❌ Skipping authenticated tests due to user creation failure")
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 TEST RESULTS SUMMARY")
    print("=" * 60)
    
    passed = 0
    total = len(results)
    
    for test_name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name.replace('_', ' ').title()}: {status}")
        if result:
            passed += 1
    
    print(f"\nOverall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All backend tests passed!")
        return 0
    else:
        print("⚠️ Some backend tests failed!")
        return 1


if __name__ == "__main__":
    sys.exit(main())