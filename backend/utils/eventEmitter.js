const EventEmitter = require('events');

class EventNotifier extends EventEmitter {
  constructor() {
    super();
    this.setupListeners();
  }

  setupListeners() {
    // Listen for new event creation
    this.on('event:created', (event) => {
      console.log(`New event created: ${event.title} at ${event.location.address}`);
      // Emit to socket.io for real-time updates
      if (global.io) {
        global.io.emit('event:new', event);
      }
    });

    // Listen for event updates
    this.on('event:updated', (event) => {
      console.log(`Event updated: ${event.title}`);
      if (global.io) {
        global.io.emit('event:updated', event);
      }
    });

    // Listen for event deletion
    this.on('event:deleted', (eventId) => {
      console.log(`Event deleted: ${eventId}`);
      if (global.io) {
        global.io.emit('event:deleted', eventId);
      }
    });

    // Listen for new attendee
    this.on('event:attendee:added', (data) => {
      console.log(`New attendee for event: ${data.eventId}`);
      if (global.io) {
        global.io.emit('event:attendee:added', data);
      }
    });

    // Listen for attendee removal
    this.on('event:attendee:removed', (data) => {
      console.log(`Attendee removed from event: ${data.eventId}`);
      if (global.io) {
        global.io.emit('event:attendee:removed', data);
      }
    });
  }

  // Emit event creation
  emitEventCreated(event) {
    this.emit('event:created', event);
  }

  // Emit event update
  emitEventUpdated(event) {
    this.emit('event:updated', event);
  }

  // Emit event deletion
  emitEventDeleted(eventId) {
    this.emit('event:deleted', eventId);
  }

  // Emit attendee added
  emitAttendeeAdded(eventId, userId) {
    this.emit('event:attendee:added', { eventId, userId });
  }

  // Emit attendee removed
  emitAttendeeRemoved(eventId, userId) {
    this.emit('event:attendee:removed', { eventId, userId });
  }
}

// Create singleton instance
const eventNotifier = new EventNotifier();

module.exports = eventNotifier;
