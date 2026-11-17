// Calls the GET endpoints on the server and shows the result on the page
document.querySelectorAll("button[data-op]").forEach((button) => {
  button.addEventListener("click", () => {
    const a = document.getElementById("a").value;
    const b = document.getElementById("b").value;
    const operation = button.dataset.op;
    const url = `/${operation}?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}`;

    document.getElementById("request").innerText = "GET " + url;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        document.getElementById("result").innerText = data.error
          ? "Error: " + data.error
          : `${data.a} ${operation} ${data.b} = ${data.result}`;
      })
      .catch(() => {
        document.getElementById("result").innerText = "Could not reach the server";
      });
  });
});
