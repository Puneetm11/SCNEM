# ◈ SCNEM — Smart College Night Exit Monitoring System

> A Software Engineering project following the **Waterfall Model**  
> Stack: **Node.js · Express · EJS · SQLite**  
> Architecture: **3-Tier MVC**

---

## Quick Start

```bash
npm install
npm start
# Open http://localhost:3000
```

## Demo Credentials

| Role    | Email                  | Password     |
|---------|------------------------|--------------|
| Admin   | admin@college.edu      | Admin@123    |
| Student | arjun@college.edu      | Student@123  |
| Guard   | guard@college.edu      | Guard@123    |

## Waterfall Phases

| Phase | Deliverable                        | Location                        |
|-------|------------------------------------|---------------------------------|
| 1     | SRS — Requirements Analysis        | docs/FULL_PROJECT_DOCUMENTATION |
| 2     | System Design + ER Diagram         | docs/FULL_PROJECT_DOCUMENTATION |
| 3     | Implementation (MVC Source Code)   | app.js, routes/, controllers/,  |
|       |                                    | models/, services/, views/      |
| 4     | Test Cases (30 test scenarios)     | docs/FULL_PROJECT_DOCUMENTATION |
| 5     | Deployment Guide                   | docs/FULL_PROJECT_DOCUMENTATION |
| 6     | Maintenance & Future Work          | docs/FULL_PROJECT_DOCUMENTATION |

## Features

- ✅ Session-based student & admin login
- ✅ Role-based access (Student / Admin / Guard)
- ✅ Night exit request submission
- ✅ Admin approval / rejection with remarks
- ✅ QR code generation on approval
- ✅ Late exit auto-detection (after 10 PM) + warden alert
- ✅ Gate QR verification (exit/entry auto-detection)
- ✅ Activity log (all gate scans)
- ✅ Alert centre for admin
- ✅ Dark / Light mode toggle
- ✅ Fully responsive design
