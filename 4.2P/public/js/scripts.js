// Builds one Materialize card for each risk returned by the server
const addCards = (items) => {
  $("#card-section").empty();
  items.forEach((item) => {
    const card =
      '<div class="col s12 m6 l4">' +
        '<div class="card hoverable">' +
          '<div class="card-image waves-effect waves-block waves-light">' +
            '<img class="activator" src="' + item.image + '" alt="' + item.name + '">' +
          '</div>' +
          '<div class="card-content">' +
            '<p class="code">' + item.code + '</p>' +
            '<span class="card-title activator grey-text text-darken-4">' + item.name +
              '<i class="material-icons right">more_vert</i></span>' +
            '<div class="chip">' + item.category + '</div>' +
            '<p>' + item.summary + '</p>' +
          '</div>' +
          '<div class="card-reveal">' +
            '<span class="card-title grey-text text-darken-4">' + item.name +
              '<i class="material-icons right">close</i></span>' +
            '<p class="attack"><b>Example attack:</b> ' + item.exampleAttack + '</p>' +
            '<p class="fix"><b>Prevention:</b> ' + item.prevention + '</p>' +
            '<p><a href="' + item.referenceUrl + '" target="_blank" rel="noopener">Read more on OWASP</a></p>' +
          '</div>' +
        '</div>' +
      '</div>';
    $("#card-section").append(card);
    $("#risk").append('<option value="' + item.code + '">' + item.code + " – " + item.name + "</option>");
  });
  $("select").formSelect();
};

// Text from users is escaped before it goes on the page (stops XSS)
const escapeHtml = (text) => $("<div>").text(text).html();

// Shows the saved tips
const addTips = (tips) => {
  if (tips.length === 0) return;
  $("#tip-list").empty();
  tips.forEach((tip) => {
    $("#tip-list").append(
      '<li class="collection-item">' +
        "<b>" + escapeHtml(tip.riskCode) + "</b> – " + escapeHtml(tip.message) +
        '<div class="meta">by ' + escapeHtml(tip.author) + " · " + new Date(tip.createdAt).toLocaleString() + "</div>" +
      "</li>"
    );
  });
};

// GET requests to the server
const getRisks = () => {
  $.get("/api/risks", (response) => {
    if (response.statusCode === 200) addCards(response.data);
  });
};

const getTips = () => {
  $.get("/api/tips", (response) => {
    if (response.statusCode === 200) addTips(response.data);
  });
};

// Sends the form to the server, which validates it and saves it in MongoDB
const submitTip = () => {
  const tip = {
    author: $("#name").val(),
    riskCode: $("#risk").val(),
    message: $("#tip").val()
  };

  $.ajax({
    url: "/api/tips",
    type: "POST",
    contentType: "application/json",
    data: JSON.stringify(tip),
    success: (response) => {
      M.toast({ html: "Thanks " + escapeHtml(response.data.author) + "! Your tip was saved.", classes: "green" });
      $("#tipModal").modal("close");
      $("#name, #tip").val("");
      getTips();
    },
    error: (xhr) => {
      const msg = xhr.responseJSON ? xhr.responseJSON.message : "Something went wrong";
      M.toast({ html: escapeHtml(msg), classes: "red" });
    }
  });
};

$(document).ready(function () {
  $(".modal").modal();
  $("#formSubmit").click(() => {
    submitTip();
  });
  getRisks();
  getTips();
});
