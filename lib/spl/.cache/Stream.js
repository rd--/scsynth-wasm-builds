_declareTrait_2("@Stream", "Stream");
_declareMethodList_3(["@Stream"], "Stream", [[
  ["resetInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ1N0cmVhbT4+cmVzZXQhJykKCX0=",
  function (_self) {
    return _typeResponsibility_2(_self, "Stream>>reset!");
  },
]]);
_declareMethodList_3(["@Stream"], "Stream", [[
  ["Stream"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["equalToOnReset"],
  ["self", "places"],
  "eyA6c2VsZiA6cGxhY2VzIHwKCQlsZXQgaW5pdGlhbEFuc3dlciA9IHNlbGYubmV4dChwbGFjZXMpOwoJCXNlbGYucmVzZXQhOwoJCXNlbGYubmV4dChwbGFjZXMpID0gaW5pdGlhbEFuc3dlcgoJfQ==",
  function (_self, _places) {
    let _initialAnswer = _next_2(_self, _places);
    _resetInPlace_1(_self);
    return _equalsSign_2(_next_2(_self, _places), _initialAnswer);
  },
], [
  ["equalUpToEndOnReset"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGluaXRpYWxBbnN3ZXIgPSBzZWxmLnVwVG9FbmQ7CgkJc2VsZi5yZXNldCE7CgkJc2VsZi51cFRvRW5kID0gaW5pdGlhbEFuc3dlcgoJfQ==",
  function (_self) {
    let _initialAnswer = _upToEnd_1(_self);
    _resetInPlace_1(_self);
    return _equalsSign_2(_upToEnd_1(_self), _initialAnswer);
  },
], [["isStream"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}]]);
_declareMethodList_3(["@Object"], "Stream", [[
  ["isStream"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  function (_self) {
    return false;
  },
]]);
