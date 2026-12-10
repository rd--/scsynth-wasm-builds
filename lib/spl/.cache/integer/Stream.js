_declareTrait_2("@Stream", "Stream");
_declareMethodList_3(["@Stream"], "Stream", [[
  ["resetInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ1N0cmVhbT4+cmVzZXQhJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "Stream>>reset!");
  }, ["self"]),
]]);
_declareMethodList_3(["@Stream"], "Stream", [[
  ["Stream"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["equalToOnReset"],
  ["self", "places"],
  "eyA6c2VsZiA6cGxhY2VzIHwKCQlsZXQgaW5pdGlhbEFuc3dlciA9IHNlbGYubmV4dChwbGFjZXMpOwoJCXNlbGYucmVzZXQhOwoJCXNlbGYubmV4dChwbGFjZXMpID0gaW5pdGlhbEFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _places) {
    /* Statements */
    let _initialAnswer = _next_2(_self, _places);
    _resetInPlace_1(_self);
    return _equalsSign_2(_next_2(_self, _places), _initialAnswer);
  }, ["self", "places"]),
], [
  ["equalUpToEndOnReset"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGluaXRpYWxBbnN3ZXIgPSBzZWxmLnVwVG9FbmQ7CgkJc2VsZi5yZXNldCE7CgkJc2VsZi51cFRvRW5kID0gaW5pdGlhbEFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _initialAnswer = _upToEnd_1(_self);
    _resetInPlace_1(_self);
    return _equalsSign_2(_upToEnd_1(_self), _initialAnswer);
  }, ["self"]),
], [
  ["isStream"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Stream", [[
  ["isStream"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
]]);
