# AI Usage Log Report

## Project: TCS Parcel Management System

### Course: Mobile Application Development / React Native

### Student: 
### Abdullah Badar (L1F23BSSE0142)
### Subhan Iqbal  (L1F23BSSE0169)
### Hashim Ali (L1F23BSSE0377)       

### Date: [15-05-2026]
            

## Entry  Manual Data Without Backend

### Problem:

Backend is not working properly, so we have to add values manually.
### Prompt

> How to add manual data in React Native project without using backend?

### response
You’re basically asking: *“How do I simulate a backend inside my React Native app?”*
Good — because most beginners mess this up by overcomplicating it or pretending they *need* a server when they don’t.

Let’s break it down properly.

---

# 🧠 3 Clean Ways to Add Manual Data in React Native (NO backend)

## 1. 🟢 Hardcoded Data (fastest, simplest)

Just define your data in a JS file or inside the component.

### Example:

```js
const users = [
  { id: 1, name: "Ali", age: 20 },
  { id: 2, name: "Sara", age: 22 },
  { id: 3, name: "Ahmed", age: 25 },
];
```

### Use it:

```js
import { FlatList, Text, View } from "react-native";

export default function App() {
  return (
    <View>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text>{item.name} - {item.age}</Text>
        )}
      />
    </View>
  );
}
```

✔ Good for: demos, UI practice
❌ Bad for: anything dynamic

---

## 2. 🟡 Separate Data File (clean structure)

This is what real devs do for mock data.

### Create file:

📁 `data/users.js`

```js
export const users = [
  { id: 1, name: "Ali", age: 20 },
  { id: 2, name: "Sara", age: 22 },
  { id: 3, name: "Ahmed", age: 25 },
];
```

### Use it:

```js
import { users } from "./data/users";
```

✔ Cleaner code
✔ Scalable
✔ Easy to replace later with API

---

## 3. 🔵 Local State (manual + dynamic changes)

If you want to *add/remove data inside app without backend*.

```js
import React, { useState } from "react";
import { View, Text, Button } from "react-native";

export default function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Ali" },
  ]);

  const addUser = () => {
    setUsers([
      ...users,
      { id: users.length + 1, name: "New User" },
    ]);
  };

  return (
    <View>
      {users.map((u) => (
        <Text key={u.id}>{u.name}</Text>
      ))}

      <Button title="Add User" onPress={addUser} />
    </View>
  );
}
```

✔ Simulates real app behavior
✔ Good for learning CRUD logic
❌ Still not persistent (data resets on reload)

---

## ⚠️ Real talk (important)

If you think this replaces a backend — it doesn’t.

Without backend:

* ❌ data resets on refresh
* ❌ no multi-user sync
* ❌ no real storage unless you use AsyncStorage/SQLite

---

# 🚀 If you want next level (what you SHOULD learn next)

Tell me and I’ll guide you step-by-step:

* AsyncStorage (save data permanently on phone)
* SQLite (real local database)
* Firebase (real backend but easy)
* Mock API (JSON server)

---

If you want, I can also help you build a **full mini CRUD app (Add/Edit/Delete users) in React Native without backend** — that’s a perfect practice project.


###  - Changes we made:
 We create a saperate file parcelContext for dummy data.

  added values manually in the app to show the working on Dashboard.
---

##  Dummy Parcel Data Generation

### Problem

There is no data to show on dashboard and tracking screens with sample parcel records.

### Prompt

> Make dummy data for parcels and bookings.

### response

Good question — but I’m going to be blunt: if your “dashboard depends on backend” and you don’t handle failure cases, your app design is weak. Real apps always have a fallback plan.

Now let’s fix your problem properly.

---

# 🧠 Your situation

* Backend is sometimes not working ❌
* You still want dashboard to show data ✅
* You want manual data fallback (no backend dependency)

So what you actually need is:

> 🔁 **Fallback mock data system (offline-safe dashboard)**

---

# 🚀 BEST PRACTICE SOLUTION (REAL DEV APPROACH)

## ✅ 1. Create a fallback data file (Mock Data)

📁 `data/dashboardMock.js`

```js
export const dashboardMock = {
  totalUsers: 120,
  totalOrders: 45,
  revenue: 56000,
  recentActivity: [
    { id: 1, text: "User Ali signed up" },
    { id: 2, text: "Order #102 placed" },
    { id: 3, text: "Payment received" },
  ],
};
```

---

## ✅ 2. Use backend + fallback logic

Now in your dashboard screen:

