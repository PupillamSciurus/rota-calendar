function generateICS() {
  const dateInput = document.getElementById("startDate").value;

  if (!dateInput) {
    alert("Please select a start date.");
    return;
  }

  const startDate = new Date(dateInput + "T00:00:00");
  const timezone = "Europe/London";

  // Ensure selected date is Sunday
  if (startDate.getDay() !== 0) {
    alert("The start date must be a Sunday.");
    return;
  }

  const weekdayOffsets = {
    SU: 0,
    MO: 1,
    TU: 2,
    WE: 3,
    TH: 4,
    FR: 5,
    SA: 6
  };

  const shiftPatterns = [
    // Day shifts (weeks 1–8)
    {
      name: "Rota Shift D1 W1 WTF",
      week: 1,
      days: ["WE", "TH", "FR"],
      type: "day"
    },
    {
      name: "Rota Shift D1 W2 WTF",
      week: 2,
      days: ["WE", "TH", "FR"],
      type: "day"
    },
    {
      name: "Rota Shift D1 W3 WTF",
      week: 3,
      days: ["WE", "TH", "FR"],
      type: "day"
    },
    {
      name: "Rota Shift D1 W4 WTF",
      week: 4,
      days: ["WE", "TH", "FR"],
      type: "day"
    },

    {
      name: "Rota Shift D2 W1 SMT",
      week: 1,
      days: ["SU", "MO", "TU"],
      type: "day"
    },
    {
      name: "Rota Shift D2 W2 SMT",
      week: 2,
      days: ["SU", "MO", "TU"],
      type: "day"
    },
    {
      name: "Rota Shift D2 W3 SMT",
      week: 3,
      days: ["SU", "MO", "TU"],
      type: "day"
    },
    {
      name: "Rota Shift D2 W4 SMT",
      week: 4,
      days: ["SU", "MO", "TU"],
      type: "day"
    },

    // Night shifts (weeks 9–16)
    {
      name: "Rota Shift N1 W1 WTF",
      week: 9,
      days: ["WE", "TH", "FR"],
      type: "night"
    },
    {
      name: "Rota Shift N1 W2 WTF",
      week: 10,
      days: ["WE", "TH", "FR"],
      type: "night"
    },
    {
      name: "Rota Shift N1 W3 WTF",
      week: 11,
      days: ["WE", "TH", "FR"],
      type: "night"
    },
    {
      name: "Rota Shift N1 W4 WTF",
      week: 12,
      days: ["WE", "TH", "FR"],
      type: "night"
    },

    {
      name: "Rota Shift N2 W1 SMT",
      week: 13,
      days: ["SU", "MO", "TU"],
      type: "night"
    },
    {
      name: "Rota Shift N2 W2 SMT",
      week: 14,
      days: ["SU", "MO", "TU"],
      type: "night"
    },
    {
      name: "Rota Shift N2 W3 SMT",
      week: 15,
      days: ["SU", "MO", "TU"],
      type: "night"
    },
    {
      name: "Rota Shift N2 W4 SMT",
      week: 16,
      days: ["SU", "MO", "TU"],
      type: "night"
    }
  ];

  let ics = `BEGIN:VCALENDAR
VERSION:2.0
CALSCALE:GREGORIAN
PRODID:-//Rota Generator//EN
METHOD:PUBLISH
BEGIN:VTIMEZONE
TZID:Europe/London
X-LIC-LOCATION:Europe/London
BEGIN:DAYLIGHT
TZOFFSETFROM:+0000
TZOFFSETTO:+0100
TZNAME:BST
DTSTART:19700329T010000
RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU
END:DAYLIGHT
BEGIN:STANDARD
TZOFFSETFROM:+0100
TZOFFSETTO:+0000
TZNAME:GMT
DTSTART:19701025T020000
RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU
END:STANDARD
END:VTIMEZONE
`;

  shiftPatterns.forEach((shift, index) => {
    const weekStart = new Date(startDate);
    weekStart.setDate(startDate.getDate() + (shift.week - 1) * 7);

    const firstDay = shift.days[0];
    const eventStart = new Date(weekStart);
    eventStart.setDate(weekStart.getDate() + weekdayOffsets[firstDay]);

    const startHour = shift.type === "day" ? 7 : 19;
    const endHour = shift.type === "day" ? 19 : 7;

    const start = new Date(eventStart);
    start.setHours(startHour, 0, 0);

    const end = new Date(start);
    end.setHours(endHour, 0, 0);
    if (shift.type === "night") end.setDate(end.getDate() + 1);

    const format = d => d.toISOString().replace(/[-:]/g, "").split(".")[0];

    ics += `BEGIN:VEVENT
UID:${index}-${shift.week}@rota
DTSTAMP:${format(new Date())}Z
DTSTART;TZID=${timezone}:${format(start)}
DTEND;TZID=${timezone}:${format(end)}
SUMMARY:${shift.name}
DESCRIPTION:12-hour ${shift.type} shift
RRULE:FREQ=WEEKLY;INTERVAL=16;BYDAY=${shift.days.join(",")}
END:VEVENT
`;
  });

  ics += "END:VCALENDAR";

  const blob = new Blob([ics], {
    type: "text/calendar;charset=utf-8"
  });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "Rota_Shifts.ics";
  a.click();

  URL.revokeObjectURL(url);
}
document.getElementById("startDate").addEventListener("change", previewRota);

