/*  Requires: ScalaTuning Tuning  */

_declareType_6(
  "CentsTuning",
  false,
  "CentsTuning",
  ["@Object", "@Store", "@Equal", "@Tuning"],
  ["name", "description", "cents", "octave"],
  "String",
);
_declareMethodList_3(["CentsTuning"], "CentsTuning", [[
  ["approximateRatios"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50cy5jb2xsZWN0KGNlbnRzVG9SYXRpby8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_cents_1(_self), _centsToRatio_1);
  }, ["self"]),
], [
  ["isRational"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50cy5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_cents_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "CentsTuning", [[
  ["CentsTuning"],
  ["name", "description", "cents", "octave"],
  "eyA6bmFtZSA6ZGVzY3JpcHRpb24gOmNlbnRzIDpvY3RhdmUgfAoJCXVuY2hlY2tlZENlbnRzVHVuaW5nKG5hbWUsIGRlc2NyaXB0aW9uLCBjZW50cywgb2N0YXZlKQoJfQ==",
  sl.annotateFunction(function (_name, _description, _cents, _octave) {
    /* Statements */
    return _uncheckedCentsTuning_4(_name, _description, _cents, _octave);
  }, ["name", "description", "cents", "octave"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "CentsTuning", [[
  ["equalTemperamentTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN0ZXAgPSAxMjAwLjAgLyBzZWxmOwoJCUNlbnRzVHVuaW5nKAoJCQknRVQtJyArKyBzZWxmLmNvbmNpc2VQcmludFN0cmluZywKCQkJc2VsZi5pbkVuZ2xpc2hXb3Jkcy5jYXBpdGFsaXplICsrICcgdG9uZSBlcXVhbC10ZW1wZXJhbWVudCcsCgkJCVswLjAsIHN0ZXAgLi4gMTIwMC4wIC0gc3RlcF0sCgkJCTIKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _step = _solidus_2(1200.0, _self);
    return _CentsTuning_4(
      _plusSignPlusSign_2("ET-", _concisePrintString_1(_self)),
      _plusSignPlusSign_2(
        _capitalize_1(_inEnglishWords_1(_self)),
        " tone equal-temperament",
      ),
      _listThenTo_3(0.0, _step, _hyphenMinus_2(1200.0, _step)),
      2n,
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "CentsTuning", [[
  ["CentsTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2VudHNUdW5pbmcoJ1VubmFtZWQgdHVuaW5nJywgJ1VuZGVzY3JpYmVkIHR1bmluZycsIHNlbGYsIDIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _CentsTuning_4("Unnamed tuning", "Undescribed tuning", _self, 2n);
  }, ["self"]),
]]);
_declareMethodList_3(["ScalaTuning"], "CentsTuning", [[
  ["CentsTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2VudHNUdW5pbmcoCgkJCXNlbGYubmFtZSwKCQkJc2VsZi5kZXNjcmlwdGlvbiwKCQkJc2VsZi5jZW50cywKCQkJc2VsZi5vY3RhdmUKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _CentsTuning_4(
      _name_1(_self),
      _description_1(_self),
      _cents_1(_self),
      _octave_1(_self),
    );
  }, ["self"]),
]]);
