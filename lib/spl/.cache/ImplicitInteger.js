_declareTrait_2("@ImplicitInteger", "ImplicitInteger");
_declareMethodList_3(["@ImplicitInteger"], "ImplicitInteger", [[
  ["integerLength"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCWludGVnZXJMZW5ndGgoSW50ZWdlcihzZWxmKSwgSW50ZWdlcihyYWRpeCkpCgl9",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _integerLength_2(_Integer_1(_self), _Integer_1(_radix));
  }, ["self", "radix"]),
], [
  ["integerLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyTGVuZ3RoKDEwTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerLength_2(_self, 10n);
  }, ["self"]),
], [
  ["integerString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCWludGVnZXJTdHJpbmcoSW50ZWdlcihzZWxmKSwgSW50ZWdlcihyYWRpeCkpCgl9",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _integerString_2(_Integer_1(_self), _Integer_1(_radix));
  }, ["self", "radix"]),
], [
  ["integerString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyU3RyaW5nKDEwTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerString_2(_self, 10n);
  }, ["self"]),
]]);
