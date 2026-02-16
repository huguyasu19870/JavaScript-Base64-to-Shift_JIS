function base64ToDecimal(input){
  import { b64ToDeci } from "./Base64-To-Int.mjs";
  input = String(input);
  let doneProcessing = false;
  let counter = 0;
  const base64result = [];
  let base64Char = "";
  const base64 = b64ToDeci;
  while(doneProcessing === false){
    if(input.length === (counter + 1) || input[counter] === "="){
      doneProcessing = true;
    }
    base64Char += base64.get(input[counter]);
    if((counter !== 0) && ((counter + 1) % 4 === 0)){
      base64result.push(base64Char);
      base64Char = "";
    }
    counter++;
  }
  return base64result;
}

function base64ToBinary(input){
  import { b64ToBits } from "./Base64-To-Int.mjs";
  input = String(input);
  let doneProcessing = false;
  let counter = 0;
  const base64Result = [];
  let base64Char = "";
  const base64 = b64ToBits;
  while(doneProcessing === false){
    if(input.length === (counter + 1) || input[counter+1] === "="){
      doneProcessing = true;
    }
    base64Char += base64.get(input[counter]);
    counter++;
  }
  return base64Char;
}

function bitsToByteForSJIS(input){
  input = String(input);
  if (!/^[01]+$/.test(input)) {
    Logger.log("!")
    return null;
  }
  import { binaryToDeci } from "./Int-Conversion.mjs";
  const iLen = input.length;
  const result = [];
  let bytes = "";
  let multiByte = false;
  let decimalTemp1 = null;
  for(let i = 0; i < iLen; i += 8){
    if(i === (iLen - (iLen % 8))){
      if(!/^[0]+$/.test(input[i,iLen - (iLen % 8)])){
        break;
      } else if(!/^[01]+$/.test(input[i,iLen - (iLen % 8)])){
        result.push(input[i,iLen - (iLen % 8)]);
      }
    }
    if(multiByte === false){
      bytes = input.slice(i,i + 8);
    } else if(multiByte === true){
      bytes += input.slice(i,i + 8);
    }
    if(bytes.length === 8){
      decimalTemp1 = binaryToDeci(bytes);
    }

    if(((decimalTemp1 >= 128 && decimalTemp1 <= 159) || (decimalTemp1 >= 224)) && multiByte === false){
      multiByte = true;
    } else if(((decimalTemp1 <= 127) || (decimalTemp1 >= 160 && decimalTemp1 <= 223)) && multiByte === false && bytes.length === 8) {
      result.push(bytes);
      bytes = "";
    } else if(multiByte === true && bytes.length === 16){
      result.push(bytes);
      bytes = "";
      multiByte = false;
    }
  }
  return result;
}
function bytesToSJIS(input){
  import { hexToSJISMaps } from "./Shift-JIS-Charset.mjs";
  import { binaryToDeci } from "./Int-Conversion.mjs";
  import { fastDeciToHex } from "./Int-Conversion.mjs";
  const sjisMap = hexToSJISMaps;
  let temp = "";
  let result = "";
  for(let i = 0;i < input.length;i++){
    if(/^[01]+$/.test(input[i])){
      temp = fastDeciToHex(binaryToDeci(input[i]));
    } else if(/^[0123456789]+$/.test(input[i])){
      temp = fastDeciToHex(input[i]);
    } else if(/^[0123456789ABCDEF]+$/.test(input[i])){
      temp = input[i];
    } else {
      return null;
    }
    if(sjisMap.has(temp)){
      result += sjisMap.get(temp);
    } else {
      result += "�";
    }
  }
  return result;
}
function base64ToSJIS(input){
  let result = bytesToSJIS(bitsToByteForSJIS(base64ToBinary(input)));
  return result;
}
