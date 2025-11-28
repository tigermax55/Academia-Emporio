# Auth-Gated App Testing Playbook

## Step 1: Create Test User & Session
```bash
mongosh --eval "
use('test_database');
var userId = 'test-user-' + Date.now();
var sessionToken = 'test_session_' + Date.now();
db.users.insertOne({
  id: userId,
  email: 'test.user.' + Date.now() + '@example.com',
  name: 'Test User',
  picture: 'https://via.placeholder.com/150',
  subscription: {
    status: 'active',
    plan: 'complete',
    category_access: 'all',
    current_period_end: new Date(Date.now() + 30*24*60*60*1000)
  },
  created_at: new Date()
});
db.user_sessions.insertOne({
  user_id: userId,
  session_token: sessionToken,
  expires_at: new Date(Date.now() + 7*24*60*60*1000),
  created_at: new Date()
});
print('Session token: ' + sessionToken);
print('User ID: ' + userId);
"
```

## Step 2: Test Backend API
```bash
# Test auth endpoint
curl -X GET "http://localhost:8001/api/auth/me" \
  -H "Authorization: Bearer YOUR_SESSION_TOKEN"

# Test courses endpoint (should show is_locked: false for subscribed user)
curl -X GET "http://localhost:8001/api/courses" \
  -H "Authorization: Bearer YOUR_SESSION_TOKEN"

# Test subscription plans
curl -X GET "http://localhost:8001/api/subscriptions/plans"

# Test categories
curl -X GET "http://localhost:8001/api/categories"
```

## Step 3: Browser Testing
```javascript
// Set cookie and navigate
await page.context.add_cookies([{
    "name": "session_token",
    "value": "YOUR_SESSION_TOKEN",
    "domain": "learn-platform-53.preview.emergentagent.com",
    "path": "/",
    "httpOnly": true,
    "secure": true,
    "sameSite": "None"
}]);
await page.goto("https://payment-loop-fix-1.preview.emergentagent.com/catalogo");
```

## Expected Behavior
- Unauthenticated users see all courses as locked (is_locked: true)
- Authenticated users without subscription see courses as locked
- Authenticated users with active subscription see courses as unlocked

## Success Indicators
✅ /api/auth/me returns user data
✅ /api/courses returns correct lock status
✅ Catalog page loads and shows courses
✅ Stripe checkout creates session correctly
