// Fills the risks collection with the OWASP Top 10 (run once with: npm run seed)
const mongoose = require("mongoose");
const { connectDB } = require("./db");
const Risk = require("./models/Risk");

const risks = [
  { code: "A01", name: "Broken Access Control", category: "Access", image: "images/a01.svg",
    summary: "Users can reach data or actions that should be off-limits to them.",
    exampleAttack: "Changing /orders/105 to /orders/106 in the URL shows another customer's order.",
    prevention: "Check ownership and role on the server for every request; deny by default.",
    referenceUrl: "https://owasp.org/Top10/A01_2021-Broken_Access_Control/" },
  { code: "A02", name: "Cryptographic Failures", category: "Data protection", image: "images/a02.svg",
    summary: "Sensitive data is stored or sent without strong encryption.",
    exampleAttack: "A leaked database dump contains passwords hashed with plain MD5.",
    prevention: "Use HTTPS everywhere and hash passwords with bcrypt or Argon2.",
    referenceUrl: "https://owasp.org/Top10/A02_2021-Cryptographic_Failures/" },
  { code: "A03", name: "Injection", category: "Input handling", image: "images/a03.svg",
    summary: "User input is treated as code inside a query or command.",
    exampleAttack: "Typing ' OR '1'='1 into a login box bypasses the password check.",
    prevention: "Validate input and use parameterised queries or an ODM like Mongoose.",
    referenceUrl: "https://owasp.org/Top10/A03_2021-Injection/" },
  { code: "A04", name: "Insecure Design", category: "Design", image: "images/a04.svg",
    summary: "The flaw is in the design itself, so perfect code cannot fix it.",
    exampleAttack: "A cinema site lets one user hold every seat without paying, blocking sales.",
    prevention: "Do threat modelling early and add limits to business flows.",
    referenceUrl: "https://owasp.org/Top10/A04_2021-Insecure_Design/" },
  { code: "A05", name: "Security Misconfiguration", category: "Configuration", image: "images/a05.svg",
    summary: "Unsafe default settings or extra features are left switched on.",
    exampleAttack: "An error page shows a full stack trace with file paths and library versions.",
    prevention: "Harden every environment and turn off detailed errors in production.",
    referenceUrl: "https://owasp.org/Top10/A05_2021-Security_Misconfiguration/" },
  { code: "A06", name: "Vulnerable and Outdated Components", category: "Supply chain", image: "images/a06.svg",
    summary: "The app depends on libraries with publicly known holes.",
    exampleAttack: "An old npm package with a known exploit is still listed in package.json.",
    prevention: "Run npm audit regularly and remove or update unused packages.",
    referenceUrl: "https://owasp.org/Top10/A06_2021-Vulnerable_and_Outdated_Components/" },
  { code: "A07", name: "Identification and Authentication Failures", category: "Authentication", image: "images/a07.svg",
    summary: "Logins and sessions are weak enough to be guessed or hijacked.",
    exampleAttack: "A bot tries thousands of leaked passwords against the login form.",
    prevention: "Rate-limit logins, support MFA and expire sessions properly.",
    referenceUrl: "https://owasp.org/Top10/A07_2021-Identification_and_Authentication_Failures/" },
  { code: "A08", name: "Software and Data Integrity Failures", category: "Integrity", image: "images/a08.svg",
    summary: "Code, updates or data are trusted without checking where they came from.",
    exampleAttack: "A build pipeline pulls a tampered package and ships it to users.",
    prevention: "Verify signatures and lock down who can change the CI/CD pipeline.",
    referenceUrl: "https://owasp.org/Top10/A08_2021-Software_and_Data_Integrity_Failures/" },
  { code: "A09", name: "Security Logging and Monitoring Failures", category: "Monitoring", image: "images/a09.svg",
    summary: "Attacks are missed because events are not logged or reviewed.",
    exampleAttack: "Hundreds of failed logins happen overnight and nobody is alerted.",
    prevention: "Log logins, access failures and errors, and set up alerts.",
    referenceUrl: "https://owasp.org/Top10/A09_2021-Security_Logging_and_Monitoring_Failures/" },
  { code: "A10", name: "Server-Side Request Forgery", category: "Network", image: "images/a10.svg",
    summary: "The server fetches a URL chosen by the attacker.",
    exampleAttack: "An 'import from URL' feature is pointed at the cloud metadata address.",
    prevention: "Allow-list destination hosts and block internal IP ranges.",
    referenceUrl: "https://owasp.org/Top10/A10_2021-Server-Side_Request_Forgery_%28SSRF%29/" }
];

connectDB()
  .then(async () => {
    await Risk.deleteMany({}); // start fresh so running it twice doesn't duplicate data
    const saved = await Risk.insertMany(risks);
    console.log(`Seeded ${saved.length} risks into the risks collection`);
  })
  .catch((err) => console.error("Seeding failed:", err.message))
  .finally(() => mongoose.disconnect());
