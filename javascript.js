
function helper(name, id, response){
    this.name = name;
    this.id = id;
    this.response = response;
}

function Submit() {
	nameN = document.getElementById("name").value;
    Id = document.getElementById("id").value;
    Response = document.getElementById("responce").value;
    const h = new helper(nameN,Id,response);
}

function displayQuestion(){
    const course = ["IB CS", "General CS", "Robotics"];
    const helpTypes = ["Troubleshooting", "Understanding Concept"];

    
      
    
    
    
    
    
    
    /*const INITIAL_REQUESTS = [
  {
    id: 201,
    poster: "Elena",
    course: "IB CS",
    category: "Troubleshooting",
    title: "Binary search loop misses the last element",
    details: "My while condition stops early when the target is at the end of the array. Need a second pair of eyes.",
    status: "Open",
    helpers: []
  },
  {
    id: 202,
    poster: "Marcus",
    course: "Web Apps",
    category: "Troubleshooting",
    title: "Git push rejected after editing README on GitHub",
    details: "VS Code says updates were rejected because the remote has newer commits.",
    status: "In-Progress",
    helpers:  [
    ]
  }
]*/
  }

