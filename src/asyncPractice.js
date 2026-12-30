function fetchContacts() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const success = true;

            if (success) {
                resolve("Contacts fetched successfully!");
            } else {
                reject("Failed to fetch contacts!");
            }

        }, 1000);

    });

}

console.log("Fetching contacts...");

fetchContacts()
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    });

console.log("Other operations can continue...");