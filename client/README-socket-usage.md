# DRCP Socket Usage Summary

Socket.io is used in the following places in your frontend codebase:

1. **useSocket.js (custom hook)**
   - Centralizes socket connection logic.
   - Used by all components needing real-time features.

2. **IncidentChat.jsx**
   - For real-time group chat per incident.
   - Emits: `joinIncident`, `sendMessage`
   - Listens: `newMessage`

3. **IncidentMap.jsx**
   - For live location sharing and updates.
   - Emits: `joinIncident`, `updateLocation`
   - Listens: `locationUpdate`

4. **AlertTasks.jsx**
   - For volunteers to send incident alerts.
   - Emits: `sendAlert`
   - Listens: `incidentAlert`

**Summary:**  
- Sockets are used in: `useSocket.js`, `IncidentChat.jsx`, `IncidentMap.jsx`, and `AlertTasks.jsx`.
- All socket events are joined to the incident room using `joinIncident`.
- Each feature (chat, map, alerts) uses its own socket events for real-time updates.
