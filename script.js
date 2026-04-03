// MAXIMUM NUMBER GENERATOR...

// let arr = [61, 23, 15, 10, 50, 78, 99]
// let maxVal = arr[0]

// for (let a = 0; a < arr.length; a++) {
//     if (arr[a] > maxVal) {
//         maxVal = arr[a]
//     }
// }
// console.log("max number : " + maxVal)


// MINIMUM NUMBER GENERATOR...

// let nums = [61, 23, 15, 10, 50, 78, 99]
// let minVal = nums[0]

// for (let b = 0; b < nums.length; b++) {
//     if (nums[b] < minVal) {
//         minVal = nums[b]
//     }
// }
// console.log("min number : " + minVal)


// RANDOM PASSOWERD GENERATOR...


// let chars = "1234567890qwertyuioplkjhgfazxvbnmQWERTYUIOPFGHJKLZXCVBNM!@#$%&"
// let pass = ""

// for (let c = 0; c < 8; c++) {
//     let idx = Math.ceil(Math.random() * chars.length) - 1
//     pass = pass + chars[idx]
// }
// console.log("password : " + pass)



// GUESS THE NEXT RAMADAN...

// let ramadanDate = new Date("7 Feb 2027")
// let ramadanMs = ramadanDate.getTime()
// let abhiMs = new Date().getTime()
// let bacheHueDin = Math.round((ramadanMs - abhiMs) / 1000 / 60 / 60 / 24)
// console.log("ramadan mein bache hue din : " + bacheHueDin)