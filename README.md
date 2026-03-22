# An Emotion-Aware Adaptive Email & Task Manager to Reduce Workplace Stress

## Overview
An interaction design prototype that rethinks traditional email and task management systems through emotional awareness with adaptive interface behaviour.

The project addresses a common workplace problem: users are often overwhelmed by emails, deadlines, and multiple task lists. Instead of presenting the same dense interface at all times, Wellness Hub detects possible signs of overload and adapts the workspace to reduce cognitive load.

The prototype combines productivity support and wellbeing support in one system. It includes:
- adaptive Work Mode and Focus Session views
- email and task prioritisation
- mood monitoring
- camera-based strain detection using MediaPipe
- focus/break session tracking
- guided breathing support
- light and dark mode
- accessibility-aware interface decisions

## Project Aim
To design and build an emotion-aware adaptive email and task manager that reduces workplace stress by simplifying the interface, surfacing only the most important information, and offering supportive interventions when overload is detected.

## Key Features
### Productivity Features
- Dashboard for emails, tasks, and wellness overview
- Task management with priorities and completion states
- Email management with unread/high-priority filtering
- Focus/break session tracking
- Customisable focus and break durations

### Adaptive Features
- Work Mode and Focus Session
- Focus Session hides non-urgent tasks and emails
- Detection buffer prevents one-off facial expressions from triggering adaptation
- User confirmation before switching into Focus Session
- Screen-time and repeated strain cues used together for adaptive suggestions

### Wellbeing Features
- Mood Monitor page
- Camera permission and consent flow
- MediaPipe-based facial-expression-related cue detection
- Wellness trend chart
- Guided breathing page
- Sidebar breathing widget
- Motivational session feedback

### Accessibility Features
- visible focus states for controls
- text labels in addition to colour-coded states
- user-controlled camera access
- light and dark mode
- clear visual hierarchy and consistent UI patterns

## Design Rationale
Traditional email and task management tools often increase stress through:
- constant interruptions
- notification overload
- fragmented attention
- complex, dense interfaces
- lack of emotional support

This prototype responds by:
- reducing non-urgent content during high-load periods
- preserving user agency through consent and confirmation
- embedding stress-relief tools directly into the workflow
- balancing productivity and wellbeing rather than treating them as separate systems

## Technology Stack
- React
- Vite
- Tailwind CSS
- Recharts
- MediaPipe Tasks Vision

## How to Run the Project
### 1. Clone the repository
```bash
git clone <your-repo-link>
cd <your-project-folder>
npm install
npm run dev

Open local URL from the terminal of your choice - http://localhost:5173 
