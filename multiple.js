const salary = 21000;

const isBCS = true;

const height = 68;

const hasCar = false;

height = 71;

if (salary > 20000 && height > 66) {
  console.log(" su -------- patro r");
} else {
  console.log(" onno patro khuji ");
}

if (salary > 25000 || height > 72 || isBCS == true) {
  console.log(" eso baba kobul ");
} else {
  console.log("name ki tor mokbul ");
}

if (salary > 25000 && height > 72 && isBCS == true) {
  console.log(" eso baba kobul ");
} else {
  console.log("name ki tor mokbul ");
}
//---------------------------------COMPLEX CONDITION---------------------------

if ((salary > 25000 && hasCar == true) || isBCS == true) {
  console.log(" tomar 10n gosti raji ");
}

if ((salary > 25000 || hasCar == true) && isBCS == true) {
  console.log(" tomar 10n gosti raji ");
}


