(() => {
  const { WORLD, allObjects, requiredLocationIds } = window.IzzatWorldData;

  function createTracker() {
    const discoveredLocations = new Set();
    const discoveredObjects = new Set();

    function findNearby(player) {
      let nearest = null;
      let nearestDistance = WORLD.interactionRadius;
      allObjects.forEach((object) => {
        if (object.locationId === "final" && !isFinalUnlocked()) return;
        const distance = Math.hypot(player.x - object.x, player.y - object.y);
        if (distance < nearestDistance) {
          nearest = object;
          nearestDistance = distance;
        }
      });
      return nearest;
    }

    function discover(object) {
      const newObject = !discoveredObjects.has(object.id);
      const newLocation = !discoveredLocations.has(object.locationId);
      discoveredObjects.add(object.id);
      discoveredLocations.add(object.locationId);
      return {
        newObject,
        newLocation,
        locationCount: discoveredLocations.size,
        finalUnlocked: isFinalUnlocked()
      };
    }

    function isFinalUnlocked() {
      return requiredLocationIds.every((id) => discoveredLocations.has(id));
    }

    function reset() {
      discoveredLocations.clear();
      discoveredObjects.clear();
    }

    return {
      findNearby,
      discover,
      isFinalUnlocked,
      getLocationCount: () => discoveredLocations.size,
      getDiscoveredLocations: () => new Set(discoveredLocations),
      getDiscoveredObjects: () => new Set(discoveredObjects),
      reset
    };
  }

  window.IzzatInteractions = { createTracker };
})();
