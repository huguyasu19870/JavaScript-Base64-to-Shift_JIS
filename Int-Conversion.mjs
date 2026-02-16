export function max64DeciToHex(input){
  if(input > 63){
    return null;
  }
  let result = null;
  if(input > 15){
    let remainder = input % 16;
    switch(remainder){
      case 10:
        remainder = "A";
        break;
      case 11:
        remainder = "B";
        break;
      case 12:
        remainder = "C";
        break;
      case 13:
        remainder = "D";
        break;
      case 14:
        remainder = "E";
        break;
      case 15:
        remainder = "F";
        break;
    }
    result = String(Math.floor(input/16)) + String(remainder);
  } else if(input >= 0 && input <= 15){
    if(input <= 9){
      result = String(input);
    } else {
      switch(input){
        case 10:
          result = "A";
          break;
        case 11:
          result = "B";
          break;
        case 12:
          result = "C";
          break;
        case 13:
          result = "D";
          break;
        case 14:
          result = "E";
          break;
        case 15:
          result = "F";
          break;
      }
    }
  }
  return result;
}
export function binaryToDeci(input){
  const inputStr = String(input);
  if (!/^[01]+$/.test(inputStr)) {
    return null;
  }
  return parseInt(inputStr,2);
}
export function deciToHex(input){
  if(Number.isNaN(input) || input === undefined || input === null){
    return null;
  }
  let isDoneProcessing = false;
  let result = null;
  let remainder = null;
  let tmp1 = null;
  while(isDoneProcessing === false){
    if(tmp1 === null){
      tmp1 = input;
    }
    remainder = tmp1 % 16;
    switch(remainder){
      case 10:
        remainder = "A";
        break;
      case 11:
        remainder = "B";
        break;
      case 12:
        remainder = "C";
        break;
      case 13:
        remainder = "D";
        break;
      case 14:
        remainder = "E";
        break;
      case 15:
        remainder = "F";
        break;
    }
    if(result === null){
      result = remainder;
      tmp1 = Math.floor(tmp1/16);
    } else {
      if((tmp1 / 16) < 1){
        result = remainder + String(result);
        isDoneProcessing = true;
      } else {
        tmp1 = Math.floor(tmp1/16);
        result = remainder + String(result);
      }
    }
    debugger;
  }
  return result;
}
export function fastDeciToHex(input){
  if(Number.isNaN(input) || input === undefined || input === null){
    return null;
  }
  return Math.floor(input).toString(16).toUpperCase();
}
