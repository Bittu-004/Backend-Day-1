console.log("I'm second"); 

function sum(a,b){
    console.log(a+b);
}

function sub(a,b){
    console.log(a-b);
}

// module.exports =  sum;  // Method 1 to export a single function
// module.exports =  sub;  // Method 1 to export a single function

// Method 2 to export functions
module.exports = { sum, sub };

// Another way to export functions is by directly assigning them to module.exports like this:
// module.exports.sum = sum;
// module.exports.sub = sub;

// ✅ This is older way to export functions, but it is still valid: