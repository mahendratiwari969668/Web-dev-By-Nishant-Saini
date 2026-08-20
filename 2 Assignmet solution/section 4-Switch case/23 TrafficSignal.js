let trafficSignal = "red"

switch(trafficSignal){
    case "red":
        console.log("Stop")
        break;
    case "yellow":
        console.log("Wait")
        break;
    case "green":
        console.log("Go")
        break;
    default:
        console.log("Invalid signal ");
        break;
}