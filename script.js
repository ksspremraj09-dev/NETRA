// Automatically update the clock every second
function updateclock(){
    const clock=document.getElementById('clock');

    if(clock){
        clock.innerHTML=new Date().toLocaleTimeString();
    }
}
updateclock();
setInterval(updateclock, 1000);


// ROVER Data
const rovers=[
    {id: "R-01", zone: "Library", status: "Online", battery: 80, temperature: 25, distance: 2.4},
    {id: "R-02", zone: "Admin Block", status: "Offline", battery: 75, temperature: 27, distance: 2.6},
    {id: "R-03", zone: "R & D Block", status: "Online", battery: 70, temperature: 26, distance: 2.2},
    {id: "R-04", zone: "Hostel", status: "Online", battery: 85, temperature: 25, distance: 3.0},
    {id: "R-05", zone: "Food Court", status: "Online", battery: 83, temperature: 29, distance: 3.4},
    {id: "R-06", zone: "Gym", status: "Online", battery: 72, temperature: 30, distance: 2.7}
];



function updateKPI(){

    /*KPI means Key Performance Indicator. It is a measurable value that indicates how effectively 
     an individual, team, or organization is achieving specific objectives or goals. 
     In this case, the KPI cards are used to display the status of the rovers in terms of their 
     online/offline status. */


    // Update KPI Cards
    /* Here , we can change the satatus of the rovers */

    const online=rovers.filter(rover=>rover.status==="Online").length;
    // " => " This is known as the arrow function...
    // The filter method creates a new array with all elements that pass the test implemented by the provided function.
    
    const onlinecount=document.getElementById("online-count");
    onlinecount.textContent=online + " / " + rovers.length;
    /* textContent is a property that sets or returns the text content of the specified node, 
     and all its descendants. It replaces the existing content of the node with the new text. 
     In this case, it is used to update the text content of the onlinecount element with the number of 
     online rovers and the total number of rovers. */



    /* Now, Calculate the Average Battery Level */
    const totalBattery=rovers.reduce((sum, rover) => sum + rover.battery, 0);
    const average=totalBattery / rovers.length;
    const avgBattery=document.getElementById("average-battery");
    avgBattery.textContent=Math.round(average) + "%";



    /* Now, Calculate the Average Distance Covered */
    const totalDistance=rovers.reduce((sum, rover) => sum + rover.distance, 0);
    const averageDistance=totalDistance / rovers.length;
    const avgDistance=document.getElementById("distance");
    avgDistance.textContent=averageDistance.toFixed(1) + " km";

    
    
    /*Now, Calculate Alert Count */
    const alertCount=rovers.reduce((count,rover)=>{
        return count+
            (rover.battery < 20 ? 1 : 0)+
            (rover.temperature > 35 ? 1 : 0);
    },0);/* 👈The 0 at last sets the intial value of count */
    /* The reduce Method is used to calculate the sum of all elements in an array which 
    satisfy the given conditions and + is similar to the logical OR in java */
    const alertElement=document.getElementById("alert-count");
    alertElement.textContent=alertCount;
}

updateKPI();