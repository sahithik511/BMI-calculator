function calculateBMI() {
  let weight = document.getElementById("weight").value;
  let cm = document.getElementById("cm").value;
  let feet = document.getElementById("feet").value;
  let inch = document.getElementById("inch").value;

  if (weight === "") {
    alert("Please enter weight");
    return;
  }

  let height;

  if (cm) {
    height = cm / 100;
  } else if (feet) {
    height = ((feet * 12) + Number(inch)) * 0.0254;
  } else {
    alert("Enter height");
    return;
  }

  let bmi = weight / (height * height);
  let category = "";
  let tip = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    tip = "Eat nutritious food and increase calorie intake.";
    color = "orange";
  } else if (bmi < 25) {
    category = "Normal";
    tip = "Great! Maintain your healthy lifestyle.";
    color = "green";
  } else if (bmi < 30) {
    category = "Overweight";
    tip = "Try regular exercise and balanced diet.";
    color = "darkorange";
  } else {
    category = "Obese";
    tip = "Consult a doctor and adopt a healthy routine.";
    color = "red";
  }

  document.getElementById("result").innerHTML = bmi.toFixed(2);
  document.getElementById("category").innerHTML = category;
  document.getElementById("category").style.color = color;
  document.getElementById("tips").innerHTML = tip;
}

function resetFields() {
  document.querySelectorAll("input").forEach(input => input.value = "");
  document.getElementById("result").innerHTML = "";
  document.getElementById("category").innerHTML = "";
  document.getElementById("tips").innerHTML = "";
}
