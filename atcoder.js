function Main(input) {
    const nums = input.split(" ");
    const newNum = nums[0] * nums[1];
    if (newNum % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
