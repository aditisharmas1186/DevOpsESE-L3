import os
from flask import Flask, render_template
from datetime import datetime

app = Flask(__name__)

# Get the environment name from an environment variable. Default to 'Development' if not set.
ENVIRONMENT = os.environ.get("ENVIRONMENT", "Development")

# Sample student data - in a real application, this would come from a database
STUDENTS = [
    {
        "id": "001",
        "name": "John Smith",
        "grade": "A",
        "course": "Computer Science",
        "attendance": 95,
        "assignments_completed": 15,
        "assignments_total": 18,
        "status": "Active",
        "email": "john.smith@example.com",
        "gpa": 3.8,
        "projects_completed": 3,
        "last_active": "2025-11-02",
        "skills": ["Python", "Java", "SQL"],
    },
    {
        "id": "002",
        "name": "Emma Wilson",
        "grade": "A+",
        "course": "Data Science",
        "attendance": 98,
        "assignments_completed": 17,
        "assignments_total": 18,
        "status": "Active",
        "email": "emma.wilson@example.com",
        "gpa": 4.0,
        "projects_completed": 4,
        "last_active": "2025-11-03",
        "skills": ["Python", "R", "Machine Learning"],
    },
    {
        "id": "003",
        "name": "Michael Brown",
        "grade": "B+",
        "course": "Machine Learning",
        "attendance": 88,
        "assignments_completed": 14,
        "assignments_total": 18,
        "status": "Active",
        "email": "michael.brown@example.com",
        "gpa": 3.5,
        "projects_completed": 2,
        "last_active": "2025-11-01",
        "skills": ["Python", "TensorFlow", "Neural Networks"],
    },
    {
        "id": "004",
        "name": "Sarah Johnson",
        "grade": "A",
        "course": "Web Development",
        "attendance": 92,
        "assignments_completed": 16,
        "assignments_total": 18,
        "status": "Active",
        "email": "sarah.johnson@example.com",
        "gpa": 3.9,
        "projects_completed": 5,
        "last_active": "2025-11-03",
        "skills": ["JavaScript", "React", "Node.js"],
    },
    {
        "id": "005",
        "name": "David Lee",
        "grade": "A-",
        "course": "Cybersecurity",
        "attendance": 94,
        "assignments_completed": 15,
        "assignments_total": 18,
        "status": "Active",
        "email": "david.lee@example.com",
        "gpa": 3.7,
        "projects_completed": 3,
        "last_active": "2025-11-02",
        "skills": ["Network Security", "Python", "Cryptography"],
    },
    {
        "id": "006",
        "name": "Lisa Chen",
        "grade": "A",
        "course": "Mobile Development",
        "attendance": 96,
        "assignments_completed": 17,
        "assignments_total": 18,
        "status": "Active",
        "email": "lisa.chen@example.com",
        "gpa": 3.9,
        "projects_completed": 4,
        "last_active": "2025-11-03",
        "skills": ["Swift", "Kotlin", "Flutter"],
    },
    {
        "id": "007",
        "name": "James Wilson",
        "grade": "B",
        "course": "Cloud Computing",
        "attendance": 85,
        "assignments_completed": 13,
        "assignments_total": 18,
        "status": "On Leave",
        "email": "james.wilson@example.com",
        "gpa": 3.2,
        "projects_completed": 2,
        "last_active": "2025-10-28",
        "skills": ["AWS", "Azure", "Docker"],
    },
    {
        "id": "008",
        "name": "Maria Garcia",
        "grade": "A+",
        "course": "AI Engineering",
        "attendance": 99,
        "assignments_completed": 18,
        "assignments_total": 18,
        "status": "Active",
        "email": "maria.garcia@example.com",
        "gpa": 4.0,
        "projects_completed": 6,
        "last_active": "2025-11-03",
        "skills": ["Python", "Deep Learning", "Computer Vision"],
    },
]


@app.route("/")
def index():
    # Calculate some statistics
    total_students = len(STUDENTS)
    avg_attendance = sum(student["attendance"] for student in STUDENTS) / total_students
    total_assignments = STUDENTS[0]["assignments_total"]
    avg_completion = (
        sum(
            student["assignments_completed"] / student["assignments_total"] * 100
            for student in STUDENTS
        )
        / total_students
    )

    return render_template(
        "index.html",
        environment=ENVIRONMENT,
        datetime=datetime,
        students=STUDENTS,
        stats={
            "total_students": total_students,
            "avg_attendance": round(avg_attendance, 1),
            "total_assignments": total_assignments,
            "avg_completion": round(avg_completion, 1),
        },
    )


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
