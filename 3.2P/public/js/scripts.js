// Builds one Materialize card for each risk and adds it to the page
const addCards = (items) => {
  items.forEach((item) => {
    const itemToAppend =
      '<div class="col s12 m6 l4">' +
        '<div class="card medium hoverable">' +
          '<div class="card-image waves-effect waves-block waves-light">' +
            '<img class="activator" src="' + item.image + '" alt="' + item.title + '">' +
          '</div>' +
          '<div class="card-content">' +
            '<p class="code">' + item.code + '</p>' +
            '<span class="card-title activator grey-text text-darken-4">' + item.title +
              '<i class="material-icons right">more_vert</i></span>' +
            '<p><a href="' + item.link + '" target="_blank" rel="noopener">Read on OWASP</a></p>' +
          '</div>' +
          '<div class="card-reveal">' +
            '<span class="card-title grey-text text-darken-4">' + item.title +
              '<i class="material-icons right">close</i></span>' +
            '<p>' + item.description + '</p>' +
            '<p class="fix">' + item.example + '</p>' +
          '</div>' +
        '</div>' +
      '</div>';
    $("#card-section").append(itemToAppend);
    $("#risk").append('<option value="' + item.code + '">' + item.code + " – " + item.title + "</option>");
  });
  $("select").formSelect();
};

// Reads the modal form (no database yet, so it is only shown on screen)
const formSubmitted = () => {
  const formData = {
    name: $("#name").val(),
    risk: $("#risk").val(),
    tip: $("#tip").val()
  };
  console.log(formData);
  if (!formData.name || !formData.risk || !formData.tip) {
    M.toast({ html: "Please fill in every field" });
    return;
  }
  M.toast({ html: "Thanks " + formData.name + "! Your tip was received." });
  $("#tipModal").modal("close");
};

// Calls the GET REST endpoint on our Express server
const getRisks = () => {
  $.get("/api/risks", (response) => {
    if (response.statusCode === 200) {
      addCards(response.data);
    }
  });
};

$(document).ready(function () {
  $(".modal").modal();
  $("#formSubmit").click(() => {
    formSubmitted();
  });
  getRisks();
});
