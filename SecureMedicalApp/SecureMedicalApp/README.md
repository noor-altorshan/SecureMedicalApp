# Secure Medical Results Portal 

This is a secure web application developed for the **Application Security** course. It demonstrates secure coding practices by allowing Doctors (Admins) to upload encrypted medical results and Patients (Users) to view them securely.

---

##  Security Features
1. **Authentication:** Secure Login & Registration using `JWT` & `Bcrypt`.
2. **Authorization:** Role-Based Access Control (Admin vs Patient).
3. **Encryption:** All medical results are encrypted using **AES** before storage.
4. **Input Validation:** Strict validation against weak passwords and injections.
5. **Protection:** Rate Limiting (to prevent DoS) and Helmet (Secure Headers).

---

##  Step-by-Step Installation

### 1. Prerequisites
- Install [Node.js](https://nodejs.org/)
- Install [MongoDB Community Server](https://www.mongodb.com/try/download/community)

### 2. Setup the Project
Open your terminal in the project folder and run:
```bash
npm install