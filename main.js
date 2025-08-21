function updateDay() {
  let date = new Date();
  let day = date.getDay();
  let dayName = getDayValue(day);

  document.getElementById("day").innerHTML = "Today is " + dayName;
}
function updateTime() {
  let date = new Date();
  let time = date.getHours();
  let TimeOfDay = getTimeOfDay(time);
  document.getElementById("time").innerHTML = 'Good ' + TimeOfDay;

}
function getDayValue(day) {
  switch (day) {
    case 0:
      return "Sunday";
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    case 3:
      return "Wednesday";
    case 4:
      return "Thursday";
    case 5:
      return "Friday";
    case 6:
      return "Saturday";
    default:
      return "Sunday";
  }
}
function getTimeOfDay(hours) {
    if (hours >= 5 && hours < 12) {
        return "Morning";
    } else if (hours >= 12 && hours < 17) {
        return "Afternoon";
    } else if (hours >= 17 && hours < 21) {
        return "Evening";
    } else {
        return "Night";
    }

  
}
updateDay();
updateTime();
