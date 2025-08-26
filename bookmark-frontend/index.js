function savetocrudcrud(event) {
  event.preventDefault();

  let name = event.target.username.value;
  let email = event.target.email.value;
  let phonenumber = event.target.phonenumber.value;

  let obj = {
    Username: name,
    Email: email,
    Phonenumber: phonenumber,
  };

  axios
    .post(
      "http://localhost:4000/users/add-user",
      obj
    )
    .then((response) => {
      displayuseronscreen(response.data);
    })
    .catch((error) => {
      document.body.innerHTML =
        document.body.innerHTML + "<h4>something went wrong</h4>";
      console.log(error);
    });
}


document.addEventListener("DOMContentLoaded", () => {
  axios
    .get(
      "http://localhost:4000/users/get-user"
    )
    .then((response) => {

      for (let i = 0; i < response.data.length; i++) {
        displayuseronscreen(response.data[i]);
      }
    })
    .catch((error) => {
      console.log(error);
    });
});

function displayuseronscreen(obj) {
  let li = document.createElement("li");

  let listitem = document.createTextNode(
    `${obj.Username} - ${obj.Email} - ${obj.Phonenumber}`
  );

  li.appendChild(listitem);

  li.setAttribute("data-id", obj.id);

  let ul = document.getElementById("userlist");

  ul.appendChild(li);

  let deletebtn = document.createElement("button");
  deletebtn.textContent = "Delete";
  li.appendChild(deletebtn);

  deletebtn.addEventListener("click", function (event) {
    let id = event.target.parentElement.getAttribute("data-id");
    console.log(id);
    axios
      .delete(
        `http://localhost:4000/users/delete-user/${id}`
      )
      .then((response) => {
        console.log(response);
        //it is to remove the data from screeen
        ul.removeChild(event.target.parentElement);
      })
      .catch((error) => {
        console.log(error);
      });
  });

  let editbtn = document.createElement("button");
  editbtn.textContent = "Edit";

  editbtn.addEventListener("click", async function (event) {
    try {
      let id = event.target.parentElement.getAttribute("data-id");
      const response = await axios.get(`http://localhost:4000/users/get-user/${id}`)
      console.log(response.data);
      axios.put(`http://localhost:4000/users/update-user/${id}`, response.data)

      document.getElementById("username").value = obj.Username;
      document.getElementById("email").value = obj.Email;
      document.getElementById("phonenumber").value = obj.Phonenumber;

      ul.removeChild(event.target.parentElement);
    } catch (err) {
      console.log(err);
    }
  })
  li.appendChild(editbtn);
}