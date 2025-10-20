const Event = require('../models/Event');
const eventNotifier = require('../utils/eventEmitter');

// @desc    Get all events with filtering, sorting, and pagination
// @route   GET /api/events
// @access  Public
exports.getEvents = async (req, res, next) => {
  try {
    const {
      category,
      status,
      longitude,
      latitude,
      radius = 10000, // Default 10km radius
      sort = '-date',
      page = 1,
      limit = 10
    } = req.query;

    // Build query
    let query = {};

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by status
    if (status) {
      query.status = status;
    } else {
      // By default, only show upcoming events
      query.status = 'upcoming';
    }

    // Location-based filtering
    if (longitude && latitude) {
      query.location = {
        $geoWithin: {
          $centerSphere: [
            [parseFloat(longitude), parseFloat(latitude)],
            parseFloat(radius) / 6378137 // Convert meters to radians (Earth's radius in meters)
          ]
        }
      };
    }

    // Execute query with pagination
    const skip = (page - 1) * limit;
    
    const events = await Event.find(query)
      .populate('organizer', 'name email')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination
    const total = await Event.countDocuments(query);

    res.status(200).json({
      success: true,
      count: events.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: events
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
exports.getEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('organizer', 'name email')
      .populate('attendees', 'name email');

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Increment view count
    event.views += 1;
    await event.save();

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new event
// @route   POST /api/events
// @access  Private (organizer, admin)
exports.createEvent = async (req, res, next) => {
  try {
    // Add organizer to req.body
    req.body.organizer = req.user.id;

    const event = await Event.create(req.body);

    // Emit event creation
    eventNotifier.emitEventCreated(event);

    res.status(201).json({
      success: true,
      data: event
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private (organizer of event, admin)
exports.updateEvent = async (req, res, next) => {
  try {
    let event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if user is event organizer or admin
    if (event.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this event'
      });
    }

    event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    // Emit event update
    eventNotifier.emitEventUpdated(event);

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private (organizer of event, admin)
exports.deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if user is event organizer or admin
    if (event.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this event'
      });
    }

    await event.deleteOne();

    // Emit event deletion
    eventNotifier.emitEventDeleted(req.params.id);

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Join event (add attendee)
// @route   POST /api/events/:id/join
// @access  Private
exports.joinEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if event is full
    if (event.isFull) {
      return res.status(400).json({
        success: false,
        message: 'Event is full'
      });
    }

    // Check if user already joined
    if (event.attendees.includes(req.user.id)) {
      return res.status(400).json({
        success: false,
        message: 'You have already joined this event'
      });
    }

    event.attendees.push(req.user.id);
    await event.save();

    // Emit attendee added
    eventNotifier.emitAttendeeAdded(event._id, req.user.id);

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Leave event (remove attendee)
// @route   POST /api/events/:id/leave
// @access  Private
exports.leaveEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if user is an attendee
    const attendeeIndex = event.attendees.indexOf(req.user.id);
    if (attendeeIndex === -1) {
      return res.status(400).json({
        success: false,
        message: 'You are not an attendee of this event'
      });
    }

    event.attendees.splice(attendeeIndex, 1);
    await event.save();

    // Emit attendee removed
    eventNotifier.emitAttendeeRemoved(event._id, req.user.id);

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get popular events (aggregation)
// @route   GET /api/events/popular
// @access  Public
exports.getPopularEvents = async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;

    const popularEvents = await Event.aggregate([
      {
        $match: {
          status: 'upcoming',
          date: { $gte: new Date() }
        }
      },
      {
        $addFields: {
          attendeeCount: { $size: '$attendees' },
          popularityScore: {
            $add: [
              { $multiply: ['$views', 0.3] },
              { $multiply: [{ $size: '$attendees' }, 0.5] },
              { $multiply: ['$rating.average', 20] }
            ]
          }
        }
      },
      {
        $sort: { popularityScore: -1 }
      },
      {
        $limit: parseInt(limit)
      },
      {
        $lookup: {
          from: 'users',
          localField: 'organizer',
          foreignField: '_id',
          as: 'organizer'
        }
      },
      {
        $unwind: '$organizer'
      },
      {
        $project: {
          'organizer.password': 0
        }
      }
    ]);

    res.status(200).json({
      success: true,
      count: popularEvents.length,
      data: popularEvents
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get events by category with statistics
// @route   GET /api/events/stats/category
// @access  Public
exports.getCategoryStats = async (req, res, next) => {
  try {
    const stats = await Event.aggregate([
      {
        $match: {
          status: 'upcoming'
        }
      },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgPrice: { $avg: '$price' },
          totalAttendees: { $sum: { $size: '$attendees' } },
          avgRating: { $avg: '$rating.average' }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};
