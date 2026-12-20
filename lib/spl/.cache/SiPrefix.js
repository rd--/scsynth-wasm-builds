_declareMethodList_3(["String"], "SiPrefix", [[
  ["isSiPrefix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNpUHJlZml4TGlzdC5pbmNsdWRlcyhzZWxmKQoJfQ==",
  function (_self) {
    return _includes_2(_siPrefixList_1(_system), _self);
  },
]]);
_declareMethodList_3(["System"], "SiPrefix", [[
  ["siPrefixList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NpUHJlZml4TGlzdCcpIHsKCQkJWwoJCQkJJ2NlbnRpJyAnZGVjYScgJ2RlY2knICdoZWN0bycgJ2dpZ2EnCgkJCQknbWVnYScgJ2tpbG8nICdtaWNybycgJ21pbGxpJyAnbmFubycKCQkJCSdwaWNvJyAndGVycmEnCgkJCV0KCQl9Cgl9",
  function (_self) {
    return _cached_3(_self, "siPrefixList", function () {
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
    });
  },
]]);
_declareMethodList_3(["@Number", "Quantity"], "SiPrefix", [[
  ["centi"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTIKCX0=",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -2n)));
  },
], [
  ["deca"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFMQoJfQ==",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 1n)));
  },
], [
  ["deci"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTEKCX0=",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -1n)));
  },
], [
  ["giga"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFOQoJfQ==",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 9n)));
  },
], [
  ["hecto"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFMgoJfQ==",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 2n)));
  },
], [
  ["kilo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFMwoJfQ==",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 3n)));
  },
], [
  ["mega"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFNgoJfQ==",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 6n)));
  },
], [
  ["micro"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTYKCX0=",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -6n)));
  },
], [
  ["milli"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTMKCX0=",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -3n)));
  },
], [
  ["nano"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTkKCX0=",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -9n)));
  },
], [
  ["pico"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFLTEyCgl9",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -12n)));
  },
], [
  ["terra"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDFFMTIKCX0=",
  function (_self) {
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 12n)));
  },
]]);
