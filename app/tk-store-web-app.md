## 

# 👤 1. Customer Panel (User Side)

## 🏠 Dashboard

- Show total number of requests
- Show request summary:
    - Pending
    - Completed
    - Rejected

---

## 📱 Mobile Recharge Page

**User Inputs:**

- Mobile Number
- Operator (Dropdown):
    - Grameenphone
    - Banglalink
    - Robi
    - Airtel
    - Teletalk
    - Skitto
- Amount

👉 On submit → Send request to Admin Panel

---

## 💸 Balance Transfer Page (bKash ↔ Nagad)

**Transfer Options:**

- bKash → Nagad
- Nagad → bKash

**User Inputs:**

- Sender Number
- Receiver Number
- Amount

---

## 💡 Pay Bill Page

**Bill Types:**

- Electricity Bill
- WiFi Bill

**User Inputs:**

- Account Number / Bill ID
- Amount
- Optional Screenshot Upload

---

## 📜 My Requests Page

Display all user requests in a table:

**Columns:**

- Type (Recharge / Bill / Transfer)
- Number / Account Info
- Amount
- Status:
    - Pending
    - Completed
    - Rejected
- Payment Status:
    - Paid
    - Unpaid

---

# ⚙️ Tech Stack (Recommended)

- **Frontend:** Next.js
- **UI Framework:** Tailwind CSS
- **Backend:** Supabase
- **Authentication:** Supabase Auth
- **File Upload:** Supabase Storage
# 🎨 UI Idea (Customer Side)

- Clean and minimal dashboard design
- Large action buttons for better UX:
    - 📱 Recharge
    - 💸 Transfer
    - 💡 Pay Bill