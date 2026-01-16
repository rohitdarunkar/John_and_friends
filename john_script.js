let employees = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" }
];


function PrintDeveloperbyMap() {
  employees.map((emp) => {
    if (emp.profession === "developer") {
      console.log(emp);
    }
  });
}


function PrintDeveloperbyForEach() {
  employees.forEach((emp) => {
    if (emp.profession === "developer") {
      console.log(emp);
    }
  });
}


function addData() {
  let newEmployee = {
    id: 4,
    name: "susan",
    age: "20",
    profession: "intern"
  };

  employees.push(newEmployee);
  console.log(employees);
}


function removeAdmin() {
  let updatedEmployees = employees.filter(
    (emp) => emp.profession !== "admin"
  );
  console.log(updatedEmployees);
}


function concatenateArray() {
  let newEmployees = [
    { id: 5, name: "alex", age: "23", profession: "designer" },
    { id: 6, name: "emma", age: "22", profession: "tester" },
    { id: 7, name: "mike", age: "24", profession: "manager" }
  ];

  let combinedArray = employees.concat(newEmployees);
  console.log(combinedArray);
}
