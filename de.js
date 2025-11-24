/**
 * Formats an array of people objects into a specific string format
 * using multi-level array and object destructuring.
 * 
 * @param {Array<Object>} peopleArray - An array of people objects.
 * @returns {Array<string>} An array of formatted strings.
 */
function formatPeopleDetails(peopleArray) {
  return peopleArray.map(person => {
    // Use multi-level destructuring to extract name, city, and street name
    const { name, address: { city, street: { name: streetName } } } = person;

    // Return the formatted string using a template literal
    return `${name} lives in ${city} on ${streetName}`;
  });
}

// Example Input from the problem statement:
const people = [{name: "Alice", address: {city: "New York", street: {name: "Broadway", number: 123}}}, {name: "Bob", address: {city: "Los Angeles", street: {name: "Sunset Boulevard", number: 456}}}];

