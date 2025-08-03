 const students = [
      {
        name: "fatima",
        age: 21,
        course: "Computer Science",
        email: "ali.khan@example.com",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmf4NlFls31qGMTqzjbaNgxmoNwClN9140-A&s"
      },
      {
        name: "maira",
        age: 22,
        course: "Business Administration",
        email: "sara.ahmed@example.com",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkCXbr1z50YoMtogtgo3ZtPvnNAEhdJY2J1Q&s"
      },
      {
        name: "Usman Raza",
        age: 23,
        course: "Electrical Engineering",
        email: "usman.raza@example.com",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdWVUPAuOsGF7X1lC912XzuUIJoNzxIDd1qQ&s"
      }
    ];

    const container = document.getElementById("cardContainer");

    students.forEach(student => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${student.image}" alt="${student.name}" />
        <h3>${student.name}</h3>
        <p><strong>Age:</strong> ${student.age}</p>
        <p><strong>Course:</strong> ${student.course}</p>
        <p><strong>Email:</strong><br>${student.email}</p>
      `;
      container.appendChild(card);
    });