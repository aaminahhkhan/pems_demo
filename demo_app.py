"""Standalone 100% fake-data demo server for PEMS Academy portfolio & screenshots.
Zero Supabase connection. Zero real student/family data. Safe for public demos.
"""
import copy
from datetime import date
from flask import Flask, jsonify, redirect, render_template, request, send_from_directory, session

app = Flask(__name__, template_folder="templates", static_folder="static")
app.secret_key = "demo-only-secret-key"

DEMO_HALLS = ["Hall 1", "Hall 2"]

DEMO_FAMILIES = [
    {
        "id": "demo-fam-1",
        "guardian_name": "Tariq Mehmood",
        "guardian_phone": "03001112233",
        "address": "Street 4, Model Town",
        "custom_monthly_fee": 5500,
        "custom_due_day": 5,
        "password": "DEMO-1234",
        "parent_pin": "1234",
        "has_logged_in": True,
        "push_subscribed": True,
        "push_devices": 2,
        "last_login_at": "2026-12-03T07:30:00Z",
        "students": [
            {"id": "demo-st-1", "family_id": "demo-fam-1", "name": "Hamza Tariq", "class_level": "Class 10", "school_name": "City Grammar School", "hall_name": "Hall 1", "is_active": True, "subjects_mode": "ALL", "selected_subjects": []},
            {"id": "demo-st-2", "family_id": "demo-fam-1", "name": "Ayesha Tariq", "class_level": "Class 7", "school_name": "City Grammar School", "hall_name": "Hall 2", "is_active": True, "subjects_mode": "ALL", "selected_subjects": []},
        ],
    },
    {
        "id": "demo-fam-2",
        "guardian_name": "Imran Siddiqui",
        "guardian_phone": "03214445566",
        "address": "Block B, Johar Town",
        "custom_monthly_fee": 3500,
        "custom_due_day": 5,
        "password": "DEMO-5678",
        "parent_pin": "1234",
        "has_logged_in": True,
        "push_subscribed": True,
        "push_devices": 1,
        "last_login_at": "2026-12-02T18:10:00Z",
        "students": [
            {"id": "demo-st-3", "family_id": "demo-fam-2", "name": "Bilal Imran", "class_level": "Class 9", "school_name": "Beacon Public High", "hall_name": "Hall 1", "is_active": True, "subjects_mode": "ALL", "selected_subjects": []},
        ],
    },
    {
        "id": "demo-fam-3",
        "guardian_name": "Kamran Qureshi",
        "guardian_phone": "03337778899",
        "address": "Phase 2, Gulberg",
        "custom_monthly_fee": 6000,
        "custom_due_day": 5,
        "password": "DEMO-9012",
        "parent_pin": "1234",
        "has_logged_in": True,
        "push_subscribed": False,
        "push_devices": 0,
        "last_login_at": "2026-12-02T16:40:00Z",
        "students": [
            {"id": "demo-st-4", "family_id": "demo-fam-3", "name": "Zainab Kamran", "class_level": "Pre-9th", "school_name": "Allied Academy", "hall_name": "Hall 1", "is_active": True, "subjects_mode": "ALL", "selected_subjects": []},
            {"id": "demo-st-5", "family_id": "demo-fam-3", "name": "Umer Kamran", "class_level": "Class 5", "school_name": "Allied Academy", "hall_name": "Hall 2", "is_active": True, "subjects_mode": "ALL", "selected_subjects": []},
        ],
    },
    {
        "id": "demo-fam-4",
        "guardian_name": "Nadia Farooq",
        "guardian_phone": "03459990011",
        "address": "Lane 9, Garden Town",
        "custom_monthly_fee": 3000,
        "custom_due_day": 10,
        "password": "DEMO-3456",
        "parent_pin": "1234",
        "has_logged_in": False,
        "push_subscribed": False,
        "push_devices": 0,
        "last_login_at": None,
        "students": [
            {"id": "demo-st-6", "family_id": "demo-fam-4", "name": "Hira Farooq", "class_level": "Class 8", "school_name": "Crescent School", "hall_name": "Hall 2", "is_active": True, "subjects_mode": "ALL", "selected_subjects": []},
        ],
    },
    {
        "id": "demo-fam-5",
        "guardian_name": "Salman Raza",
        "guardian_phone": "03126667788",
        "address": "House 14, Satellite Town",
        "custom_monthly_fee": 4500,
        "custom_due_day": 5,
        "password": "DEMO-7890",
        "parent_pin": "1234",
        "has_logged_in": True,
        "push_subscribed": True,
        "push_devices": 1,
        "last_login_at": "2026-12-03T08:00:00Z",
        "students": [
            {"id": "demo-st-7", "family_id": "demo-fam-5", "name": "Saad Salman", "class_level": "Class 10", "school_name": "National High", "hall_name": "Hall 1", "is_active": True, "subjects_mode": "ALL", "selected_subjects": []},
            {"id": "demo-st-8", "family_id": "demo-fam-5", "name": "Mahnoor Salman", "class_level": "Class 4", "school_name": "National High", "hall_name": "Hall 2", "is_active": True, "subjects_mode": "ALL", "selected_subjects": []},
        ],
    },
]

