let registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function(e) {
    e.preventDefault();

    // Get values from form
    let name = document.getElementById("regName").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let password = document.getElementById("regPassword").value;

    // Check if email already exists using Array method
    let existing = users.find(user => user.email === email);
    if (existing) {
      document.getElementById("registerMsg").textContent = "Email already registered!";
      document.getElementById("registerMsg").style.color = "red";
      return;
    }

    // Create new user as Object and push to Array
    let newUser = {
      name: name,
      email: email,
      password: password
    };

    users.push(newUser);
    saveUsers();

    document.getElementById("registerMsg").textContent = "Registered successfully! Redirecting to Login...";
    document.getElementById("registerMsg").style.color = "green";

    // Redirect to login after 1 second
    setTimeout(() => { window.location.href = "index.html"; }, 1000);
  });
}

// ============ LOGIN ============
let loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;

    // Find user using Array find()
    let foundUser = users.find(user => user.email === email && user.password === password);

    if (foundUser) {
      // Save logged in user
      localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
      window.location.href = "list.html";
    } else {
      document.getElementById("loginMsg").textContent = "Invalid email or password!";
      document.getElementById("loginMsg").style.color = "red";
    }
  });
}

// ============ LIST PAGE ============
let userList = document.getElementById("userList");
if (userList) {
  let loggedIn = JSON.parse(localStorage.getItem("loggedInUser"));

  // If no one logged in, go back to login
  if (!loggedIn) {
    window.location.href = "index.html";
  } else {
    document.getElementById("welcomeUser").textContent = loggedIn.name;

    // If no users yet
    if (users.length === 0) {
      userList.innerHTML = "<tr><td colspan='4' style='text-align:center'>No users registered yet.</td></tr>";
    } else {
      // Use for loop to display all users from Array
      let output = "";
      for (let i = 0; i < users.length; i++) {
        output += "<tr>";
        output += "<td>" + (i + 1) + "</td>";
        output += "<td>" + users[i].name + "</td>";
        output += "<td>" + users[i].email + "</td>";
        output += "<td><button class='delete-btn' onclick='deleteUser(" + i + ")'>Delete</button></td>";
        output += "</tr>";
      }
      userList.innerHTML = output;
    }
  }
}

// ============ DELETE USER ============
function deleteUser(index) {
  // Remove user from array
  users.splice(index, 1);
  saveUsers();
  location.reload(); // Refresh list
}

// ============ LOGOUT ============
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}
