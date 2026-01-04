import { formateCurrency } from "../../scripts/utils/money.js";

if(formateCurrency(2095)==='20.95'){
  console.log('Passed');
}else{
  console.log('Failed');
}

if(formateCurrency(0)==='0.00'){
  console.log('Passed');
}else{
  console.log('Failed');
}

if(formateCurrency(2000.5)==='20.01'){
  console.log('Passed');
}else{
  console.log('Failed');
}

if(formateCurrency(2000.4)==='20.00'){
  console.log('Passed');
}else{
  console.log('Failed');
}