DEMO_STATUSES = {
    "demo-st-1": "PRESENT",
    "demo-st-2": "PRESENT",
    "demo-st-3": "LEAVE",
    "demo-st-4": "PRESENT",
    "demo-st-5": "ABSENT",
    "demo-st-6": "PRESENT",
    "demo-st-7": "PRESENT",
    "demo-st-8": "PRESENT",
}

DEMO_PAID_FAMILIES = {"demo-fam-2", "demo-fam-5"}

DEMO_ANNOUNCEMENTS = [
    {"id": "ann-1", "title": "Winter Timing Update", "message": "Assalam-o-Alaikum, evening classes will run from 3:30 PM to 6:30 PM starting Monday.", "target_class": "ALL", "created_at": "2026-12-02T10:00:00Z"},
    {"id": "ann-2", "title": "Class 10 Physics Test", "message": "Chapter 12 Geometrical Optics test will be held this Friday. Please ensure full preparation.", "target_class": "Class 10", "created_at": "2026-12-01T14:30:00Z"},
]

DEMO_QUIZZES = [
    {"id": "quiz-1", "title": "Chapter 3 Electricity Quiz", "class_level": "Class 10", "subject": "Physics", "total_marks": 20, "quiz_date": "2026-12-01", "created_at": "2026-12-01T12:00:00Z"},
    {"id": "quiz-2", "title": "Algebraic Expressions Test", "class_level": "Class 7", "subject": "Mathematics", "total_marks": 25, "quiz_date": "2026-11-28", "created_at": "2026-11-28T12:00:00Z"},
]

DEMO_SETTINGS = {
    "id": 1,
    "online_extra_fee": 200,
    "jazzcash_title": "PEMS ACADEMY DEMO",
    "jazzcash_number": "03000000000",
    "easypaisa_title": "PEMS ACADEMY DEMO",
    "easypaisa_number": "03450000000",
}


def all_students():
    out = []
    for f in DEMO_FAMILIES:
        for s in f["students"]:
            out.append({**s, "guardian_name": f["guardian_name"], "guardian_phone": f["guardian_phone"]})
    return out


@app.route("/health")
def health():
    return jsonify({"status": "ok", "mode": "demo"})


@app.route("/sw.js")
def sw():
    return send_from_directory("static", "sw.js", mimetype="application/javascript")


@app.route("/")
def index():
    return render_template("index.html", user_role="admin", teacher_name="Admin (Demo)")


@app.route("/teacher")
def teacher():
    return render_template("teacher_portal.html", user_role="teacher", teacher_name="Ms. Amina (Demo)")


@app.route("/parent")
@app.route("/portal")
def parent():
    return render_template("parent_portal.html")


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        return redirect("/")
    return render_template("login.html", error=None, next_url="/", teacher_names=["Amina", "Khadija", "Abdullah"])


@app.route("/logout")
def logout():
    session.clear()
    return redirect("/login")


@app.route("/api/stats")
@app.route("/api/dashboard/stats")
def stats():
    sts = all_students()
    return jsonify({
        "total_students": len(sts),
        "total_families": len(DEMO_FAMILIES),
        "present_today": sum(1 for s in sts if DEMO_STATUSES.get(s["id"]) == "PRESENT"),
        "absent_today": sum(1 for s in sts if DEMO_STATUSES.get(s["id"]) == "ABSENT"),
        "defaulters_count": 0,
        "online_extra_fee": 200,
    })


