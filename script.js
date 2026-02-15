// // ================= STUDENT DATA =================

// const studentsAccounts = [
//   {
//     id: 816483,
//     reg: 1214182444,
//     name: "Md. Rashidul Islam Rashed",
//     semester: "5th",

//     permanentAccounts: {
//       semesterFee: 5000,
//       midtermExamFee: 400,
//       modelTestExamFee: 400,
//       registrationFee: 1000,
//       formFillUpFee: 1000,
//       stipendFee: 200,
//       tieShoulderIdCardFee: 700,
//       othersFee: 0,
//       totalPermanent: 4700,
//     },

//     paidAccounts: {
//       semesterFee: 0,
//       midtermExamFee: 0,
//       modelTestExamFee: 0,
//       registrationFee: 0,
//       formFillUpFee: 0,
//       stipendFee: 0,
//       tieShoulderIdCardFee: 0,
//       othersFee: 0,
//       totalPaid: 0,
//     },

//     dueAccounts: {
//       semesterFee: 1000,
//       midtermExamFee: 400,
//       modelTestExamFee: 400,
//       registrationFee: 1000,
//       formFillUpFee: 1000,
//       stipendFee: 200,
//       tieShoulderIdCardFee: 700,
//       othersFee: 0,
//       totalDue: 4700,
//     },
//   },
// ];

// // ================= PAYMENT DATA =================

// const payingAmount = {
//   semesterFee: 1000,
//   midtermExamFee: 400,
//   modelTestExamFee: 400,
//   registrationFee: 1000,
//   formFillUpFee: 1000,
//   stipendFee: 200,
//   tieShoulderIdCardFee: 700,
//   othersFee: 0,
// };

// // ================= HELPER FUNCTION TOTAL SUM =================
// function totalFeeSum(feesObject, totalKeyName) {
//   return Object.keys(feesObject).reduce((sum, key) => {
//     if (key !== totalKeyName) {
//       return sum + feesObject[key];
//     }
//     return sum;
//   }, 0);
// }

// // ================= FIND STUDENT =================
// function findStudentById(students, studentId) {
//   return studentId ? students.find((s) => s.id === studentId) : null;
// }

// // ================= PAYMENT MAIN FUNCTION =================
// function makePayment(studentId, paymentData) {
//   const student = findStudentById(studentsAccounts, studentId);

//   if (!student) {
//     console.error("Student not found");
//     return;
//   }

//   for (let key in paymentData) {
//     if (student.paidAccounts.hasOwnProperty(key)) {
//       student.paidAccounts[key] += paymentData[key];

//       student.dueAccounts[key] =
//         student.permanentAccounts[key] - student.paidAccounts[key];
//     }
//   }

//   student.paidAccounts.totalPaid = totalFeeSum(
//     student.paidAccounts,
//     "totalPaid",
//   );
//   student.dueAccounts.totalDue = totalFeeSum(student.dueAccounts, "totalDue");

//   return student;
// }

// // ================= VALIDATION FUNCTION =================
// function paymentValidation(data) {
//   for (let key in data) {
//     const value = data[key];

//     if (typeof value !== "number" || isNaN(value) || value < 0) {
//       console.log(`Invalid data found - ${key}: ${value}`);
//       console.log(` ${key}:`, typeof value);
//       return null;
//     }
//   }

//   console.log("payment Data is valid.");
//   return data;
// }
// // ================= PAYMENT HISTORY =================

// const paymentHistory = [];
// function recordHistory(studentId, data, ref) {
//   const totalAmount = totalFeeSum(data, "totalAmount");

//   const transaction = {
//     trnxID: "TXN-" + Math.floor(Math.random() * 1000000),
//     studentID: studentId,
//     ref: ref,
//     amountPaid: totalAmount,
//     breakdown: { ...data },
//     timestamp: new Date().toLocaleString("bn-BD"),
//     status: "Success",
//   };

//   paymentHistory.push(transaction);

//   return transaction;
// }

// // ================= USAGE EXAMPLE =================

