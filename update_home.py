import re

file_path = "C:\\Users\\shanan Fathima\\.gemini\\antigravity\\scratch\\lifeflow-ai\\src\\pages\\Home.jsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Add new imports
content = content.replace(
    "import { CheckCircle2, Circle, Plus, ChevronRight, Play, RotateCcw, Activity, Footprints, Flame, CheckSquare, Calendar, Heart, StopCircle, Trash2 } from 'lucide-react';",
    "import { CheckCircle2, Circle, Plus, ChevronRight, Play, RotateCcw, Activity, Footprints, Flame, CheckSquare, Calendar, Heart, StopCircle, Trash2, Sun, Moon, CreditCard } from 'lucide-react';"
)

# Update state destructuring to include theme
content = content.replace(
    "const { userName, voiceSpeed } = useProfileStore();",
    """const { userName, voiceSpeed, theme, setTheme } = useProfileStore();
  const isDark = theme === 'dark' || (theme === 'default' && false);
  const textColor = isDark ? '#ffffff' : '#1e293b';
  const subTextColor = isDark ? 'rgba(255,255,255,0.6)' : '#64748b';
  const panelClass = isDark ? 'glass-panel' : 'liquid-panel';
  const bgClass = isDark ? '' : 'liquid-bg-override';
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark');"""
)

# Replace hardcoded text colors with textColor / subTextColor variables
content = re.sub(r"'#1e293b'", "textColor", content)
content = re.sub(r"'#334155'", "textColor", content)
content = re.sub(r"'#64748b'", "subTextColor", content)
content = re.sub(r"'#475569'", "subTextColor", content)

# Replace hardcoded panel classes
content = re.sub(r'className="liquid-panel"', 'className={panelClass}', content)
content = re.sub(r'className="liquid-bg-override"', 'className={bgClass}', content)

# Header replacement
header_start = "{/* Header */}"
header_end_target = "</div>\n        </div>"
header_block = """{/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
          <div>
            <div style={{ fontSize: '1rem', color: subTextColor, fontWeight: 500, marginBottom: '4px' }}>Good Morning, {userName || 'User'} 👋</div>
            <h1 className="text-gradient-primary" style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.5px' }}>LifeFlow</h1>
            <div style={{ fontSize: '0.95rem', color: subTextColor, marginTop: '4px' }}>Ready to conquer the day?</div>
          </div>
          <div style={{ display: 'flex', gap: '12px', position: 'relative' }}>
            <div className={isDark ? "liquid-icon-btn dark-btn" : "liquid-icon-btn"} onClick={() => setShowQuickAdd(!showQuickAdd)}>
              <Plus size={20} />
            </div>
            <div className={isDark ? "liquid-icon-btn dark-btn" : "liquid-icon-btn"} onClick={toggleTheme}>
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </div>

            {/* Quick Add Dropdown */}
            <AnimatePresence>
              {showQuickAdd && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  style={{
                    position: 'absolute', top: '50px', right: '50px',
                    width: '180px', background: isDark ? 'var(--glass-bg)' : 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(20px)', border: isDark ? '1px solid var(--glass-border)' : '1px solid rgba(0,0,0,0.1)',
                    borderRadius: '16px', padding: '8px', zIndex: 100, boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                  }}
                >
                  {/* Menu Items */}
                  <div onClick={() => { setShowQuickAdd(false); /* add task */ }} style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', color: textColor, borderRadius: '8px' }}>
                     <CheckSquare size={16} color="#3b82f6" /> Add Task
                  </div>
                  <div onClick={() => { setShowQuickAdd(false); setIsHabitModalOpen(true); }} style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', color: textColor, borderRadius: '8px' }}>
                     <RotateCcw size={16} color="#8b5cf6" /> Add Habit
                  </div>
                  <div onClick={() => { setShowQuickAdd(false); navigate('/budget'); }} style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', color: textColor, borderRadius: '8px' }}>
                     <CreditCard size={16} color="#10b981" /> Add Expense
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>"""

import re
content = re.sub(r'\{\/\* Header \*\/.*?Ready to conquer the day\?</div>\n          </div>\n        </div>', header_block, content, flags=re.DOTALL)


with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Home.jsx updated successfully!")
