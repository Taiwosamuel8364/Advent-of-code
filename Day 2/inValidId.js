const ids = [
  "11 - 22",
  "99 - 115",
  "998 - 1010",
  "1188511885 - 1188511890",
  "222222 - 222224",
  "1698522 - 1698528",
  "446446 - 446449",
  "38593859 - 38593862",
  "565653 - 565659",
  "824824821 - 824824827",
  "2121212118 - 2121212124",
];

function findInvalidId(all_Ids) {
  let invalidId_arrays = [];
  for (let i = 0; i < all_Ids.length; i++) {
    let splitedId = all_Ids[i].split("-");
    let firstId = splitedId[0];
    let secondId = splitedId[1];
    // console.log(typeof firstId);
    // console.log(secondId);

    function checkRepitition(num) {
      const id = String(num).trim();

      const hasConsecutive = /^([1-9]\d*)\1$/.test(id);
      return hasConsecutive;
    }

    let firstConsecutive = checkRepitition(firstId);
    let secondConsecutive = checkRepitition(secondId);
    // console.log(firstConsecutive);
    // console.log(secondConsecutive);


    if (firstConsecutive == true) {
      invalidId_arrays.push(firstId);
      // invalidId_arrays.push(secondId);
    }

    if (secondConsecutive == true) {
      invalidId_arrays.push(secondId);
    }
  }
  // console.log(invalidId_arrays);
  const sum = invalidId_arrays.reduce((accumulator, currentValue) => {
    return accumulator + (+currentValue);
  }, 0);
  console.log(sum)
}

findInvalidId(ids);
