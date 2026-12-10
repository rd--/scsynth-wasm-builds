_declareTrait_2("@Mass", "Mass");
_declareMethodList_3(["@Mass"], "Mass", [[
  ["inGrams"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbktpbG9ncmFtcyAqIDEuMEUzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(
      _inKilograms_1(_self),
      _times_2(1.0, _power_2(10.0, 3.0)),
    );
  }, ["self"]),
], [
  ["inKilograms"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BNYXNzPj5pbktpbG9ncmFtcycpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Mass>>inKilograms");
  }, ["self"]),
], [
  ["inOunces"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkdyYW1zICogMjguMzQ5NTIzMTI1Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_inGrams_1(_self), 28.349523125);
  }, ["self"]),
], [
  ["inPounds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbktpbG9ncmFtcyAqIDAuNDUzNTkyMzcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_inKilograms_1(_self), 0.45359237);
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "Mass", [[
  ["Mass"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ2tpbG9ncmFtJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_self, "kilogram");
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "Mass", [[
  ["grams"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxLjBFLTMpLmtpbG9ncmFtcwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _kilograms_1(
      _asterisk_2(_self, _times_2(1.0, _power_2(10.0, -3.0))),
    );
  }, ["self"]),
], [
  ["milligrams"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxLjBFLTYpLmtpbG9ncmFtcwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _kilograms_1(
      _asterisk_2(_self, _times_2(1.0, _power_2(10.0, -6.0))),
    );
  }, ["self"]),
], [
  ["ounces"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAyOC4zNDk1MjMxMjUpLmdyYW1zCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _grams_1(_asterisk_2(_self, 28.349523125));
  }, ["self"]),
], [
  ["pounds"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAwLjQ1MzU5MjM3KS5raWxvZ3JhbXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _kilograms_1(_asterisk_2(_self, 0.45359237));
  }, ["self"]),
]]);