// const paymentData = {
//   semesterFee: 1000,
//   midtermExamFee: 400,
//   modelTestExamFee: 400,
//   registrationFee: 1000,
//   formFillUpFee: 1000,
//   stipendFee: 200,
//   tieShoulderIdCardFee: 700,
//   othersFee: 1000,
// };

// const paymentData2 = {
//   semesterFee: 1000,
// };

// recordHistory(816483, paymentData, "paid by rashed, Manual Payment");
// const validPaymentData = paymentValidation(paymentData);

// recordHistory(816483, paymentData2, "paid by rashed, Manual Payment");
// const validPaymentData2 = paymentValidation(paymentData2);

// console.log("Payment History:", paymentHistory);

// if (validPaymentData) {
//   console.log("payment Data is valid. Proceeding with payment... ");
// } else {
//   console.log(
//     "payment Data is invalid. Please correct the errors and try again.",
//   );
// }

// const r = makePayment(816483, validPaymentData);
// console.log("Updated Student Account:", r);


const studentsAccounts = [
  {
    id: 816483,
    reg: 1214182444,
    name: "Md. Rashidul Islam Rashed",
    semester: "5th",
    permanentAccounts: {
      semesterFee: 5000,
      midtermExamFee: 400,
      modelTestExamFee: 400,
      registrationFee: 1000,
      formFillUpFee: 1000,
      stipendFee: 200,
      tieShoulderIdCardFee: 700,
      othersFee: 0,
    },
    paidAccounts: {
      semesterFee: 0,
      midtermExamFee: 0,
      modelTestExamFee: 0,
      registrationFee: 0,
      formFillUpFee: 0,
      stipendFee: 0,
      tieShoulderIdCardFee: 0,
      othersFee: 0,
      totalPaid: 0,
    },
    dueAccounts: {
      semesterFee: 5000,
      midtermExamFee: 400,
      modelTestExamFee: 400,
      registrationFee: 1000,
      formFillUpFee: 1000,
      stipendFee: 200,
      tieShoulderIdCardFee: 700,
      othersFee: 0,
      totalDue: 8700,
    },
  },
];

const paymentHistory = [];

function calculateTotal(obj, excludeKey) {
  return Object.keys(obj).reduce((sum, key) => {
    return key !== excludeKey ? sum + (obj[key] || 0) : sum;
  }, 0);
}


function findStudent(studentId) {
  return studentsAccounts.find((s) => s.id === studentId);
}


function isValidData(data) {
  if (!data || typeof data !== "object") return false;
  for (let key in data) {
    const val = data[key];
    if (typeof val !== "number" || isNaN(val) || val < 0) return false;
  }
  return true;
}

// ================= Main Logic =================

function makePayment(studentId, paymentData, reference) {
  if (!isValidData(paymentData)) {
    console.error("Invalid payment data:", paymentData);
    return null;
  }

  const student = findStudent(studentId);
  if (!student) {
    console.error("Student not found with ID:", studentId);
    return null;
  }

  for (let key in paymentData) {
    if (student.paidAccounts.hasOwnProperty(key)) {
      student.paidAccounts[key] += paymentData[key];
      student.dueAccounts[key] =
        student.permanentAccounts[key] - student.paidAccounts[key];
    }
  }

  // ৪. টোটাল আপডেট করা
  student.paidAccounts.totalPaid = calculateTotal(
    student.paidAccounts,
    "totalPaid",
  );
  student.dueAccounts.totalDue = calculateTotal(
    student.dueAccounts,
    "totalDue",
  );

  const transaction = {
    trnxID: "TXN-" + Math.floor(100000 + Math.random() * 900000),
    studentID: studentId,
    amount: calculateTotal(paymentData),
    ref: reference,
    breakdown: { ...paymentData },
    date: new Date().toLocaleString("bn-BD"),
    status: "Success",
  };
  paymentHistory.push(transaction);

  return { student, transaction };
}

// ================= (Usage) =================

const pay1 = { semesterFee: 1000, midtermExamFee: 400 };

const result = makePayment(816483, pay1, "Paid by Rashed - Cash");

console.table(paymentHistory);