function previewRota() {
  const preview = document.getElementById("preview");
  const dateInput = document.getElementById("startDate").value;

  preview.innerHTML = "";

  if (!dateInput) {
    preview.innerHTML = '<p class="muted">Select a valid Sunday start date.</p>';
    return;
  }

  const startDate = new Date(dateInput + "T00:00:00");

  if (startDate.getDay() !== 0) {
    preview.innerHTML = '<p class="muted">Start date must be a Sunday.</p>';
    return;
  }

  const weekdayOffsets = {
    SU: 0,
    MO: 1,
    TU: 2,
    WE: 3,
    TH: 4,
    FR: 5
  };
  const formatDate = d =>
    d.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

  const shifts = [
    // Day
    {
      name: "Rota Shift D1 W1 WTF",
      week: 1,
      days: ["WE", "TH", "FR"],
      type: "day"
    },
    {
      name: "Rota Shift D1 W2 WTF",
      week: 2,
      days: ["WE", "TH", "FR"],
      type: "day"
    },
    {
      name: "Rota Shift D1 W3 WTF",
      week: 3,
      days: ["WE", "TH", "FR"],
      type: "day"
    },
    {
      name: "Rota Shift D1 W4 WTF",
      week: 4,
      days: ["WE", "TH", "FR"],
      type: "day"
    },

    {
      name: "Rota Shift D2 W1 SMT",
      week: 5,
      days: ["SU", "MO", "TU"],
      type: "day"
    },
    {
      name: "Rota Shift D2 W2 SMT",
      week: 6,
      days: ["SU", "MO", "TU"],
      type: "day"
    },
    {
      name: "Rota Shift D2 W3 SMT",
      week: 7,
      days: ["SU", "MO", "TU"],
      type: "day"
    },
    {
      name: "Rota Shift D2 W4 SMT",
      week: 8,
      days: ["SU", "MO", "TU"],
      type: "day"
    },

    // Night
    {
      name: "Rota Shift N1 W1 WTF",
      week: 9,
      days: ["WE", "TH", "FR"],
      type: "night"
    },
    {
      name: "Rota Shift N1 W2 WTF",
      week: 10,
      days: ["WE", "TH", "FR"],
      type: "night"
    },
    {
      name: "Rota Shift N1 W3 WTF",
      week: 11,
      days: ["WE", "TH", "FR"],
      type: "night"
    },
    {
      name: "Rota Shift N1 W4 WTF",
      week: 12,
      days: ["WE", "TH", "FR"],
      type: "night"
    },

    {
      name: "Rota Shift N2 W1 SMT",
      week: 13,
      days: ["SU", "MO", "TU"],
      type: "night"
    },
    {
      name: "Rota Shift N2 W2 SMT",
      week: 14,
      days: ["SU", "MO", "TU"],
      type: "night"
    },
    {
      name: "Rota Shift N2 W3 SMT",
      week: 15,
      days: ["SU", "MO", "TU"],
      type: "night"
    },
    {
      name: "Rota Shift N2 W4 SMT",
      week: 16,
      days: ["SU", "MO", "TU"],
      type: "night"
    }
  ];

  for (let week = 1; week <= 16; week++) {
    const weekStart = new Date(startDate);
    weekStart.setDate(startDate.getDate() + (week - 1) * 7);

    const weekDiv = document.createElement("div");
    weekDiv.className = "week";
    weekDiv.innerHTML = `<h3>Week ${week} (starting ${formatDate(weekStart)})</h3>`;

    shifts
      .filter(s => s.week === week)
      .forEach(shift => {
        shift.days.forEach(day => {
          const d = new Date(weekStart);
          d.setDate(weekStart.getDate() + weekdayOffsets[day]);

          const time =
            shift.type === "day" ?
            "07:00 – 19:00" :
            "19:00 – 07:00";

          const div = document.createElement("div");
          div.className = "shift";
          div.innerHTML = `
  <span>${formatDate(d)}</span>
  <span>${shift.name}</span>
  <span>${time}</span>
`;


          weekDiv.appendChild(div);
        });
      });

    preview.appendChild(weekDiv);
  }
}