@app.route("/api/halls", methods=["GET", "POST"])
def halls():
    sts = all_students()
    counts = {h: sum(1 for s in sts if s["hall_name"] == h) for h in DEMO_HALLS}
    return jsonify({"halls": DEMO_HALLS, "counts": counts})


@app.route("/api/attendance", methods=["GET", "POST"])
def attendance():
    if request.method == "POST":
        for rec in (request.json or {}).get("records", []):
            DEMO_STATUSES[rec["student_id"]] = rec["status"]
        return jsonify({"success": True, "count": len((request.json or {}).get("records", []))})
    hall = request.args.get("hall", "ALL")
    rows = []
    for s in all_students():
        if hall != "ALL" and s["hall_name"] != hall:
            continue
        rows.append({
            "student_id": s["id"],
            "name": s["name"],
            "class_level": s["class_level"],
            "hall_name": s["hall_name"],
            "guardian_name": s["guardian_name"],
            "guardian_phone": s["guardian_phone"],
            "status": DEMO_STATUSES.get(s["id"], "PRESENT"),
            "marked_by": "Ms. Amina",
        })
    return jsonify(rows)


@app.route("/api/attendance/hall-status")
def hall_status():
    return jsonify({
        "date": request.args.get("date", "2026-12-03"),
        "halls": [
            {"hall_name": "Hall 1", "total": 4, "saved": 4, "present": 3, "leave": 1, "absent": 0, "status": "DONE", "marked_by": ["Khadija (Demo)"]},
            {"hall_name": "Hall 2", "total": 4, "saved": 4, "present": 3, "leave": 0, "absent": 1, "status": "DONE", "marked_by": ["Abdullah (Demo)"]},
        ],
    })


@app.route("/api/teacher/notifications")
def teacher_notifs():
    return jsonify({
        "notifications": [
            {"id": "tn-1", "kind": "reminder", "title": "PEMS Academy — Attendance Reminder", "body": "Assalam-o-Alaikum, please take today's hall attendance now!", "created_at": "2026-12-03T11:35:00Z"},
            {"id": "tn-2", "kind": "announcement", "title": "Winter Timing Update", "body": "Evening classes will run from 3:30 PM to 6:30 PM starting Monday.", "created_at": "2026-12-02T10:00:00Z"},
        ]
    })


@app.route("/api/teacher-reminder-settings", methods=["GET", "POST"])
def teacher_rem_settings():
    if request.method == "POST":
        data = request.json or {}
        return jsonify({"enabled": bool(data.get("enabled", True)), "time": data.get("time", "16:35")})
    return jsonify({"enabled": True, "time": "16:35", "subscribed_devices": 2, "subscribed_teachers": ["Khadija (Demo)", "Abdullah (Demo)"]})


@app.route("/api/teacher-reminder/send-now", methods=["POST"])
def teacher_rem_now():
    return jsonify({"sent": 2, "failed": 0, "total_devices": 2})


@app.route("/api/families")
def families():
    return jsonify(DEMO_FAMILIES)


@app.route("/api/fees")
def fees():
    month = request.args.get("month") or "2026-12"
    rows = []
    for f in DEMO_FAMILIES:
        paid = f["id"] in DEMO_PAID_FAMILIES
        rows.append({
            "family_id": f["id"],
            "guardian_name": f["guardian_name"],
            "guardian_phone": f["guardian_phone"],
            "children_count": len(f["students"]),
            "children_names": ", ".join(s["name"] for s in f["students"]),
            "base_fee": f["custom_monthly_fee"],
            "online_fee": f["custom_monthly_fee"] + 200,
            "online_surcharge": 200,
            "custom_due_day": f["custom_due_day"],
            "due_day": f["custom_due_day"],
            "status": "PAID" if paid else "PENDING",
            "billing_mode": "FAMILY",
            "amount_paid": f["custom_monthly_fee"] if paid else 0,
            "balance_due": 0 if paid else f["custom_monthly_fee"],
            "payment_method": "JAZZCASH" if paid else None,
            "is_overdue": False,
            "days_overdue": 0,
            "student_payments": [],
        })
    return jsonify({"month": month, "month_year": "December 2026", "fees": rows, "student_invoice_schema_ready": False})


