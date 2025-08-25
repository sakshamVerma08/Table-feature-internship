const sampleData = [
  [
    "John Doe",
    "Manager",
    "Engineering",
    "Senior",
    "5 years",
    "Active",
    "$95,000",
  ],
  [
    "Jane Smith",
    "Developer",
    "Product",
    "Mid-level",
    "3 years",
    "Active",
    "$75,000",
  ],
  [
    "Mike Johnson",
    "Designer",
    "Marketing",
    "Junior",
    "1 year",
    "Inactive",
    "$55,000",
  ],
  [
    "Sarah Wilson",
    "Analyst",
    "Sales",
    "Senior",
    "7 years",
    "Active",
    "$85,000",
  ],
  [
    "David Brown",
    "Consultant",
    "Operations",
    "Mid-level",
    "4 years",
    "Active",
    "$70,000",
  ],
];

// Dropdown options
const dropdownOptions = [
  { value: "option1", label: "Standard Process" },
  { value: "option2", label: "Express Service" },
  { value: "option3", label: "Premium Package" },
  { value: "option4", label: "Custom Solution" },
];

// Store user selections
let rowData = sampleData.map((_, i) => ({
  id: i + 1,
  dropdown: "",
  radio: "",
}));


const tbody = document.getElementById("table-body");
const summaryDiv = document.getElementById("summary-content");

// Function to update summary
function updateSummary() {
  summaryDiv.innerHTML = "";
  rowData.forEach((row, i) => {
    const div = document.createElement("div");
    div.className = "summary-item";
    div.innerHTML = `
          <strong>Row ${row.id}: ${sampleData[i][0]}</strong><br>
          Service: ${
            row.dropdown
              ? dropdownOptions.find((opt) => opt.value === row.dropdown).label
              : "None"
          }<br>
          ${
            row.radio
              ? "Option: " +
                (row.radio === "consultation"
                  ? "Free Consultation"
                  : "Full Implementation")
              : ""
          }
        `;
    summaryDiv.appendChild(div);
  });
}

// Render rows
sampleData.forEach((row, index) => {
  const tr = document.createElement("tr");

  // Name
  const tdName = document.createElement("td");
  tdName.textContent = row[0];
  tr.appendChild(tdName);

  // Service dropdown + conditional radios
  const tdService = document.createElement("td");
  const select = document.createElement("select");
  console.log(select);
  select.innerHTML =
    `<option value="">Select service...</option>` +
    dropdownOptions
      .map((opt) => `<option value="${opt.value}">${opt.label}</option>`)
      .join("");

  select.addEventListener("change", (e) => {
    rowData[index].dropdown = e.target.value;
    rowData[index].radio = ""; // reset radio
    renderRadios();
    updateSummary();
  });
  tdService.appendChild(select);

  // Radio container (appears only if "option4" is chosen)
  const radioDiv = document.createElement("div");
  tdService.appendChild(radioDiv);

  function renderRadios() {
    radioDiv.innerHTML = "";
    if (rowData[index].dropdown === "option4") {
      radioDiv.className = "radio-box";
      radioDiv.innerHTML = `
            <label><input type="radio" name="radio-${index}" value="consultation"> Free Consultation</label><br>
            <label><input type="radio" name="radio-${index}" value="implementation"> Full Implementation</label>
          `;
      // Handle radio change
      radioDiv.querySelectorAll("input[type=radio]").forEach((radio) => {
        radio.addEventListener("change", (e) => {
          rowData[index].radio = e.target.value;
          updateSummary();
        });
      });
    } else {
      radioDiv.className = "";
    }
  }

  tr.appendChild(tdService);

  // Other columns
  for (let i = 1; i < row.length; i++) {
    const td = document.createElement("td");
    td.textContent = row[i];
    tr.appendChild(td);
  }

  tbody.appendChild(tr);
});

updateSummary();
