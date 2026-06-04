// Program 2 — Age Eligibility Checker

function checkVotingEligibility(age) {
  if (age >= 18) {
    console.log("Eligible for Voting (18+)");
  } else {
    console.log("Not Eligible for Voting (<18)");
  }
}

checkVotingEligibility(20);