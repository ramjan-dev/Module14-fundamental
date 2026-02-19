const isLeader = true;
//if ( isLeader === true)
/**
 * 
 * if (isLeader ) {
  console.log(" leader asche  ! chair charo  ");
} 
 
else {
  console.log(" vitore dukte dibi no ");
}

 */

const isPassed = false;
// if ( isPassed === false)
if (!isPassed) {
  console.log(" toke biya dimu");
} 
else {
  console.log(" tumi amader noyon er moni ");
}

/// ---- Not true

if (!true) {
  console.log(" this will noi run because !true returns false");
}

// -------------- not false

if (!false) {
  console.log(" This will run because ! false returns trus ");
}

// ---------- More Examples \

!true; // ! t returns false

!false; // ! f returns true

!""; // ! f returns true

!" Cat "; // !t returns false



// ---------- checking for Falsy Values  


let inputValue = null;
if ( ! inputValue ){

    console.log ( " Input vlue is falsy ")
}

//----------------------------- if Else Statement ------------ 

let a = 2;
if ( a < 8 ){

    console.log ( "number is less than 8 ");
}
else if ( a==8 ){
    console.log ( ' Number is equal to 8 ')
}

else {
    console.log ( " Number is greater than 8")
}

//---------------------------if Else Statement ------------