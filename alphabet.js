function alphabetPosition(text) {
  let alphabet = "abcdefghijklmnopqrstuvwxyz";
  let result = [];

  for (let letter of text.toLowerCase()) {
    let position = alphabet.indexOf(letter);

    if (position !== -1) {
      result.push(position + 1);
    }
  }

  return result.join(" ");
}