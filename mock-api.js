// PEMS Academy — Static GitHub Pages In-Memory Mock API (100% Fake Demo Data)
// Intercepts /api/* fetch calls in the browser so the full interactive Admin, Teacher,
// and Parent portals run directly on GitHub Pages with zero backend or real data.
(function () {
  const realFetch = window.fetch.bind(window);

  const DEMO_HALLS = ["Hall 1", "Hall 2"];
  const DEMO_FAMILIES = [
    {
      id: "demo-fam-1",
      guardian_name: "Tariq Mehmood",
      guardian_phone: "03001112233",
      address: "Street 4, Model Town",
      custom_monthly_fee: 5500,
      custom_due_day: 5,
      password: "DEMO-1234",
      parent_pin: "1234",
      has_logged_in: true,
      push_subscribed: true,
      push_devices: 2,
      last_login_at: "2026-12-03T07:30:00Z",
      students: [
        { id: "demo-st-1", family_id: "demo-fam-1", name: "Hamza Tariq", class_level: "Class 10", school_name: "City Grammar School", hall_name: "Hall 1", is_active: true, subjects_mode: "ALL", selected_subjects: [], custom_monthly_fee: 3000 },
        { id: "demo-st-2", family_id: "demo-fam-1", name: "Ayesha Tariq", class_level: "Class 7", school_name: "City Grammar School", hall_name: "Hall 2", is_active: true, subjects_mode: "ALL", selected_subjects: [], custom_monthly_fee: 2500 },
      ],
    },
    {
      id: "demo-fam-2",
      guardian_name: "Imran Siddiqui",
      guardian_phone: "03214445566",
      address: "Block B, Johar Town",
      custom_monthly_fee: 3500,
      custom_due_day: 5,
      password: "DEMO-5678",
      parent_pin: "1234",
      has_logged_in: true,
      push_subscribed: true,
      push_devices: 1,
      last_login_at: "2026-12-02T18:10:00Z",
      students: [
        { id: "demo-st-3", family_id: "demo-fam-2", name: "Bilal Imran", class_level: "Class 9", school_name: "Beacon Public High", hall_name: "Hall 1", is_active: true, subjects_mode: "ALL", selected_subjects: [], custom_monthly_fee: 3500 },
      ],
    },
    {
      id: "demo-fam-3",
      guardian_name: "Kamran Qureshi",
      guardian_phone: "03337778899",
      address: "Phase 2, Gulberg",
      custom_monthly_fee: 6000,
      custom_due_day: 5,
      password: "DEMO-9012",
      parent_pin: "1234",
      has_logged_in: true,
      push_subscribed: false,
      push_devices: 0,
      last_login_at: "2026-12-02T16:40:00Z",
      students: [
        { id: "demo-st-4", family_id: "demo-fam-3", name: "Zainab Kamran", class_level: "Pre-9th", school_name: "Allied Academy", hall_name: "Hall 1", is_active: true, subjects_mode: "ALL", selected_subjects: [], custom_monthly_fee: 3500 },
        { id: "demo-st-5", family_id: "demo-fam-3", name: "Umer Kamran", class_level: "Class 5", school_name: "Allied Academy", hall_name: "Hall 2", is_active: true, subjects_mode: "ALL", selected_subjects: [], custom_monthly_fee: 2500 },
      ],
    },
    {
      id: "demo-fam-4",
      guardian_name: "Nadia Farooq",
      guardian_phone: "03459990011",
      address: "Lane 9, Garden Town",
      custom_monthly_fee: 3000,
      custom_due_day: 10,
      password: "DEMO-3456",
      parent_pin: "1234",
      has_logged_in: false,
      push_subscribed: false,
      push_devices: 0,
      last_login_at: null,
      students: [
        { id: "demo-st-6", family_id: "demo-fam-4", name: "Hira Farooq", class_level: "Class 8", school_name: "Crescent School", hall_name: "Hall 2", is_active: true, subjects_mode: "ALL", selected_subjects: [], custom_monthly_fee: 3000 },
      ],
    },
    {
      id: "demo-fam-5",
      guardian_name: "Salman Raza",
      guardian_phone: "03126667788",
      address: "House 14, Satellite Town",
      custom_monthly_fee: 4500,
      custom_due_day: 5,
      password: "DEMO-7890",
      parent_pin: "1234",
      has_logged_in: true,
      push_subscribed: true,
      push_devices: 1,
      last_login_at: "2026-12-03T08:00:00Z",
      students: [
        { id: "demo-st-7", family_id: "demo-fam-5", name: "Saad Salman", class_level: "Class 10", school_name: "National High", hall_name: "Hall 1", is_active: true, subjects_mode: "ALL", selected_subjects: [], custom_monthly_fee: 2500 },
        { id: "demo-st-8", family_id: "demo-fam-5", name: "Mahnoor Salman", class_level: "Class 4", school_name: "National High", hall_name: "Hall 2", is_active: true, subjects_mode: "ALL", selected_subjects: [], custom_monthly_fee: 2000 },
      ],
    },
  ];

  const DEMO_STATUSES = {
    "demo-st-1": "PRESENT",
    "demo-st-2": "PRESENT",
    "demo-st-3": "LEAVE",
    "demo-st-4": "PRESENT",
    "demo-st-5": "ABSENT",
    "demo-st-6": "PRESENT",
    "demo-st-7": "PRESENT",
    "demo-st-8": "PRESENT",
  };

  const DEMO_PAID = new Set(["demo-fam-2", "demo-fam-5"]);

  const DEMO_ANNOUNCEMENTS = [
    { id: "ann-1", title: "Winter Timing Update", message: "Assalam-o-Alaikum, evening classes will run from 3:30 PM to 6:30 PM starting Monday.", target_class: "ALL", created_at: "2026-12-02T10:00:00Z" },
    { id: "ann-2", title: "Class 10 Physics Test", message: "Chapter 12 Geometrical Optics test will be held this Friday. Please ensure full preparation.", target_class: "Class 10", created_at: "2026-12-01T14:30:00Z" },
  ];

  const DEMO_TEMPLATES = [
    { id: "t1", label: "Rainy Day Off", icon: "🌧️", title: "Rainy Day Holiday", message: "Assalam-o-Alaikum, PEMS Academy is off today due to rain." },
    { id: "t2", label: "Test Reminder", icon: "📝", title: "Weekly Test Tomorrow", message: "Assalam-o-Alaikum, please ensure your child prepares for tomorrow's test." },
  ];

  const DEMO_QUIZZES = [
    { id: "quiz-1", title: "Chapter 3 Electricity Quiz", class_level: "Class 10", subject: "Physics", total_marks: 20, quiz_date: "2026-12-01", created_at: "2026-12-01T12:00:00Z" },
    { id: "quiz-2", title: "Algebraic Expressions Test", class_level: "Class 7", subject: "Mathematics", total_marks: 25, quiz_date: "2026-11-28", created_at: "2026-11-28T12:00:00Z" },
  ];

  const DEMO_SETTINGS = {
    id: 1,
    online_extra_fee: 200,
    jazzcash_title: "PEMS ACADEMY DEMO",
    jazzcash_number: "03000000000",
    easypaisa_title: "PEMS ACADEMY DEMO",
    easypaisa_number: "03450000000",
  };

  let TEACHER_REMINDER_CFG = { enabled: true, time: "16:35" };

  function allStudents() {
    const out = [];
    for (const f of DEMO_FAMILIES) {
      for (const s of f.students) {
        out.push({ ...s, guardian_name: f.guardian_name, guardian_phone: f.guardian_phone });
      }
    }
    return out;
  }

  function jsonResp(data, status = 200) {
    return Promise.resolve(
      new Response(JSON.stringify(data), {
        status,
        headers: { "Content-Type": "application/json" },
      })
    );
  }

  function parseBody(init) {
    try {
      return init && init.body ? JSON.parse(init.body) : {};
    } catch (_) {
      return {};
    }
  }

  window.fetch = function (input, init = {}) {
    const rawUrl = typeof input === "string" ? input : (input && input.url) || "";
    const method = (init.method || "GET").toUpperCase();
    let parsed;
    try {
      parsed = new URL(rawUrl, window.location.origin);
    } catch (_) {
      return realFetch(input, init);
    }

    const path = parsed.pathname;
    if (!path.startsWith("/api/")) {
      return realFetch(input, init);
    }

    const body = parseBody(init);

    if (path === "/api/stats" || path === "/api/dashboard/stats") {
      const sts = allStudents();
      return jsonResp({
        total_students: sts.length,
        total_families: DEMO_FAMILIES.length,
        present_today: sts.filter(s => DEMO_STATUSES[s.id] === "PRESENT").length,
        absent_today: sts.filter(s => DEMO_STATUSES[s.id] === "ABSENT").length,
        defaulters_count: 0,
        online_extra_fee: DEMO_SETTINGS.online_extra_fee,
      });
    }

    if (path === "/api/halls") {
      const sts = allStudents();
      const counts = {};
      for (const h of DEMO_HALLS) counts[h] = sts.filter(s => s.hall_name === h).length;
      return jsonResp({ halls: DEMO_HALLS, counts });
    }

    if (path === "/api/attendance") {
      if (method === "POST") {
        for (const rec of (body.records || [])) {
          DEMO_STATUSES[rec.student_id] = rec.status;
        }
        return jsonResp({ success: true, count: (body.records || []).length, marked_by: body.marked_by || "Admin (Demo)" });
      }
      const hall = parsed.searchParams.get("hall") || "ALL";
      const rows = allStudents()
        .filter(s => hall === "ALL" || s.hall_name === hall)
        .map(s => ({
          student_id: s.id,
          name: s.name,
          class_level: s.class_level,
          hall_name: s.hall_name,
          guardian_name: s.guardian_name,
          guardian_phone: s.guardian_phone,
          status: DEMO_STATUSES[s.id] || "PRESENT",
          marked_by: s.hall_name === "Hall 1" ? "Khadija (Demo)" : "Abdullah (Demo)",
          saved: true,
        }));
      return jsonResp(rows);
    }

    if (path === "/api/attendance/hall-status") {
      const sts = allStudents();
      const halls = DEMO_HALLS.map(h => {
        const hs = sts.filter(s => s.hall_name === h);
        const present = hs.filter(s => DEMO_STATUSES[s.id] === "PRESENT").length;
        const leave = hs.filter(s => DEMO_STATUSES[s.id] === "LEAVE").length;
        const absent = hs.filter(s => DEMO_STATUSES[s.id] === "ABSENT").length;
        return {
          hall_name: h,
          total: hs.length,
          saved: hs.length,
          present,
          leave,
          absent,
          status: "DONE",
          marked_by: [h === "Hall 1" ? "Khadija (Demo)" : "Abdullah (Demo)"],
        };
      });
      return jsonResp({ date: parsed.searchParams.get("date") || "2026-12-03", halls });
    }

    if (path === "/api/attendance/history") {
      const sts = allStudents();
      const byClass = {};
      for (const s of sts) (byClass[s.class_level] = byClass[s.class_level] || []).push(s);
      const dates = [
        { date: "2026-12-01", is_sunday: false, is_custom_sunday: false, sunday_note: "" },
        { date: "2026-12-02", is_sunday: false, is_custom_sunday: false, sunday_note: "" },
        { date: "2026-12-03", is_sunday: false, is_custom_sunday: false, sunday_note: "" },
      ];
      const classes = Object.keys(byClass).map(cls => ({
        class_level: cls,
        student_count: byClass[cls].length,
        attendance_rate: 92,
        custom_sundays_count: 0,
        dates,
        students: byClass[cls].map(s => ({
          student_id: s.id,
          name: s.name,
          hall_name: s.hall_name,
          guardian_name: s.guardian_name,
          present_days: DEMO_STATUSES[s.id] === "PRESENT" ? 3 : 2,
          absent_days: DEMO_STATUSES[s.id] === "ABSENT" ? 1 : 0,
          leave_days: DEMO_STATUSES[s.id] === "LEAVE" ? 1 : 0,
          attendance_rate: DEMO_STATUSES[s.id] === "ABSENT" ? 67 : 100,
          sunday_present: 0,
          sunday_absent: 0,
          records: { "2026-12-01": "PRESENT", "2026-12-02": "PRESENT", "2026-12-03": DEMO_STATUSES[s.id] || "PRESENT" },
        })),
      }));
      return jsonResp({ classes, summary: { total_classes: classes.length, total_present: 20, total_absent: 1, custom_sundays_count: 0 } });
    }

    if (path === "/api/families") return jsonResp(DEMO_FAMILIES);
    if (path === "/api/students") return jsonResp(allStudents());

    if (path === "/api/fees") {
      const month = parsed.searchParams.get("month") || "2026-12";
      const rows = DEMO_FAMILIES.map(f => {
        const paid = DEMO_PAID.has(f.id);
        return {
          family_id: f.id,
          guardian_name: f.guardian_name,
          guardian_phone: f.guardian_phone,
          kids: f.students.map(s => `${s.name} (${s.class_level})`),
          children_count: f.students.length,
          base_fee: f.custom_monthly_fee,
          online_fee: f.custom_monthly_fee + DEMO_SETTINGS.online_extra_fee,
          online_surcharge: DEMO_SETTINGS.online_extra_fee,
          custom_due_day: f.custom_due_day,
          due_day: f.custom_due_day,
          status: paid ? "PAID" : "PENDING",
          billing_mode: "FAMILY",
          amount_paid: paid ? f.custom_monthly_fee : 0,
          balance_due: paid ? 0 : f.custom_monthly_fee,
          payment_method: paid ? "JAZZCASH" : null,
          is_overdue: false,
          days_overdue: 0,
          student_payments: [],
        };
      });
      return jsonResp({ month, month_year: "December 2026", online_extra_fee: DEMO_SETTINGS.online_extra_fee, defaulters: [], fees: rows, student_invoice_schema_ready: false });
    }

    if (path === "/api/fees/mark-paid") {
      if (body.status === "PAID") DEMO_PAID.add(body.family_id);
      else DEMO_PAID.delete(body.family_id);
      return jsonResp({ success: true });
    }

    if (path === "/api/fees/send-reminder") {
      return jsonResp({ targets: 3, sent: 2, failed: 0, no_subscription: 1 });
    }

    if (path === "/api/announcements") {
      if (method === "POST") {
        const item = { id: "ann-" + Date.now(), title: body.title || "Notice", message: body.message || "", target_class: body.target_class || "ALL", created_at: new Date().toISOString(), push_sent: 3 };
        DEMO_ANNOUNCEMENTS.unshift(item);
        return jsonResp(item, 201);
      }
      return jsonResp(DEMO_ANNOUNCEMENTS);
    }

    if (path === "/api/announcement-templates") return jsonResp(DEMO_TEMPLATES);
    if (path === "/api/quizzes") return jsonResp(DEMO_QUIZZES);
    if (path === "/api/settings") {
      if (method === "POST") Object.assign(DEMO_SETTINGS, body);
      return jsonResp(DEMO_SETTINGS);
    }
    if (path === "/api/sunday-schedule") return jsonResp([]);

    if (path === "/api/teacher-reminder-settings") {
      if (method === "POST") {
        TEACHER_REMINDER_CFG = { enabled: body.enabled !== false, time: body.time || "16:35" };
        return jsonResp(TEACHER_REMINDER_CFG);
      }
      return jsonResp({ ...TEACHER_REMINDER_CFG, subscribed_devices: 2, subscribed_teachers: ["Khadija (Demo)", "Abdullah (Demo)"] });
    }

    if (path === "/api/teacher-reminder/send-now") {
      return jsonResp({ sent: 2, failed: 0, total_devices: 2 });
    }

    if (path === "/api/teacher/notifications") {
      return jsonResp({
        notifications: [
          { id: "tn-1", kind: "reminder", title: "PEMS Academy — Attendance Reminder", body: "Assalam-o-Alaikum, please take today's hall attendance now!", created_at: "2026-12-03T11:35:00Z" },
          { id: "tn-2", kind: "announcement", title: "Winter Timing Update", body: "Evening classes will run from 3:30 PM to 6:30 PM starting Monday.", created_at: "2026-12-02T10:00:00Z" },
        ],
      });
    }

    if (path === "/api/parent/push/public-key") return jsonResp({ enabled: false, public_key: "" });
    if (path === "/api/parent/notifications") {
      return jsonResp({
        notifications: [
          { id: "n1", kind: "announcement", title: "PEMS Academy — Winter Timing Update", body: "Evening classes will run from 3:30 PM to 6:30 PM starting Monday.", created_at: "2026-12-02T10:00:00Z" },
          { id: "n2", kind: "fee", title: "PEMS Academy — Fee Reminder", body: "December 2026 tuition fee (Rs. 5,500) is due on the 5th.", created_at: "2026-12-01T09:00:00Z" },
        ],
      });
    }

    if (path === "/api/parent/login") {
      const fam = DEMO_FAMILIES[0];
      return jsonResp({
        family: fam,
        students: fam.students,
        fee_info: {
          month_year: "December 2026",
          base_fee: fam.custom_monthly_fee,
          online_fee: fam.custom_monthly_fee + DEMO_SETTINGS.online_extra_fee,
          online_surcharge: DEMO_SETTINGS.online_extra_fee,
          due_day: fam.custom_due_day,
          status: DEMO_PAID.has(fam.id) ? "PAID" : "PENDING",
          billing_mode: "FAMILY",
          amount_paid: DEMO_PAID.has(fam.id) ? fam.custom_monthly_fee : 0,
          balance_due: DEMO_PAID.has(fam.id) ? 0 : fam.custom_monthly_fee,
          is_overdue: false,
          days_overdue: 0,
          payment_method: null,
          transaction_ref: null,
        },
        settings: DEMO_SETTINGS,
        announcements: DEMO_ANNOUNCEMENTS,
      });
    }

    if (path.startsWith("/api/student/") && path.endsWith("/details")) {
      return jsonResp({
        attendance: [
          { attendance_date: "2026-12-03", status: "PRESENT" },
          { attendance_date: "2026-12-02", status: "PRESENT" },
          { attendance_date: "2026-12-01", status: "LEAVE" },
          { attendance_date: "2026-11-30", status: "PRESENT" },
          { attendance_date: "2026-11-28", status: "PRESENT" },
          { attendance_date: "2026-11-27", status: "ABSENT" },
          { attendance_date: "2026-11-26", status: "PRESENT" },
          { attendance_date: "2026-11-25", status: "PRESENT" },
          { attendance_date: "2026-11-24", status: "PRESENT" },
          { attendance_date: "2026-11-23", status: "PRESENT" },
        ],
        scores: [
          { marks_obtained: 19, teacher_remark: "Excellent work in numericals!", quizzes: { title: "Chapter 3 Electricity Quiz", total_marks: 20 } },
          { marks_obtained: 23, teacher_remark: "Keep it up!", quizzes: { title: "Algebraic Expressions Test", total_marks: 25 } },
        ],
        announcements: DEMO_ANNOUNCEMENTS,
      });
    }

    return jsonResp({ success: true, demo: true });
  };
})();
