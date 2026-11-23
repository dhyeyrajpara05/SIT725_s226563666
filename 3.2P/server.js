// SIT725 Task 3.2P - Express app + Materialize UI + GET REST endpoint
// Domain: OWASP Top 10 web security risks (instead of the kitten cards demo)
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

// Serve the client (HTML, CSS, JS, images) from the public folder
app.use(express.static(__dirname + "/public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// The card data the client will request
const cardList = [
  {
    code: "A01",
    title: "Broken Access Control",
    image: "images/a01.svg",
    link: "https://owasp.org/Top10/A01_2021-Broken_Access_Control/",
    description: "Users can reach pages or data they should not, e.g. changing an ID in the URL to see someone else's account.",
    example: "Fix: check permissions on the server for every request."
  },
  {
    code: "A02",
    title: "Cryptographic Failures",
    image: "images/a02.svg",
    link: "https://owasp.org/Top10/A02_2021-Cryptographic_Failures/",
    description: "Sensitive data is sent or stored without proper encryption, like passwords saved in plain text.",
    example: "Fix: use HTTPS and hash passwords with bcrypt."
  },
  {
    code: "A03",
    title: "Injection",
    image: "images/a03.svg",
    link: "https://owasp.org/Top10/A03_2021-Injection/",
    description: "Untrusted input is run as part of a query or command, as in SQL injection or cross-site scripting.",
    example: "Fix: validate input and use parameterised queries."
  },
  {
    code: "A04",
    title: "Insecure Design",
    image: "images/a04.svg",
    link: "https://owasp.org/Top10/A04_2021-Insecure_Design/",
    description: "The weakness is in the plan itself, such as a password reset that relies only on easy security questions.",
    example: "Fix: think about threats while designing, not after."
  },
  {
    code: "A05",
    title: "Security Misconfiguration",
    image: "images/a05.svg",
    link: "https://owasp.org/Top10/A05_2021-Security_Misconfiguration/",
    description: "Default passwords, open cloud storage or detailed error messages left switched on in production.",
    example: "Fix: harden settings and turn off what is not needed."
  },
  {
    code: "A06",
    title: "Vulnerable Components",
    image: "images/a06.svg",
    link: "https://owasp.org/Top10/A06_2021-Vulnerable_and_Outdated_Components/",
    description: "The app uses old libraries or packages with known security holes.",
    example: "Fix: run npm audit and keep dependencies updated."
  },
  {
    code: "A07",
    title: "Authentication Failures",
    image: "images/a07.svg",
    link: "https://owasp.org/Top10/A07_2021-Identification_and_Authentication_Failures/",
    description: "Weak logins that allow password guessing, reused sessions or no multi-factor authentication.",
    example: "Fix: rate-limit logins and support MFA."
  },
  {
    code: "A08",
    title: "Integrity Failures",
    image: "images/a08.svg",
    link: "https://owasp.org/Top10/A08_2021-Software_and_Data_Integrity_Failures/",
    description: "Code or updates are trusted without checking where they came from, e.g. an unverified plugin.",
    example: "Fix: verify signatures and protect the build pipeline."
  },
  {
    code: "A09",
    title: "Logging Failures",
    image: "images/a09.svg",
    link: "https://owasp.org/Top10/A09_2021-Security_Logging_and_Monitoring_Failures/",
    description: "Attacks go unnoticed because important events are not logged or nobody checks the logs.",
    example: "Fix: log logins and errors, and set up alerts."
  },
  {
    code: "A10",
    title: "Server-Side Request Forgery",
    image: "images/a10.svg",
    link: "https://owasp.org/Top10/A10_2021-Server-Side_Request_Forgery_%28SSRF%29/",
    description: "The server can be tricked into fetching a URL chosen by the attacker, including internal systems.",
    example: "Fix: only allow requests to approved addresses."
  }
];

// GET endpoint the client calls to load the cards
app.get("/api/risks", (req, res) => {
  res.json({ statusCode: 200, data: cardList, message: "Success" });
});

app.listen(port, () => {
  console.log("App listening to: " + port);
});
