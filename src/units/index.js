//是否是正整数
export function isPositiveInteger(str) {
  return /^[1-9]\d*$/.test(str)
}
//是否是手机号
export function isPhone(str) {
  return /^1[123456789]\d{9}$/.test(str)
}
