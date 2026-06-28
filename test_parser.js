const fs = require('fs');

const ICalParser = {
  parse: (icsData) => {
    const lines = icsData.split(/\r\n|\n|\r/);
    const events = [];
    let currentEvent = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.startsWith('BEGIN:VEVENT')) {
        currentEvent = { id: Math.random().toString(36).substr(2, 9), type: 'google', priority: 'medium' };
      } else if (line.startsWith('END:VEVENT')) {
        if (currentEvent && currentEvent.title && currentEvent.date) {
          events.push(currentEvent);
        }
        currentEvent = null;
      } else if (currentEvent) {
        if (line.startsWith('SUMMARY:')) {
          currentEvent.title = line.substring(8).trim();
        } else if (line.startsWith('DTSTART')) {
          // Fix for DTSTART;VALUE=DATE:20240101
          const parts = line.split(':');
          if (parts.length > 1) {
            const dateStr = parts[1];
            const parsed = ICalParser.parseICSDate(dateStr);
            if (parsed) {
              currentEvent.date = parsed.date; 
              currentEvent.time = parsed.time; 
              currentEvent.isAllDay = parsed.isAllDay;
            }
          }
        }
      }
    }
    return events;
  },

  parseICSDate: (dateStr) => {
    if (!dateStr) return null;
    try {
      const year = dateStr.substring(0, 4);
      const month = dateStr.substring(4, 6);
      const day = dateStr.substring(6, 8);
      
      let time = null;
      let isAllDay = true;

      if (dateStr.includes('T')) {
        const tIndex = dateStr.indexOf('T');
        const hour = dateStr.substring(tIndex + 1, tIndex + 3);
        const minute = dateStr.substring(tIndex + 3, tIndex + 5);
        time = `${hour}:${minute}`;
        isAllDay = false;
        
        if (dateStr.endsWith('Z')) {
           const d = new Date(`${year}-${month}-${day}T${time}:00Z`);
           return {
             date: d.toISOString().split('T')[0],
             time: d.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit' }),
             isAllDay: false
           };
        }
      }

      return {
        date: `${year}-${month}-${day}`,
        time,
        isAllDay
      };
    } catch (e) {
      console.error('ICS Date Parse Error', e);
      return null;
    }
  }
};

async function test() {
  const url = "https://api.allorigins.win/raw?url=" + encodeURIComponent("https://calendar.google.com/calendar/ical/en.usa%23holiday%40group.v.calendar.google.com/public/basic.ics");
  const res = await fetch(url);
  const text = await res.text();
  const events = ICalParser.parse(text);
  console.log("Total events: " + events.length);
  const july4th = events.filter(e => e.date === '2026-07-04');
  console.log("July 4th events:");
  console.log(july4th);
}

test();
