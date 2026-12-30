const contact = {
    id: 1,
    name: "Pranav",
    email: "pranav@gmail.com",
    phone: "9876543210"
};

// Convert JavaScript object into JSON string
const jsonData = JSON.stringify(contact);

console.log(jsonData);

// Convert JSON string back into JavaScript object
const originalData = JSON.parse(jsonData);

console.log(originalData.name);
console.log(originalData.email);