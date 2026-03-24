function addStudent(event) {
  event.preventDefault(); // prevent default form submission

  const form = event.target;
  const data = {
    fullName: form.fullName.value,
    email: form.email.value,
    phone: form.phone.value,
    gender: form.gender.value,
    course: form.course.value,
  };

  // Basic validation for gender
  if (!data.gender) {
    alert("Please select a gender");
    return;
  }

  // Send data to backend
  fetch("http://localhost:8082/api/student", {
    // replace with your backend endpoint
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    })
    .then((res) => {
      alert("Student saved successfully!");
      form.reset(); // clear form
    })
    .catch((err) => {
      console.error(err);
      alert("Error saving student. Check console for details.");
    });
}
