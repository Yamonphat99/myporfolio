function filterLoggedInUsers(users) {
    return users.filter(user => user.isLoggedIn);
}

const users = [
    { name: 'Alice', isLoggedIn: true },
    { name: 'Bob', isLoggedIn: false },
    { name: 'Charlie', isLoggedIn: false },
];

console.log(filterLoggedInUsers(users));
