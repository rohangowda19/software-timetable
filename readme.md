# 🌊 Automated Timetable Generator
### by The Null Pointers

[![Python](https://img.shields.io/badge/python-3.12+-blue.svg?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Pandas](https://img.shields.io/badge/pandas-2.0+-150458.svg?style=for-the-badge&logo=pandas&logoColor=white)](https://pandas.pydata.org/)
[![Success Rate](https://img.shields.io/badge/Success_Rate-96.9%25-06b6d4.svg?style=for-the-badge)](https://github.com/TheNullPointers)
[![Tests](https://img.shields.io/badge/Tests-29%2F29_Passing-10b981.svg?style=for-the-badge)](https://github.com/TheNullPointers)

> **Empowering academic scheduling with smart, conflict-free automation.**
> *A comprehensive solution for IIIT Dharwad (CSE, DSAI, ECE).*

---

## 🚀 Quick Start

**No installation required to view!**
Just open [`home.html`](home.html) in your browser to explore the generated timetables and seating charts.

**To generate new schedules from your own data:**
1.  **Run the App:**
    ```bash
    python app.py
    ```
2.  **Open Dashboard:** Go to [http://localhost:5001/dashboard.html](http://localhost:5001/dashboard.html)
3.  **Upload & Go:** Drag and drop your CSV files.

---

## ✨ Features at a Glance

### 🎨 Modern "Oceanic Future" UI
-   **New Theme:** sleek **Cyan & Blue** gradient aesthetic (`#00d2ff` → `#3a7bd5`).
-   **Typography:** Unified **"Outfit"** font for a premium, readable experience.
-   **Glassmorphism:** Frosted glass elements, smooth transitions, and responsive design.

### 📅 Intelligent Daily Scheduler
-   **Conflict-Free:** 0% overlap in faculty, rooms, or student groups.
-   **High Automation:** 96.9% success rate (563/582 sessions automated).
-   **Smart Logic:** Handles labs (2hrs), tutorials, and elective rotations automatically.

### 📝 Exam & Seating System
-   **Anti-Rotation Seating:** Advanced algorithms ensure no two students writing the same exam sit adjacent.
-   **Capacity Optimization:** Efficiently fills 18 classrooms (78-96 seats each).
-   **Scale:** Manages **1,800+ students** and **58 courses** across 9 exam days.

### ✅ Robust Quality Assurance
-   **100% Test Pass Rate:** 29 comprehensive unit tests executing in <0.2s.
-   **Visual Reports:** Beautiful HTML viewers for timetables, seating charts, and test results.

---

## 🛠️ Installation

If you are a developer looking to contribute or run the system manually:

```bash
# 1. Clone the repository
git clone https://github.com/TheNullPointers/Automated-TimeTable-IIIT-Dharwad.git
cd Automated-TimeTable-IIIT-Dharwad

# 2. Install dependencies
pip install -r requirements.txt  # or just pip install pandas flask flask-cors
```

### Manual Generation (CLI)

```bash
# Generate Daily Timetables
cd scheduler
python generator.py

# Generate Exam Schedules
cd ../archive/exam_scheduler/src
python exam_scheduler.py
```

---

## 📊 Performance Metrics

| Metric | Value | Details |
| :--- | :--- | :--- |
| **Success Rate** | **96.9%** | 563/582 sessions scheduled automatically. |
| **Generation Time** | **< 30s** | For complete 18-timetable set. |
| **Test Suite** | **29 Tests** | Covering constraints, conflicts, and data integrity. |
| **Seating Charts** | **324** | Zero adjacency conflicts generated. |

---

## 📂 Project Structure

```text
📦 Automated-TimeTable-IIIT-Dharwad
 ┣ 📜 app.py                      # Flask Server (Uploads & Web Dashboard)
 ┣ 📜 home.html                   # Main Entry Point
 ┣ 📂 scheduler/                  # Daily Timetable System
 ┃ ┣ 📜 generator.py              # Core Scheduling Logic
 ┃ ┣ 📜 converter.py              # CSV to HTML Converter
 ┃ ┗ 📂 web_reports/              # Generated HTML Timetables
 ┣ 📂 archive/exam_scheduler/     # Exam System
 ┃ ┣ 📜 exam_config.html          # Configuration UI
 ┃ ┗ 📂 outputs/                  # Exam Schedules & Seating Charts
 ┗ 📂 test_cases/                 # Unit Testing Suite
```

---

## 👨‍💻 The Null Pointers Team

Built with ❤️ for **Software Design Tools and Techniques (2024-2025)**.

-   **Focus:** Automation, Reliability, and User Experience.
-   **Status:** Production Ready (v3.1)

If you find this project helpful, please give it a ⭐ on GitHub!

[Report Bug](https://github.com/TheNullPointers) • [Request Feature](https://github.com/TheNullPointers)
