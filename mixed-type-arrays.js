//Task 1
let userProfile = [//creates userProfile with all required elements
    "Lyndsey Clarkson",
    36,
    false,
    {City: "Saint Charles"},
    ["Mushroom hunting", "Reading"]
];

//Task 2
console.log(userProfile[0]);//logs user's name
console.log(userProfile[4][1]);//logs the second hobby "Reading"

//Task 3
userProfile[1] = 37;//updates user age to a new value
userProfile[4].push("Traveling");//adds additional hobby to the hobbies array

//Task 4
console.log(userProfile);//logs updated profile