```js
import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { dashboardMock } from "../data/dashboardMock";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      const res = await fetch("https://your-api.com/dashboard");
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.log("Backend failed, using mock data");
      setData(dashboardMock); // 🔥 fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) return <Text>Loading...</Text>;

  return (
    <View>
      <Text>Total Users: {data.totalUsers}</Text>
      <Text>Total Orders: {data.totalOrders}</Text>
      <Text>Revenue: {data.revenue}</Text>
    </View>
  );
}
```

---

# ⚠️ Why this works (important concept)

You are basically doing:

```
Backend → try first
If fail → fallback data (local JS)
```

This is called:

> 🔥 **Graceful degradation**

Used in real apps like dashboards, fintech apps, admin panels.

---

# 🧠 Even better structure (clean architecture)

Instead of mixing logic inside component:

📁 `services/dashboardService.js`

```js
import { dashboardMock } from "../data/dashboardMock";

export const getDashboardData = async () => {
  try {
    const res = await fetch("https://your-api.com/dashboard");
    return await res.json();
  } catch (err) {
    return dashboardMock;
  }
};
```

Then:

```js
const data = await getDashboardData();
setData(data);
```

✔ cleaner
✔ reusable
✔ scalable

---

# 🚨 Brutal truth (important for your growth)

If your dashboard breaks when backend is down, that means:

* no offline strategy
* no fallback layer
* no production readiness

That’s fine for learning — but not for real projects.

---

# 🔥 Upgrade options (what you should learn next)

If you want to level up properly:

### 1. AsyncStorage (save last successful data)

So dashboard still shows *old real data*

### 2. React Query / TanStack Query

It automatically handles:

* caching
* retries
* offline fallback

### 3. Firebase or Supabase

Removes backend instability issues

---

If you want, I can help you turn this into a **fully production-style dashboard system (offline + caching + API sync)** — that’s exactly what companies expect.


### Implementation.......

Added dummy parcel records inside Context API:

