const flightData = [
  // Mumbai → Others (added extra flights to make at least 6)
  { from: "Mumbai", to: "Delhi", flightName: "AirIndia AI101", price: 4500, time: "06:00 AM", duration: "2h 10m", pilotName: "Captain Ramesh" },
  { from: "Mumbai", to: "Delhi", flightName: "IndiGo 6E102", price: 4700, time: "12:00 PM", duration: "2h 15m", pilotName: "Captain Suresh" },
  { from: "Mumbai", to: "Delhi", flightName: "Vistara UK501", price: 4800, time: "03:00 PM", duration: "2h 20m", pilotName: "Captain Manoj" },
  { from: "Mumbai", to: "Delhi", flightName: "SpiceJet SG601", price: 4600, time: "05:00 PM", duration: "2h 10m", pilotName: "Captain Rohan" },
  { from: "Mumbai", to: "Delhi", flightName: "GoAir G701", price: 4900, time: "07:00 PM", duration: "2h 15m", pilotName: "Captain Deepak" },
  { from: "Mumbai", to: "Delhi", flightName: "IndiGo 6E802", price: 5000, time: "09:00 PM", duration: "2h 20m", pilotName: "Captain Sanjay" },

  { from: "Mumbai", to: "Bangalore", flightName: "IndiGo 6E201", price: 5200, time: "07:00 AM", duration: "1h 50m", pilotName: "Captain Rohit" },
  { from: "Mumbai", to: "Bangalore", flightName: "AirIndia AI202", price: 5400, time: "01:00 PM", duration: "1h 55m", pilotName: "Captain Sanjay" },
  { from: "Mumbai", to: "Bangalore", flightName: "Vistara UK502", price: 5500, time: "03:30 PM", duration: "1h 50m", pilotName: "Captain Anil" },
  { from: "Mumbai", to: "Bangalore", flightName: "SpiceJet SG602", price: 5300, time: "05:30 PM", duration: "1h 55m", pilotName: "Captain Varun" },
  { from: "Mumbai", to: "Bangalore", flightName: "GoAir G702", price: 5600, time: "07:30 PM", duration: "1h 50m", pilotName: "Captain Naveen" },
  { from: "Mumbai", to: "Bangalore", flightName: "IndiGo 6E803", price: 5700, time: "09:30 PM", duration: "1h 55m", pilotName: "Captain Rohit" },
  

  // Mumbai → Chennai
{ from: "Mumbai", to: "Chennai", flightName: "SpiceJet SG301", price: 5500, time: "08:00 AM", duration: "2h 05m", pilotName: "Captain Varun" },
{ from: "Mumbai", to: "Chennai", flightName: "Vistara UK302", price: 5600, time: "02:00 PM", duration: "2h 10m", pilotName: "Captain Akhil" },
{ from: "Mumbai", to: "Chennai", flightName: "AirIndia AI303", price: 5700, time: "04:30 PM", duration: "2h 05m", pilotName: "Captain Ramesh" },
{ from: "Mumbai", to: "Chennai", flightName: "IndiGo 6E304", price: 5800, time: "06:30 PM", duration: "2h 10m", pilotName: "Captain Rohit" },
{ from: "Mumbai", to: "Chennai", flightName: "GoAir G703", price: 5900, time: "08:30 PM", duration: "2h 05m", pilotName: "Captain Naveen" },
{ from: "Mumbai", to: "Chennai", flightName: "SpiceJet SG603", price: 6000, time: "10:30 PM", duration: "2h 10m", pilotName: "Captain Varun" },

// Mumbai → Hyderabad
{ from: "Mumbai", to: "Hyderabad", flightName: "GoAir G501", price: 5000, time: "10:00 AM", duration: "1h 45m", pilotName: "Captain Naveen" },
{ from: "Mumbai", to: "Hyderabad", flightName: "IndiGo 6E502", price: 5200, time: "04:00 PM", duration: "1h 50m", pilotName: "Captain Deepak" },
{ from: "Mumbai", to: "Hyderabad", flightName: "AirIndia AI503", price: 5300, time: "06:30 PM", duration: "1h 45m", pilotName: "Captain Sanjay" },
{ from: "Mumbai", to: "Hyderabad", flightName: "Vistara UK504", price: 5400, time: "07:30 PM", duration: "1h 50m", pilotName: "Captain Rohan" },
{ from: "Mumbai", to: "Hyderabad", flightName: "SpiceJet SG604", price: 5500, time: "08:30 PM", duration: "1h 45m", pilotName: "Captain Akhil" },
{ from: "Mumbai", to: "Hyderabad", flightName: "IndiGo 6E804", price: 5600, time: "09:30 PM", duration: "1h 50m", pilotName: "Captain Naveen" },



// Delhi → Others (previously Mumbai → Others)
{ from: "Delhi", to: "Mumbai", flightName: "AirIndia AI101", price: 4500, time: "06:00 AM", duration: "2h 10m", pilotName: "Captain Ramesh" },
{ from: "Delhi", to: "Mumbai", flightName: "IndiGo 6E102", price: 4700, time: "12:00 PM", duration: "2h 15m", pilotName: "Captain Suresh" },
{ from: "Delhi", to: "Mumbai", flightName: "Vistara UK501", price: 4800, time: "03:00 PM", duration: "2h 20m", pilotName: "Captain Manoj" },
{ from: "Delhi", to: "Mumbai", flightName: "SpiceJet SG601", price: 4600, time: "05:00 PM", duration: "2h 10m", pilotName: "Captain Rohan" },
{ from: "Delhi", to: "Mumbai", flightName: "GoAir G701", price: 4900, time: "07:00 PM", duration: "2h 15m", pilotName: "Captain Deepak" },
{ from: "Delhi", to: "Mumbai", flightName: "IndiGo 6E802", price: 5000, time: "09:00 PM", duration: "2h 20m", pilotName: "Captain Sanjay" },

// Delhi → Bangalore
{ from: "Delhi", to: "Bangalore", flightName: "IndiGo 6E201", price: 5200, time: "07:00 AM", duration: "1h 50m", pilotName: "Captain Rohit" },
{ from: "Delhi", to: "Bangalore", flightName: "AirIndia AI202", price: 5400, time: "01:00 PM", duration: "1h 55m", pilotName: "Captain Sanjay" },
{ from: "Delhi", to: "Bangalore", flightName: "Vistara UK502", price: 5500, time: "03:30 PM", duration: "1h 50m", pilotName: "Captain Anil" },
{ from: "Delhi", to: "Bangalore", flightName: "SpiceJet SG602", price: 5300, time: "05:30 PM", duration: "1h 55m", pilotName: "Captain Varun" },
{ from: "Delhi", to: "Bangalore", flightName: "GoAir G702", price: 5600, time: "07:30 PM", duration: "1h 50m", pilotName: "Captain Naveen" },
{ from: "Delhi", to: "Bangalore", flightName: "IndiGo 6E803", price: 5700, time: "09:30 PM", duration: "1h 55m", pilotName: "Captain Rohit" },

// Delhi → Chennai
{ from: "Delhi", to: "Chennai", flightName: "SpiceJet SG301", price: 5500, time: "08:00 AM", duration: "2h 05m", pilotName: "Captain Varun" },
{ from: "Delhi", to: "Chennai", flightName: "Vistara UK302", price: 5600, time: "02:00 PM", duration: "2h 10m", pilotName: "Captain Akhil" },
{ from: "Delhi", to: "Chennai", flightName: "AirIndia AI303", price: 5700, time: "04:30 PM", duration: "2h 05m", pilotName: "Captain Ramesh" },
{ from: "Delhi", to: "Chennai", flightName: "IndiGo 6E304", price: 5800, time: "06:30 PM", duration: "2h 10m", pilotName: "Captain Rohit" },
{ from: "Delhi", to: "Chennai", flightName: "GoAir G703", price: 5900, time: "08:30 PM", duration: "2h 05m", pilotName: "Captain Naveen" },
{ from: "Delhi", to: "Chennai", flightName: "SpiceJet SG603", price: 6000, time: "10:30 PM", duration: "2h 10m", pilotName: "Captain Varun" },

// Delhi → Hyderabad
{ from: "Delhi", to: "Hyderabad", flightName: "GoAir G501", price: 5000, time: "10:00 AM", duration: "1h 45m", pilotName: "Captain Naveen" },
{ from: "Delhi", to: "Hyderabad", flightName: "IndiGo 6E502", price: 5200, time: "04:00 PM", duration: "1h 50m", pilotName: "Captain Deepak" },
{ from: "Delhi", to: "Hyderabad", flightName: "AirIndia AI503", price: 5300, time: "06:30 PM", duration: "1h 45m", pilotName: "Captain Sanjay" },
{ from: "Delhi", to: "Hyderabad", flightName: "Vistara UK504", price: 5400, time: "07:30 PM", duration: "1h 50m", pilotName: "Captain Rohan" },
{ from: "Delhi", to: "Hyderabad", flightName: "SpiceJet SG604", price: 5500, time: "08:30 PM", duration: "1h 45m", pilotName: "Captain Akhil" },
{ from: "Delhi", to: "Hyderabad", flightName: "IndiGo 6E804", price: 5600, time: "09:30 PM", duration: "1h 50m", pilotName: "Captain Naveen" },


// Hyderabad → Others
// Hyderabad → Delhi
{ from: "Hyderabad", to: "Delhi", flightName: "AirIndia AI101", price: 6100, time: "06:00 AM", duration: "2h 05m", pilotName: "Captain Ramesh" },
{ from: "Hyderabad", to: "Delhi", flightName: "IndiGo 6E102", price: 6200, time: "08:00 AM", duration: "2h 10m", pilotName: "Captain Suresh" },
{ from: "Hyderabad", to: "Delhi", flightName: "Vistara UK501", price: 6300, time: "10:00 AM", duration: "2h 15m", pilotName: "Captain Manoj" },
{ from: "Hyderabad", to: "Delhi", flightName: "SpiceJet SG601", price: 6400, time: "12:00 PM", duration: "2h 20m", pilotName: "Captain Rohan" },
{ from: "Hyderabad", to: "Delhi", flightName: "GoAir G701", price: 6500, time: "03:00 PM", duration: "2h 10m", pilotName: "Captain Deepak" },
{ from: "Hyderabad", to: "Delhi", flightName: "IndiGo 6E802", price: 6600, time: "05:00 PM", duration: "2h 15m", pilotName: "Captain Sanjay" },

// Hyderabad → Bangalore
{ from: "Hyderabad", to: "Bangalore", flightName: "IndiGo 6E201", price: 5000, time: "06:30 AM", duration: "1h 20m", pilotName: "Captain Rohit" },
{ from: "Hyderabad", to: "Bangalore", flightName: "AirIndia AI202", price: 5200, time: "08:30 AM", duration: "1h 25m", pilotName: "Captain Sanjay" },
{ from: "Hyderabad", to: "Bangalore", flightName: "Vistara UK502", price: 5300, time: "10:30 AM", duration: "1h 20m", pilotName: "Captain Anil" },
{ from: "Hyderabad", to: "Bangalore", flightName: "SpiceJet SG602", price: 5400, time: "01:00 PM", duration: "1h 25m", pilotName: "Captain Varun" },
{ from: "Hyderabad", to: "Bangalore", flightName: "GoAir G702", price: 5500, time: "03:00 PM", duration: "1h 20m", pilotName: "Captain Naveen" },
{ from: "Hyderabad", to: "Bangalore", flightName: "IndiGo 6E803", price: 5600, time: "05:00 PM", duration: "1h 25m", pilotName: "Captain Rohit" },

// Hyderabad → Chennai
{ from: "Hyderabad", to: "Chennai", flightName: "SpiceJet SG301", price: 5200, time: "07:00 AM", duration: "1h 20m", pilotName: "Captain Varun" },
{ from: "Hyderabad", to: "Chennai", flightName: "Vistara UK302", price: 5300, time: "09:00 AM", duration: "1h 25m", pilotName: "Captain Akhil" },
{ from: "Hyderabad", to: "Chennai", flightName: "AirIndia AI303", price: 5400, time: "11:00 AM", duration: "1h 20m", pilotName: "Captain Ramesh" },
{ from: "Hyderabad", to: "Chennai", flightName: "IndiGo 6E304", price: 5500, time: "01:00 PM", duration: "1h 25m", pilotName: "Captain Rohit" },
{ from: "Hyderabad", to: "Chennai", flightName: "GoAir G703", price: 5600, time: "03:00 PM", duration: "1h 20m", pilotName: "Captain Naveen" },
{ from: "Hyderabad", to: "Chennai", flightName: "SpiceJet SG603", price: 5700, time: "05:00 PM", duration: "1h 25m", pilotName: "Captain Varun" },

// Hyderabad → Hyderabad (optional if you want self-route)
// Bangalore → Others
// Bangalore → Delhi
{ from: "Bangalore", to: "Delhi", flightName: "AirIndia AI101", price: 6000, time: "06:00 AM", duration: "2h 30m", pilotName: "Captain Ramesh" },
{ from: "Bangalore", to: "Delhi", flightName: "IndiGo 6E102", price: 6100, time: "08:00 AM", duration: "2h 35m", pilotName: "Captain Suresh" },
{ from: "Bangalore", to: "Delhi", flightName: "Vistara UK501", price: 6200, time: "10:00 AM", duration: "2h 40m", pilotName: "Captain Manoj" },
{ from: "Bangalore", to: "Delhi", flightName: "SpiceJet SG601", price: 6300, time: "12:00 PM", duration: "2h 35m", pilotName: "Captain Rohan" },
{ from: "Bangalore", to: "Delhi", flightName: "GoAir G701", price: 6400, time: "03:00 PM", duration: "2h 30m", pilotName: "Captain Deepak" },
{ from: "Bangalore", to: "Delhi", flightName: "IndiGo 6E802", price: 6500, time: "05:00 PM", duration: "2h 35m", pilotName: "Captain Sanjay" },

// Bangalore → Hyderabad
{ from: "Bangalore", to: "Hyderabad", flightName: "IndiGo 6E201", price: 5000, time: "06:30 AM", duration: "1h 20m", pilotName: "Captain Rohit" },
{ from: "Bangalore", to: "Hyderabad", flightName: "AirIndia AI202", price: 5200, time: "08:30 AM", duration: "1h 25m", pilotName: "Captain Sanjay" },
{ from: "Bangalore", to: "Hyderabad", flightName: "Vistara UK502", price: 5300, time: "10:30 AM", duration: "1h 20m", pilotName: "Captain Anil" },
{ from: "Bangalore", to: "Hyderabad", flightName: "SpiceJet SG602", price: 5400, time: "01:00 PM", duration: "1h 25m", pilotName: "Captain Varun" },
{ from: "Bangalore", to: "Hyderabad", flightName: "GoAir G702", price: 5500, time: "03:00 PM", duration: "1h 20m", pilotName: "Captain Naveen" },
{ from: "Bangalore", to: "Hyderabad", flightName: "IndiGo 6E803", price: 5600, time: "05:00 PM", duration: "1h 25m", pilotName: "Captain Rohit" },

{ from: "Bangalore", to: "Mumbai", flightName: "IndiGo 6E201", price: 5000, time: "06:30 AM", duration: "1h 20m", pilotName: "Captain Rohit" },
{ from: "Bangalore", to: "Mumbai", flightName: "AirIndia AI202", price: 5200, time: "08:30 AM", duration: "1h 25m", pilotName: "Captain Sanjay" },
{ from: "Bangalore", to: "Mumbai", flightName: "Vistara UK502", price: 5300, time: "10:30 AM", duration: "1h 20m", pilotName: "Captain Anil" },
{ from: "Bangalore", to: "Mumbai", flightName: "SpiceJet SG602", price: 5400, time: "01:00 PM", duration: "1h 25m", pilotName: "Captain Varun" },
{ from: "Bangalore", to: "Mumbai", flightName: "GoAir G702", price: 5500, time: "03:00 PM", duration: "1h 20m", pilotName: "Captain Naveen" },
{ from: "Bangalore", to: "Mumbai", flightName: "IndiGo 6E803", price: 5600, time: "05:00 PM", duration: "1h 25m", pilotName: "Captain Rohit" },

{ from: "Bangalore", to: "Chennai", flightName: "IndiGo 6E201", price: 5000, time: "06:30 AM", duration: "1h 20m", pilotName: "Captain Rohit" },
{ from: "Bangalore", to: "Chennai", flightName: "AirIndia AI202", price: 5200, time: "08:30 AM", duration: "1h 25m", pilotName: "Captain Sanjay" },
{ from: "Bangalore", to: "Chennai", flightName: "Vistara UK502", price: 5300, time: "10:30 AM", duration: "1h 20m", pilotName: "Captain Anil" },
{ from: "Bangalore", to: "Chennai", flightName: "SpiceJet SG602", price: 5400, time: "01:00 PM", duration: "1h 25m", pilotName: "Captain Varun" },
{ from: "Bangalore", to: "Chennai", flightName: "GoAir G702", price: 5500, time: "03:00 PM", duration: "1h 20m", pilotName: "Captain Naveen" },
{ from: "Bangalore", to: "Chennai", flightName: "IndiGo 6E803", price: 5600, time: "05:00 PM", duration: "1h 25m", pilotName: "Captain Rohit" },


];

export default flightData;
