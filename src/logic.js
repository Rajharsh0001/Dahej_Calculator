export function calculateDahej({ age, height, skinColor, caste, job, salary }) {
  let amount = 500000; // Base amount

  // Caste: 100,000 INR per character
  amount += caste.length * 100000;

  // Job
  if (job === 'Government') {
    amount += 600000;
  } else if (job === 'Private') {
    amount += 400000;
  }
  else if (job === 'Jobless') {
    amount -= 300000;
  }
  else if (job === 'Business') {
    amount += 200000;
  }

  // // Salary: 10% of salary
  // amount += parseFloat(salary) * 0.1;

  // Age
  const ageNum = parseInt(age);
  if (ageNum >= 18 && ageNum <= 30) {
    amount += 250000;
  } else if (ageNum > 32) {
    amount -= 200000;
  }

  // Height
  if (parseFloat(height) > 170) {
    amount += 200000;
  }
  else if (parseFloat(height) < 150) {
    amount += 50000;
  }


  // Skin Color
  if (['Very Fair', 'Pale Fair'].includes(skinColor)) {
    amount += 300000;
  } 
  else if (['Wheatish', 'Olive', 'Medium Beige'].includes(skinColor)) {
    amount += 200000;
  }
  else if (['Dusky', 'Brown', 'Deep Brown'].includes(skinColor)) {
    amount += 100000;
  }
  else if (['Very Dark'].includes(skinColor)) {
    amount -= 100000;
  }

  //Salary 
  const salaryNum = parseInt(salary);
  if (salaryNum >= 60000 ) {
    amount += 650000;
  } else if (salaryNum >= 40000 && salaryNum <= 60000) {
    amount += 500000;
  }
  else if (salaryNum >= 20000 && salaryNum <= 40000) {
    amount += 250000;
  }
  else if (salaryNum >= 10000 && salaryNum <= 20000) {
    amount += 100000;
  }
  else if (salaryNum >= 0 && salaryNum <= 10000) {
    amount -= 500000;
  }


  return Math.max(0, Math.round(amount));
}