const initialParcels = [
  {
    awb: "TCS1001",
    senderName: "Ali Raza",
    senderPhone: "0300-1234567",
    receiverName: "Sara Khan",
    receiverAddress: "DHA Phase 5, Karachi",
    weight: 2,
    service: "normal",
    price: 2 * SERVICE_RATES.normal,
    status: "In Transit",
  },

---
##  Context API Architecture Review

### Problem

Needed shared parcel data across multiple screens.

### Prompt

> Shared ParcelContext code for review.

### response

Reviewed:

* Context structure
* KPI generation
* Parcel lookup functionality
* Shared state management

### Implementation

Continued using the ParcelContext as central data source.

---

## . KPI Understanding

### Problem

Did not understand KPI functionality in old backend.

### Prompt

> What is KPI? Why they are used in the old backend?

### response
Bro, KPI is one of those terms that sounds complicated but is actually simple.

#  📊 KPI = Key Performance Indicator

A KPI is just a **number that tells you how well something is performing**.

Think of it like a car dashboard:

* Speed = KPI
* Fuel level = KPI
* Engine temperature = KPI

The driver doesn't need every detail about the engine. He just needs important numbers.

Same idea in software.

---

## In Your Parcel System

Your dashboard probably doesn't want to show all parcels first.

Instead it wants summary numbers like:

| KPI              | Meaning                 |
| ---------------- | ----------------------- |
| Total Parcels    | How many parcels exist  |
| Delivered        | How many completed      |
| In Transit       | Currently moving        |
| Returns          | Failed/returned parcels |
| Revenue          | Total earnings          |
| Today's Bookings | Today's parcel count    |

These are KPIs.

---

## Why Was `getKpi()` Used?

In your context I saw:

```js
const getKpi = () => {
  const total = parcels.length;

  const delivered = parcels.filter(
    (p) => p.deliveryStatus === "Delivered"
  ).length;

  const inTransit = parcels.filter(
    (p) =>
      p.deliveryStatus.includes("Transit") ||
      p.deliveryStatus.includes("Out")
  ).length;

  const returns = parcels.filter(
    (p) =>
      p.deliveryStatus.includes("Return") ||
      p.deliveryStatus.includes("Failed")
  ).length;

  return {
    total,
    delivered,
    inTransit,
    returns,
  };
};
```

This function calculates dashboard statistics.

Example result:

```js
{
  total: 100,
  delivered: 75,
  inTransit: 20,
  returns: 5
}
```

Then the dashboard shows:

```
+------------------+
| Total     100    |
| Delivered 75     |
| Transit   20     |
| Returns   5      |
+------------------+
```

---

## Why Backend Had KPIs

The backend probably calculated KPIs because:

### Option 1: Faster Dashboard

Instead of sending:

```js
10000 parcels
```

to the mobile app and making React Native calculate everything,

the backend sends:

```js
{
  total: 10000,
  delivered: 7500,
  inTransit: 1800,
  returns: 700
}
```

Much faster.

---

### Option 2: Business Analytics

Managers care about:

* delivery success rate
* daily bookings
* monthly revenue
* average delivery time

These are all KPIs.

---

## Since You Removed Backend

You can still use KPIs.

Your current context already has:

```js
getKpi()
```

So your dashboard can do:

```js
const { getKpi } = useParcels();

const kpi = getKpi();

console.log(kpi.total);
console.log(kpi.delivered);
```

Or:

```js
<Text>{kpi.total}</Text>
<Text>{kpi.delivered}</Text>
<Text>{kpi.inTransit}</Text>
<Text>{kpi.returns}</Text>
```

---

## KPIs I Would Add To Your Parcel Project

Since you're building a TCS-style logistics system, these would look professional:

```js
{
  totalParcels: 120,
  deliveredParcels: 90,
  inTransitParcels: 20,
  returnedParcels: 10,
  totalRevenue: 45000,
  expressParcels: 35,
  economyParcels: 50,
  standardParcels: 35
}
```

These are the exact kinds of numbers that make a dashboard look like a real business application rather than just a list of parcels.


### Implementation

Used KPI calculations inside dashboard.


Removed the KPIs because not working properly.
not showing the output., can be added in future.
---

##  Authentication Issues

### Problem

Login functionality was not working.

### Prompt

> Login functionality isn't working, what is the problem? Is it backend?

### response

Not enough info yet — but I can already tell you this: **blaming “backend” immediately is usually wrong.** Login failures in React Native are almost always one of a few basic issues.

Let’s debug it properly instead of guessing.

---

# 🚨 First: what “not working” actually means?

Pick the exact symptom:

### A) ❌ Nothing happens on button press

→ frontend event issue

### B) ❌ API call runs but login fails

→ backend / request / payload issue

### C) ❌ Login succeeds but app doesn’t navigate

→ navigation/state issue

### D) ❌ Works on Postman but not app

→ frontend request issue (MOST COMMON)

---

# 🔥 90% of login bugs are NOT backend

Here’s the real breakdown:

| Problem area              | Likelihood          |
| ------------------------- | ------------------- |
| Wrong API URL             | 🔥 High             |
| Missing JSON headers      | 🔥 High             |
| Wrong request body format | 🔥 High             |
| CORS (web only)           | Medium              |
| Backend actually broken   | Low (unless proven) |

---

# 🧠 Step-by-step debug checklist

## 1. Check API request (MOST IMPORTANT)

```js
const res = await fetch("http://your-api/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    email,
    password,
  }),
});
```

### ❌ Common mistake:

* forgetting `JSON.stringify`
* missing `Content-Type`

---

## 2. Print response (don’t guess)

```js
console.log("STATUS:", res.status);

const data = await res.json();
console.log("LOGIN RESPONSE:", data);
```

If you’re not logging responses → you’re debugging blind.

---

## 3. Test backend separately

Use:

* Postman
* Thunder Client
* curl

If it works there → backend is NOT the problem.

---

## 4. Check error handling

```js
try {
  const res = await fetch(...);

  if (!res.ok) {
    throw new Error("Login failed");
  }

  const data = await res.json();
} catch (err) {
  console.log("ERROR:", err.message);
}
```

---

## 5. Check IP issue (VERY COMMON in React Native)

If you're using:

```
localhost:3000
```

❌ WRONG in mobile

Use:

```
http://192.168.x.x:3000
```

Because:

* mobile cannot access your PC localhost

---

## 6. Navigation bug (silent failure)

Sometimes login works but you don’t see it:

```js
navigation.navigate("Home");
```

If navigation is broken:

* screen name mismatch
* navigator not wrapped properly

---

# ⚠️ Brutal truth

If you’re asking “is it backend?” without checking:

* request payload
* response logs
* network URL

Then you’re guessing, not debugging.

---

# 🚀 I need 3 things to pinpoint your issue exactly

Send me:

1. Your login API code (frontend)
2. Your backend login route (if any)
3. The error or behavior you see

---

Then I’ll tell you EXACTLY where it’s broken — no guessing, no fluff.

### Result

Identified backend issues and removed authentication, because there is not database currently connected to the system.

---
### Buttons not working.....

# Problem
    Showing error on adding person from postman, no output on login screen.
# Prompt

> nothing happens on button press, on postman it says , internal server error,

# response
Good, now we actually have signal. And I’ll be direct:

> This is **not a React Native problem first**. Your backend is already failing (500 Internal Server Error).
> But “nothing happens on button press” is your frontend not handling or logging anything.

So you’ve got **two separate issues stacked together**.

---

# 🚨 What’s actually happening

### 1. Backend problem (PRIMARY)

Postman shows:

> ❌ 500 Internal Server Error

That means:

* request is reaching backend ✔️
* backend is crashing ❌

So yes — backend has a real bug.

---

### 2. Frontend problem (SECONDARY)

You said:

> “nothing happens on button press”

That usually means:

* no `onPress` firing OR
* function runs but no UI feedback OR
* async call failing silently

---

# 🧠 Step 1 — Fix frontend visibility FIRST

Put this inside your login button:

```js id="log1"
const handleLogin = () => {
  console.log("BUTTON PRESSED");
};
```

If you DON’T see this:
👉 your problem is UI / onPress wiring

---

## Correct button example:

```js id="log2"
<TouchableOpacity onPress={handleLogin}>
  <Text>Login</Text>
</TouchableOpacity>
```

or

```js id="log3"
<Button title="Login" onPress={handleLogin} />
```

---

# 🧠 Step 2 — Make sure API call is actually running

```js id="log4"
const handleLogin = async () => {
  console.log("LOGIN STARTED");

  try {
    const res = await fetch("http://YOUR_API/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    console.log("STATUS:", res.status);

    const data = await res.json();
    console.log("DATA:", data);
  } catch (err) {
    console.log("ERROR:", err.message);
  }
};
```

If you don’t see logs → frontend issue
If you see logs but backend fails → backend issue

---

# 🚨 Step 3 — Your REAL problem (backend 500 error)

This is the important part.

A 500 error usually means:

### 🔥 Common backend login failures:

#### 1. ❌ undefined values

```js
const { email, password } = req.body;
```

But frontend sends wrong format → crash

---

#### 2. ❌ DB connection issue

MongoDB / MySQL not connected

---

#### 3. ❌ missing try/catch in backend

```js
app.post("/login", async (req, res) => {
  const user = await User.findOne(...); // crashes here
});
```

---

#### 4. ❌ password compare error

bcrypt compare failing or undefined hash

---

# 🧠 Step 4 — Fast backend debugging

In backend login route, add:

```js id="log5"
console.log("BODY:", req.body);
```

If this prints:

* undefined → frontend issue
* correct data → backend logic issue

---

# ⚠️ Brutal truth

Right now your system is:

* Frontend ❌ not showing state/logs properly
* Backend ❌ crashing (500 error)

So login is failing from BOTH sides, not just one.

---

# 🚀 What you should do next (order matters)

### 1. Fix frontend logging

Make sure button press is detected

### 2. Confirm request is sent properly

Log request + response

### 3. Fix backend 500 error

Check:

* req.body
* DB connection
* password logic
* try/catch blocks

---

# 🔥 If you want real help (not guessing)

Send me:

* backend login route code
* frontend login function
* screenshot or exact Postman error response body

I’ll pinpoint the exact line that is breaking — not theory, actual fix.

# Learning
 added user manually in the code.

---

##  Authentication Removal

### Problem

Backend authentication was unavailable.

### Prompt

> The backend wasn't connecting properly so what will happen after  removing it for now.

### response

Recommended:

* Bypass authentication temporarily
* Allow navigation after Login button press
* Keep project functional while backend is under development

### Implementation

On Login, now directly enters application flow.

---


###  React Native Alert Error

### Problem

Error while using Alert.alert().

### Prompt

> Error in:

```js
Alert.alert('username or password is in-valid');
```

### response

Your syntax is actually valid:

```js
Alert.alert('username or password is in-valid');
```

So if you're getting an error, it's usually one of these:

### 1. Forgot to import Alert

At the top of the file:

```js
import { Alert } from 'react-native';
```

Without this, you'll get:

```txt
Alert is not defined
```

---

### 2. Using Alert in React Native Web

If you're running on web, sometimes React Native's `Alert` behaves differently.

You can test with:

```js
console.log("Invalid credentials");
```

or

```js
window.alert("Username or password is invalid");
```

---

### 3. Typo in the surrounding code

For example:

❌ Wrong

```js
if (loginFailed)
  Alert.alert('username or password is in-valid')
}
```

Missing `{`

---

### 4. Better Alert syntax

React Native usually uses:

```js
Alert.alert(
  "Login Failed",
  "Username or password is invalid"
);
```

Example:

```js
import { Alert } from "react-native";

const handleLogin = () => {
  Alert.alert(
    "Login Failed",
    "Username or password is invalid"
  );
};
```

---

To identify the exact problem, send:

1. The **full error message**
2. The code around the `Alert.alert(...)` line (10-20 lines before and after it)

Then I can tell you the exact cause in seconds.


### Learning

Proper Alert component usage:

 if (email === "admin@tcs.com" && password === "123456") {
    login();
    navigation.replace("Main");
  } else {
    alert(" Invalid email or password");
   setEmail("");
    setPassword("");
  }


---

##  Home Screen Design

### Problem

Need a simple front screen for TCS application.

### Prompt

> Front screen simple design for TCS.

### response

For a **TCS Parcel Management App**, don't overdesign the front screen. Most student projects waste space on fancy UI and forget functionality.

A clean home screen could look like this:

```text
--------------------------------
        TCS EXPRESS
   Fast & Reliable Delivery
--------------------------------

📦 Track Parcel
[ Enter AWB Number ]
[ Track Now ]

--------------------------------

📋 Quick Actions

[ Book Parcel ]
[ Track Parcel ]

[ Dashboard ]
[ Branches ]

--------------------------------

📊 Today's Summary

Total Parcels: 120
In Transit: 35
Delivered: 80
Returns: 5

--------------------------------

Recent Parcels

TCS100000001
In Transit

TCS100000002
Delivered

--------------------------------
```

### React Native Layout Structure

```text
ScrollView
 ├── Header
 │     ├── Logo
 │     └── Tagline
 │
 ├── Tracking Card
 │     ├── TextInput
 │     └── Track Button
 │
 ├── Quick Actions Grid
 │     ├── Book Parcel
 │     ├── Track Parcel
 │     ├── Dashboard
 │     └── Branches
 │
 │
 └── Recent Parcels List
```

### Suggested Colors

TCS branding style:

```js
const COLORS = {
  primary: "#0066CC",
  secondary: "#FFCC00",
  white: "#FFFFFF",
  background: "#F5F7FA",
};
```

### Features I'd put on the Home Screen

1. Track Parcel (most important)
2. Book Parcel
3. Dashboard KPIs
4. Recent Parcels
5. Branch Locator
6. Delivery Status Overview

This is simple, professional, and enough for a TCS parcel management project.

### Implementation

Used as design reference for home page.

---

##  Navigation Bar Issue.....

### Problem

Navbar was not showing on all screens.

### Prompt

> Navbar isn't showing on all screens.

### response

Bro, I can't tell why the navbar isn't showing **without seeing your navigation code**.

In React Native, this usually happens for one of these reasons:

### 1. Screen is NOT inside the Tab Navigator

❌ Wrong:

```js id="a1"
<Stack.Screen name="Home" component={HomeScreen} />
<Stack.Screen name="Track" component={TrackScreen} />
```

Only screens inside the tab navigator get the bottom navbar.

---

### 2. You're navigating outside the tabs

Example:

```js id="a2"
navigation.navigate("Booking");
```

But `Booking` is registered in the Stack instead of Tabs.

Structure should be:

```js id="a3"
Stack
 ├─ Login
 └─ MainTabs
      ├─ Home
      ├─ Booking
      ├─ Track
      └─ Dashboard
```

After login:

```js id="a4"
navigation.replace("MainTabs");
```

---

### 3. You hid the tab bar

Check for:

```js id="a5"
tabBarStyle: {
  display: "none"
}
```

or

```js id="a6"
options={{
  tabBarStyle: { display: "none" }
}}
```

---

### 4. You're opening screens from Stack instead of Tabs

Common mistake:

```js id="a7"
<Tab.Screen name="Home" component={HomeScreen} />

<Stack.Screen
  name="Dashboard"
  component={DashboardScreen}
/>
```

When navigating to Dashboard:

```js id="a8"
navigation.navigate("Dashboard");
```

The tab bar disappears because Dashboard belongs to Stack, not Tabs.

---

### 5. Using `navigation.replace()`

Sometimes:

```js id="a9"
navigation.replace("Dashboard");
```

replaces the entire navigator and removes tabs.

---

### What I need

Send me:

* `App.js`
* `Navigation.js` (or wherever you created Stack/Tab navigation)
* The screen where navbar disappears

Then I can point to the exact line causing it. Right now we'd just be guessing.

### Learning

Improved understanding of React Navigation structure.
added navbar on every screen.
---

##  State Management Decision.....

### Problem

Need to choose between useState and Context API.

### Prompt

> useState or ContextApi

### response

Use Context API for:

* Parcels
* Bookings
* Dashboard KPIs

Use useState for:

* Inputs
* Search fields
* Loading states

### Implementation

Continued using Context API for shared parcel data and UseState() for  Sender , Reciver Name, Phone no., Reciver's Address,  Parcel Weight and Service types.
---