@app.route("/api/fees/mark-paid", methods=["POST"])
def mark_paid():
    data = request.json or {}
    fid = data.get("family_id")
    if data.get("status") == "PAID":
        DEMO_PAID_FAMILIES.add(fid)
    else:
        DEMO_PAID_FAMILIES.discard(fid)
    return jsonify({"success": True})


@app.route("/api/announcements")
def announcements():
    return jsonify(DEMO_ANNOUNCEMENTS)


@app.route("/api/announcement-templates")
def ann_templates():
    return jsonify([
        {"id": "t1", "label": "Rainy Day Off", "icon": "🌧️", "title": "Rainy Day Holiday", "message": "Assalam-o-Alaikum, PEMS Academy is off today due to rain."},
        {"id": "t2", "label": "Test Reminder", "icon": "📝", "title": "Weekly Test Tomorrow", "message": "Assalam-o-Alaikum, please ensure your child prepares for tomorrow's test."},
    ])


@app.route("/api/quizzes")
def quizzes():
    return jsonify(DEMO_QUIZZES)


@app.route("/api/settings")
def settings():
    return jsonify(DEMO_SETTINGS)


@app.route("/api/sunday-schedule")
def sunday_schedule():
    return jsonify([])


@app.route("/api/parent/push/public-key")
def push_key():
    return jsonify({"enabled": False, "public_key": ""})


@app.route("/api/parent/notifications")
def parent_notifs():
    return jsonify({
        "notifications": [
            {"id": "n1", "kind": "announcement", "title": "PEMS Academy — Winter Timing Update", "body": "Evening classes will run from 3:30 PM to 6:30 PM starting Monday.", "created_at": "2026-12-02T10:00:00Z"},
            {"id": "n2", "kind": "fee", "title": "PEMS Academy — Fee Reminder", "body": "December 2026 tuition fee (Rs. 5,500) is due on the 5th.", "created_at": "2026-12-01T09:00:00Z"},
        ]
    })


@app.route("/api/parent/login", methods=["POST"])
def parent_login():
    fam = copy.deepcopy(DEMO_FAMILIES[0])
    return jsonify({
        "family": fam,
        "students": fam["students"],
        "fee_info": {
            "month_year": "December 2026",
            "base_fee": 5500,
            "online_fee": 5700,
            "online_surcharge": 200,
            "due_day": 5,
            "status": "PENDING",
            "billing_mode": "FAMILY",
            "amount_paid": 0,
            "balance_due": 5500,
            "is_overdue": False,
            "days_overdue": 0,
            "payment_method": None,
            "transaction_ref": None,
        },
        "settings": DEMO_SETTINGS,
        "announcements": DEMO_ANNOUNCEMENTS,
    })


@app.route("/api/student/<student_id>/details")
def student_details(student_id):
    # Realistic fake November/December attendance calendar with Present, Leave & Absent
    cal = [
        {"attendance_date": "2026-12-03", "status": "PRESENT"},
        {"attendance_date": "2026-12-02", "status": "PRESENT"},
        {"attendance_date": "2026-12-01", "status": "LEAVE"},
        {"attendance_date": "2026-11-30", "status": "PRESENT"},
        {"attendance_date": "2026-11-28", "status": "PRESENT"},
        {"attendance_date": "2026-11-27", "status": "ABSENT"},
        {"attendance_date": "2026-11-26", "status": "PRESENT"},
        {"attendance_date": "2026-11-25", "status": "PRESENT"},
        {"attendance_date": "2026-11-24", "status": "PRESENT"},
        {"attendance_date": "2026-11-23", "status": "PRESENT"},
        {"attendance_date": "2026-11-21", "status": "LEAVE"},
        {"attendance_date": "2026-11-20", "status": "PRESENT"},
        {"attendance_date": "2026-11-19", "status": "PRESENT"},
        {"attendance_date": "2026-11-18", "status": "PRESENT"},
    ]
    scores = [
        {"marks_obtained": 19, "teacher_remark": "Excellent work in numericals!", "quizzes": {"title": "Chapter 3 Electricity Quiz", "total_marks": 20}},
        {"marks_obtained": 23, "teacher_remark": "Keep it up!", "quizzes": {"title": "Algebraic Expressions Test", "total_marks": 25}},
    ]
    return jsonify({"attendance": cal, "scores": scores, "announcements": DEMO_ANNOUNCEMENTS})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5055, debug=False)
