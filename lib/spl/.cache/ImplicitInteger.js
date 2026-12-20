_declareTrait_2("@ImplicitInteger", "ImplicitInteger");
_declareMethodList_3(["@ImplicitInteger"], "ImplicitInteger", [[
  ["integerLength"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCWludGVnZXJMZW5ndGgoSW50ZWdlcihzZWxmKSwgSW50ZWdlcihyYWRpeCkpCgl9",
  function (_self, _radix) {
    return _integerLength_2(_Integer_1(_self), _Integer_1(_radix));
  },
], [
  ["integerLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyTGVuZ3RoKDEwTCkKCX0=",
  function (_self) {
    return _integerLength_2(_self, 10n);
  },
], [
  ["integerString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCWludGVnZXJTdHJpbmcoSW50ZWdlcihzZWxmKSwgSW50ZWdlcihyYWRpeCkpCgl9",
  function (_self, _radix) {
    return _integerString_2(_Integer_1(_self), _Integer_1(_radix));
  },
], [
  ["integerString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyU3RyaW5nKDEwTCkKCX0=",
  function (_self) {
    return _integerString_2(_self, 10n);
  },
]]);
