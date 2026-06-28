const url = "https://calendar.google.com/calendar/ical/en.usa%23holiday%40group.v.calendar.google.com/public/basic.ics";

async function testProxy(proxy) {
  console.log(`Testing ${proxy}...`);
  try {
    const res = await fetch(proxy);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const text = await res.text();
    console.log(`SUCCESS. Length: ${text.length}. Starts with: ${text.substring(0, 20).replace(/\n/g, '')}`);
  } catch(e) {
    console.log(`FAILED: ${e.message}`);
  }
}

async function run() {
  await testProxy(`https://api.allorigins.win/get?url=${encodeURIComponent(url)}`);
  await testProxy(`https://api.codetabs.com/v1/proxy?quest=${url}`);
  await testProxy(`https://thingproxy.freeboard.io/fetch/${url}`);
}
run();
