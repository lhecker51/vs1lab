// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class for in-memory-storage of geotags
 * 
 * Use an array to store a multiset of geotags.
 * - The array must not be accessible from outside the store.
 * 
 * Provide a method 'addGeoTag' to add a geotag to the store.
 * 
 * Provide a method 'removeGeoTag' to delete geo-tags from the store by name.
 * 
 * Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
 * - The location is given as a parameter.
 * - The proximity is computed by means of a radius around the location.
 * 
 * Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
 * - The proximity constrained is the same as for 'getNearbyGeoTags'.
 * - Keyword matching should include partial matches from name or hashtag fields. 
 */

const GeoTagExamples = require('./geotag-examples');

class InMemoryGeoTagStore{
        #geoTags = [];

    constructor() {
        //wenn ein geotagstore objekt initiiert wird
        GeoTagExamples.populateStore(this);
    }

    addGeoTag(geotag) {
        this.#geoTags.push(geotag);
    }

    removeGeoTag(name) {
        this.#geoTags = this.#geoTags.filter(geotag => geotag.name !== name);
    }

    getNearbyGeoTags(location) {
        const latitude = parseFloat(location.latitude);
        const longitude = parseFloat(location.longitude);

        /* eigenen standard wert für radius festlegen, z.B. 0.1 */
        const radius = 0.1;
        
        return this.#geoTags.filter(geotag => {
            let distance = Math.sqrt(Math.pow(geotag.latitude - latitude, 2) + Math.pow(geotag.longitude - longitude, 2));
            return distance <= radius;
        });
    }
    
    searchNearbyGeoTags(location, keyword) {
        const nearestGeoTags = this.getNearbyGeoTags(location);

        return nearestGeoTags.filter(geotag => {
            let matchingGeoTag = geotag.name.toLowerCase().includes(keyword.toLowerCase()) || geotag.hashtag.toLowerCase().includes(keyword.toLowerCase());
            return matchingGeoTag;
        })
    }

}

module.exports = InMemoryGeoTagStore
