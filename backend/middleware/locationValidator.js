// Custom middleware for location validation
exports.validateLocation = (req, res, next) => {
  const { location } = req.body;

  if (!location) {
    return res.status(400).json({
      success: false,
      message: 'Location is required'
    });
  }

  // Validate coordinates
  if (!location.coordinates || !Array.isArray(location.coordinates) || location.coordinates.length !== 2) {
    return res.status(400).json({
      success: false,
      message: 'Valid coordinates [longitude, latitude] are required'
    });
  }

  const [longitude, latitude] = location.coordinates;

  // Validate longitude range (-180 to 180)
  if (typeof longitude !== 'number' || longitude < -180 || longitude > 180) {
    return res.status(400).json({
      success: false,
      message: 'Longitude must be a number between -180 and 180'
    });
  }

  // Validate latitude range (-90 to 90)
  if (typeof latitude !== 'number' || latitude < -90 || latitude > 90) {
    return res.status(400).json({
      success: false,
      message: 'Latitude must be a number between -90 and 90'
    });
  }

  // Validate address
  if (!location.address || typeof location.address !== 'string' || location.address.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Valid address is required'
    });
  }

  // Ensure proper GeoJSON format
  req.body.location = {
    type: 'Point',
    coordinates: [longitude, latitude],
    address: location.address.trim(),
    city: location.city || '',
    state: location.state || '',
    country: location.country || ''
  };

  next();
};

// Validate query parameters for location-based searches
exports.validateLocationQuery = (req, res, next) => {
  const { longitude, latitude, radius } = req.query;

  if (longitude && latitude) {
    const lng = parseFloat(longitude);
    const lat = parseFloat(latitude);

    if (isNaN(lng) || lng < -180 || lng > 180) {
      return res.status(400).json({
        success: false,
        message: 'Invalid longitude parameter'
      });
    }

    if (isNaN(lat) || lat < -90 || lat > 90) {
      return res.status(400).json({
        success: false,
        message: 'Invalid latitude parameter'
      });
    }

    req.query.longitude = lng;
    req.query.latitude = lat;
  }

  if (radius) {
    const rad = parseFloat(radius);
    if (isNaN(rad) || rad <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Radius must be a positive number'
      });
    }
    req.query.radius = rad;
  }

  next();
};
