function addRequest() {
  let name = document.getElementById("name").value;
  let service = document.getElementById("service").value;
  let location = document.getElementById("location").value;

  if (!name || !location) {
    alert("Please fill all fields");
    return;
  }

  let request = {
    name: name,
    service: service,
    location: location,
    time: new Date().toLocaleString()
  };

  let requests = JSON.parse(localStorage.getItem("requests")) || [];
  requests.push(request);
  localStorage.setItem("requests", JSON.stringify(requests));

  alert("Request submitted successfully!");

  document.getElementById("name").value = "";
  document.getElementById("location").value = "";
}
