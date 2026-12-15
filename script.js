var dateDiffInDays = function (date1, date2) {
  //   write your code here
	const msPerDay = 1000 * 60 * 60 * 24;
	//return Date.parse(date1);
	return Math.floor((Date.parse(date1)-Date.parse(date2))/msPerDay);
}
// Do not change the code below.
const dateOne = prompt("Enter Start Date.");
const dateTwo = prompt("Enter End Date.");
alert(dateDiffInDays(dateOne, dateTwo));
