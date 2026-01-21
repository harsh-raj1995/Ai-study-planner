document.getElementById("plannerForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  output.innerText = "Generating personalized study plan...";

  const data = {
    subjects: subjects.value,
    hours: hours.value,
    exam: exam.value,
    weak: weak.value
  };

  try {
    const response = await fetch("/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await response.json();
    console.log("Backend response:", result);
    output.innerHTML = result.plan
  .replace(/\n/g, "<br>")
  .replace(/Day (\d+)/g, "<br><strong>Day $1</strong>");


  } catch (err) {
    output.innerText = "Error generating plan.";
  }
});
