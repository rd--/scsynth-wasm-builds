_declareMethodList_3(["String"], "SiPrefix", [[
  ["isSiPrefix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNpUHJlZml4TGlzdC5pbmNsdWRlcyhzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includes_2(_siPrefixList_1(_system), _self);
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "SiPrefix", [[
  ["siPrefixList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NpUHJlZml4TGlzdCcpIHsKCQkJWwoJCQkJJ2NlbnRpJyAnZGVjYScgJ2RlY2knICdoZWN0bycgJ2dpZ2EnCgkJCQknbWVnYScgJ2tpbG8nICdtaWNybycgJ21pbGxpJyAnbmFubycKCQkJCSdwaWNvJyAndGVycmEnCgkJCV0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "siPrefixList",
      sl.annotateFunction(function () {
        /* Statements */
        return [
          "centi",
          "deca",
          "deci",
          "hecto",
          "giga",
          "mega",
          "kilo",
          "micro",
          "milli",
          "nano",
          "pico",
          "terra",
        ];
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Number", "Quantity"], "SiPrefix", [[
  ["centi"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -2n)));
  }, ["self"]),
], [
  ["deca"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 1n)));
  }, ["self"]),
], [
  ["deci"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -1n)));
  }, ["self"]),
], [
  ["giga"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFOQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 9n)));
  }, ["self"]),
], [
  ["hecto"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 2n)));
  }, ["self"]),
], [
  ["kilo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFMwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 3n)));
  }, ["self"]),
], [
  ["mega"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFNgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 6n)));
  }, ["self"]),
], [
  ["micro"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -6n)));
  }, ["self"]),
], [
  ["milli"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -3n)));
  }, ["self"]),
], [
  ["nano"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -9n)));
  }, ["self"]),
], [
  ["pico"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTEyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -12n)));
  }, ["self"]),
], [
  ["terra"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFMTIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 12n)));
  }, ["self"]),
]]);
