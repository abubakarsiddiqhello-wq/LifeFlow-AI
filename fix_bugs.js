const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

// 1. Fix NotificationService.js: Remove smallIcon
const nsPath = path.join(srcDir, 'services', 'NotificationService.js');
let nsContent = fs.readFileSync(nsPath, 'utf8');
nsContent = nsContent.replace(/smallIcon: "ic_stat_icon_config_sample",\s*channelId/g, 'channelId');
fs.writeFileSync(nsPath, nsContent);
console.log('Fixed NotificationService.js');

// 2. Fix AuraBrain.js: start_timer uses seconds
const abPath = path.join(srcDir, 'services', 'AuraBrain.js');
let abContent = fs.readFileSync(abPath, 'utf8');
abContent = abContent.replace(/minutes: parseInt\(secMatch\[1\]\) \/ 60/g, 'seconds: parseInt(secMatch[1])');
abContent = abContent.replace(/minutes: parseInt\(minMatch\[1\]\)/g, 'seconds: parseInt(minMatch[1]) * 60');
abContent = abContent.replace(/minutes: parseInt\(hrMatch\[1\]\) \* 60/g, 'seconds: parseInt(hrMatch[1]) * 3600');
abContent = abContent.replace(/minutes: 25/g, 'seconds: 25 * 60');
abContent = abContent.replace(/actions: \[\{ type: "start_timer", minutes: timerData.minutes \}\]/g, 'actions: [{ type: "start_timer", seconds: timerData.seconds }]');
abContent = abContent.replace(/- \{ "type": "start_timer", "minutes": number \}/g, '- { "type": "start_timer", "seconds": number }');
abContent = abContent.replace(/return start_timer with 0\.166 minutes/g, 'return start_timer with seconds (e.g. 10 for 10 seconds, 600 for 10 minutes)');
abContent = abContent.replace(/2\. If they ask to set a timer for 10 seconds.*/g, '2. ALWAYS use "seconds" for start_timer (e.g. for 10 minutes, use 600).');
fs.writeFileSync(abPath, abContent);
console.log('Fixed AuraBrain.js');

// 3. Fix Chat.jsx: handle start_timer with seconds
const chatPath = path.join(srcDir, 'pages', 'Chat.jsx');
let chatContent = fs.readFileSync(chatPath, 'utf8');
chatContent = chatContent.replace(
  /if \(action\.type === 'start_timer'\) startTimer\(action\.minutes \|\| 25\);/g,
  `if (action.type === 'start_timer') {
            let secs = 25 * 60;
            if (action.seconds !== undefined) secs = action.seconds;
            else if (action.minutes !== undefined) secs = action.minutes * 60;
            startTimer(secs);
          }`
);
fs.writeFileSync(chatPath, chatContent);
console.log('Fixed Chat.jsx');

// 4. Fix useTimerStore.js: startTimer expects seconds
const tsPath = path.join(srcDir, 'store', 'useTimerStore.js');
let tsContent = fs.readFileSync(tsPath, 'utf8');
tsContent = tsContent.replace(/startTimer: \(minutes = 25\) => \{/g, 'startTimer: (durationSeconds = 25 * 60) => {');
tsContent = tsContent.replace(/set\(\{ isActive: true, timeLeft: Math\.round\(minutes \* 60\), mode: 'focus' \}\);/g, 
  `let parsedSeconds = parseFloat(durationSeconds);
    if (isNaN(parsedSeconds)) parsedSeconds = 25 * 60;
    set({ isActive: true, timeLeft: Math.round(parsedSeconds), mode: 'focus' });`);
fs.writeFileSync(tsPath, tsContent);
console.log('Fixed useTimerStore.js');

// 5. Fix FocusTimer.jsx: call startTimer with seconds & fix dashoffset NaN/negative
const ftPath = path.join(srcDir, 'components', 'FocusTimer.jsx');
let ftContent = fs.readFileSync(ftPath, 'utf8');
ftContent = ftContent.replace(/const dashoffset = circumference - \(timeLeft \/ \(25 \* 60\)\) \* circumference;/g,
  `const maxTime = Math.max(timeLeft, 25 * 60);
  const dashoffset = isNaN(timeLeft) ? 0 : circumference - (timeLeft / maxTime) * circumference;`);
ftContent = ftContent.replace(/<LiquidButton onClick=\{\(\) => startTimer\(25\)\} variant="primary"/g, '<LiquidButton onClick={() => startTimer(25 * 60)} variant="primary"');
fs.writeFileSync(ftPath, ftContent);
console.log('Fixed FocusTimer.jsx');

